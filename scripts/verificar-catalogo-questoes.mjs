import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(resolve(root,p),'utf8');
const json=p=>JSON.parse(read(p));
const conf=json('dados/concursos.json'), catalog=read('aulas.html');
const lessons=conf.adaptive_study.lessons.filter(l=>l.daily&&l.subjects?.ima);
const errors=[];let total=0;
for(const l of lessons){
 const path='dados/questionarios/questoes-'+l.id+'.json';
 if(!existsSync(resolve(root,path))){errors.push(l.id+': sem questionário JSON');continue;}
 const q=json(path), ids=q.questions.map(x=>x.id), href='aulas/'+q.id+'.html';
 total+=ids.length;
 if(!ids.length||new Set(ids).size!==ids.length)errors.push(l.id+': questões vazias ou IDs duplicados');
 if(JSON.stringify(l.question_ids)!==JSON.stringify(ids))errors.push(l.id+': question_ids não correspondem ao JSON');
 if(JSON.stringify(l.annulled_question_ids||[])!==JSON.stringify(q.questions.filter(x=>x.annulled===true).map(x=>x.id)))errors.push(l.id+': IDs anulados divergentes');
 if(l.question_href!==href)errors.push(l.id+': link de questões divergente');
 if(!existsSync(resolve(root,href)))errors.push(l.id+': HTML de questões ausente');
 const entries=Object.values(conf.calendar.special).flatMap(rows=>rows.filter(x=>x.href===href));
 if(!entries.length)errors.push(l.id+': agenda sem vínculo ao questionário');
 const annulled=q.questions.filter(x=>x.annulled===true).length;
 const counts=[
  ['itens', /\b(\d+)\s+itens?\b/gi, ids.length],
  ['autorais', /\b(\d+)\s+(?:autoral|autorais)\b/gi, q.questions.filter(x=>x.kind==='autoral').length],
  ['adaptadas', /\b(\d+)\s+adaptad[oa]s?\b/gi, q.questions.filter(x=>x.kind==='adaptada').length],
  ['válidos', /\b(\d+)\s+válid[oa]s?\b/gi, ids.length-annulled],
  ['anulados', /\b(\d+)\s+anulad[oa]s?\b/gi, annulled]
 ];
 for(const entry of entries){
  const titleCount=String(entry.title||'').match(/\b(\d+)\s+itens?\b/i);
  if(!titleCount||Number(titleCount[1])!==ids.length)errors.push(l.id+': título da agenda divergente');
  for(const [label,pattern,expected] of counts){
   for(const m of (String(entry.title||'')+'\n'+String(entry.detail||'')).matchAll(pattern)){
    if(Number(m[1])!==expected)errors.push(l.id+': agenda '+label+' informa '+m[1]+'; JSON tem '+expected);
   }
  }
 }
 const marker='href="'+href+'">Questões ('+ids.length+')';
 if(!catalog.includes(marker))errors.push(l.id+': contagem/link do catálogo divergente');
}

const a01=json('dados/questionarios/questoes-ima-2026-11-24.json');
const q31=a01.questions.find(q=>q.id==='ima-d24-audit3-rastreio');
const q31code=q31?.blocks?.find(b=>b.type==='code');
if(!q31code||q31code.language!=='python'||!['esquerda','direita','meio','vetor_ordenado','valor_procurado'].every(w=>q31code.code.includes(w))||/\\b(?:e|d|m)\\s*=/.test(q31code.code))errors.push('Aula 01: Q31 precisa usar Python explícito e nomes descritivos');
if(q31?.revision!==2)errors.push('Aula 01: histórico de revisão da Q31 ausente');
if(a01.questions.length!==36||a01.questions.filter(q=>!q.annulled).length!==35||a01.questions.filter(q=>q.annulled).length!==1)errors.push('Aula 01: contagem deve ser 36 itens, 35 válidos e 1 anulado');
if(!a01.questions.some(q=>q.id==='ima-d24-audit3-recursao-ramificada'&&q.kind==='autoral'&&q.objectives?.includes('BASE-TI')))errors.push('Aula 01: questão autoral de recursão ramificada sem classificação complementar');
if(!a01.questions.some(q=>q.id==='ima-d24-audit3-polimorfismo-integrado'&&q.kind==='autoral'&&q.objectives?.includes('TI-LIT-151')))errors.push('Aula 01: questão integradora de polimorfismo ausente');

const complementary=conf.adaptive_study.lessons.filter(l=>l.question_scope==='ima-complementar');
const optional=conf.calendar.complementary_practice||[];
const seen=new Set(lessons.flatMap(l=>l.question_ids||[]));
for(const l of complementary){
 const q=json('dados/questionarios/'+l.question_href.split('/').pop().replace(/\.html$/,'.json'));
 const ids=q.questions.map(x=>x.id),href=l.question_href;
 if(l.daily||q.exam!=='ima'||l.question_exam!=='ima')errors.push(l.id+': escopo complementar incorreto');
 if(JSON.stringify(ids)!==JSON.stringify(l.question_ids))errors.push(l.id+': IDs divergentes');
 for(const x of q.questions){
  if(seen.has(x.id))errors.push(x.id+': ID repetido');seen.add(x.id);
  if(!x.section_ids?.length||!x.objectives?.length)errors.push(x.id+': vínculo didático ausente');
 }
 const expected=l.sections_per_module.flatMap((n,i)=>Array.from({length:n},(_,j)=>l.section_prefix+'-'+(i+1)+'-'+(j+1)));
 const mapped=new Set(q.questions.flatMap(x=>x.section_ids||[]));
 const contextual=q.contextual_sections||{};
 for(const section of expected)if(!mapped.has(section)&&!Object.hasOwn(contextual,section))errors.push(l.id+': subseção não mapeada '+section);
 for(const section of mapped)if(!expected.includes(section))errors.push(l.id+': subseção inexistente '+section);
 if(!existsSync(resolve(root,href))||!catalog.includes('href="'+href+'">Questões IMA ('+ids.length+')'))errors.push(l.id+': catálogo/HTML divergente');
 if(!optional.some(x=>x.lesson_id===l.id&&x.href===href&&x.items===ids.length&&x.optional===true&&x.exam==='ima'))errors.push(l.id+': planejamento opcional divergente');
 if(!read('planejamento.html').includes('href="'+href+'"'))errors.push(l.id+': link de planejamento ausente');
 if(!read(l.url).includes(href.split('/').pop()))errors.push(l.id+': link de teoria ausente');
}

if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
else console.log(lessons.length+' aulas IMA, '+total+' questões; catálogo e agenda coerentes (não certifica cobertura semântica).');

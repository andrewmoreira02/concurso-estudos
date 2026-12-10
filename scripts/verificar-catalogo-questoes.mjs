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
 const lessonSourcePath='dados/aulas-diarias/'+l.id+'.json';
 if(!existsSync(resolve(root,lessonSourcePath))&&l.id==='ima-2026-11-24')errors.push(l.id+': fonte JSON da aula diária ausente');
 if(existsSync(resolve(root,lessonSourcePath))){
  const lessonSource=json(lessonSourcePath);
  if(lessonSource.question_label_validation===true){
   const sourceQuestion=(lessonSource.questions||[]).find(x=>x.href===href.split('/').pop());
   if(!sourceQuestion)errors.push(l.id+': link do questionário ausente na fonte da aula diária');
   else {
    const label=String(sourceQuestion.label||'');
    const valid=ids.length-annulled;
    const firstCount=label.match(/\b(\d+)\s+(questões?|itens?)\b(?:\s+(válidas?|anuladas?))?/i);
    if(!firstCount)errors.push(l.id+': rótulo do questionário sem contagem numérica');
    else {
     const qualifier=(firstCount[3]||'').toLowerCase();
     const expected=qualifier.startsWith('válid')?valid:qualifier.startsWith('anulad')?annulled:ids.length;
     if(Number(firstCount[1])!==expected)errors.push(l.id+': rótulo da aula informa '+firstCount[1]+' '+firstCount[2]+'; questionário exige '+expected);
    }
    const totalExplicit=label.match(/\bde\s+(\d+)\s+(?:questões?|itens?)\b/i);
    if(totalExplicit&&Number(totalExplicit[1])!==ids.length)errors.push(l.id+': total explícito no rótulo da aula divergente');
    const authorialTotal=q.questions.filter(x=>x.kind==='autoral').length;
    const adaptedTotal=q.questions.filter(x=>x.kind==='adaptada').length;
    const authorialValid=q.questions.filter(x=>x.kind==='autoral'&&x.annulled!==true).length;
    const adaptedValid=q.questions.filter(x=>x.kind==='adaptada'&&x.annulled!==true).length;
    const authorialAnnulled=q.questions.filter(x=>x.kind==='autoral'&&x.annulled===true).length;
    const adaptedAnnulled=q.questions.filter(x=>x.kind==='adaptada'&&x.annulled===true).length;
    const labelCounts=[
     ['autorais válidas',/\b(\d+)\s+autorais?\s+válidas?\b/i,authorialValid],
     ['adaptadas válidas',/\b(\d+)\s+adaptadas?\s+válidas?\b/i,adaptedValid],
     ['autorais',/\b(\d+)\s+autorais?\b(?!\s+válidas?\b)/i,authorialTotal],
     ['adaptadas',/\b(\d+)\s+adaptadas?\b(?!\s+válidas?\b)/i,adaptedTotal],
     ['questões autorais anuladas',/\b(\d+)\s+questão\s+autoral\s+anulada\b/i,authorialAnnulled],
     ['questões adaptadas anuladas',/\b(\d+)\s+questão\s+adaptada\s+anulada\b/i,adaptedAnnulled],
     ['itens anulados',/\b(\d+)\s+(?:questões?|itens?)\s+anulados?\b/i,annulled]
    ];
    for(const [kind,pattern,expected] of labelCounts){
     const match=label.match(pattern);
     if(match&&Number(match[1])!==expected)errors.push(l.id+': rótulo '+kind+' informa '+match[1]+'; JSON tem '+expected);
    }
    const annulledMentioned=labelCounts.some(([kind,pattern])=>kind.includes('anulad')&&pattern.test(label));
    if(annulled>0&&!annulledMentioned)errors.push(l.id+': rótulo omite a anulação preservada');
   }
  }
 }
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
 const card=catalog.split('<article').find(x=>x.includes('data-lesson-id="'+l.id+'"'))?.split('</article>')[0]||'';
 const summary=card.match(/(\d+)\s+válid[oa]s?\s*·\s*(\d+)\s+anulad[oa]s?/i);
 if((annulled>0&&!summary)||(summary&&(Number(summary[1])!==ids.length-annulled||Number(summary[2])!==annulled)))errors.push(l.id+': resumo de válidas/anuladas do catálogo divergente');
}

const a01=json('dados/questionarios/questoes-ima-2026-11-24.json');
const q31=a01.questions.find(q=>q.id==='ima-d24-audit3-rastreio');
const q31code=q31?.blocks?.find(b=>b.type==='code');
if(!q31code||q31code.language!=='python'||!['esquerda','direita','meio','vetor_ordenado','valor_procurado'].every(w=>q31code.code.includes(w))||/\b(?:e|d|m)\s*=/.test(q31code.code))errors.push('Aula 01: Q31 precisa usar Python explícito e nomes descritivos');
if(q31?.revision!==2)errors.push('Aula 01: histórico de revisão da Q31 ausente');
const byId=id=>a01.questions.find(q=>q.id===id);
const q3=byId('ima-alg-2-1-q1'),q11=byId('ima-d24-revisao-20261207-1');
if(q3?.revision!==2||q3.correct!=='c'||!q3.prompt.includes('independentemente')||!q3.revision_history?.some(x=>x.revision===1))errors.push('Aula 01: Q3 precisa distinguir associação/composição e preservar revisão anterior');
if(q11?.revision!==2||q11.correct!=='c'||!q11.prompt.includes('fila')||!q11.revision_history?.some(x=>x.revision===1))errors.push('Aula 01: Q11 precisa avaliar FIFO sem redundância e preservar revisão anterior');
const q20=byId('ima-d24-audit3-conjunto'),q29=byId('ima-d24-audit3-circular');
const q20Text=[q20?.prompt||'',...Object.values(q20?.options||{}),q20?.explanation||''].join(' ').toLowerCase();
if(q20?.correct!=='c'||!q20Text.includes('conjunto')||!/(mapa|dicion[aá]rio|dict)/.test(q20Text))errors.push('Aula 01: Q20 deve avaliar conjunto e mapa');
if(q29?.correct!=='c'||!q29.explanation.includes('3')||!q29.explanation.includes('4')||!q29.explanation.includes('0'))errors.push('Aula 01: Q29 deve demonstrar corretamente a volta dos índices circulares');
const q7=byId('ima-alg-furb23-q26-v2');
if(q7?.source?.answer_key_official!==true)errors.push('Aula 01: gabarito oficial da adaptação FURB 2023 não identificado');
for(const id of ['ima-alg-furb26-q36-modulo-adapt-v1','ima-alg-furb26-q38-recursion-adapt-v1']){
 const q=byId(id);
 if(q?.kind!=='adaptada'||q.source?.bank!=='FURB'||!q.source.url?.includes('/arquivo_prova/')||!q.source.answer_key_url?.includes('/arquivo_gabarito/')||q.source.official_url!=='https://concursos.furb.br/informacoes/511/'||!q.source.official_document_url?.endsWith('.zip')||q.source.answer_key_official!==false)errors.push('Aula 01: fonte/gabarito/página/documento oficial da adaptação FURB 2026 incompletos ('+id+')');
}
const quizHtml=read('aulas/questoes-ima-2026-11-24.html');
const quizIds=[...quizHtml.matchAll(/data-ce-question="([^"]+)"/g)].map(x=>x[1]);
if(JSON.stringify(quizIds)!==JSON.stringify(a01.questions.map(q=>q.id)))errors.push('Aula 01: HTML do questionário não corresponde aos IDs do JSON');
if(!quizHtml.includes('Página oficial do concurso')||!quizHtml.includes('Caderno e gabarito oficiais (ZIP)')||!quizHtml.includes('Gabarito de referência')||!quizHtml.includes('Gabarito oficial'))errors.push('Aula 01: links de fonte e gabaritos não estão visíveis no HTML');
const literal=json('dados/rastreabilidade-ti-literal.json');
for(const id of ['TI-LIT-151','TI-LIT-152','TI-LIT-153','TI-LIT-154','TI-LIT-155','TI-LIT-156'])if(!literal.objectives.some(x=>x.id===id))errors.push('Matriz literal sem objetivo '+id);
const complements=json('dados/rastreabilidade-ti-complementos.json');
if(!complements.objectives.some(x=>x.objective_id==='BASE-TI'&&x.lesson_id==='ima-2026-11-24'))errors.push('BASE-TI complementar da Aula 01 não está registrado separadamente da matriz literal');
if(a01.questions.length!==37||a01.questions.filter(q=>!q.annulled).length!==36||a01.questions.filter(q=>q.annulled).length!==1)errors.push('Aula 01: versão atual exige 37 itens, 36 válidos e 1 anulado');
if(!a01.questions.some(q=>q.id==='ima-d24-audit3-invariante'&&!q.annulled))errors.push('Aula 01: questão de invariante ausente');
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

// Valida links públicos, regressões específicas das issues 5/6 e filtros do catálogo.
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(resolve(root,p),'utf8'),json=p=>JSON.parse(read(p));
const m=json('dados/cobertura-ima.json'),cfg=json('dados/concursos.json'),catalog=read('aulas.html');
const topics=new Map(m.areas.flatMap(a=>a.topics).map(t=>[t.id,t])),cache=new Map();
let links=0;
for(const topic of topics.values()){
 const seen=new Set();
 for(const {href} of topic.lessons||[]){
  assert(!seen.has(href),topic.id+': vínculo repetido '+href);seen.add(href);
  const [p,id]=href.split('#');assert(p&&id&&existsSync(resolve(root,p)),topic.id+': arquivo ou âncora ausente '+href);
  if(!cache.has(p))cache.set(p,read(p));assert(cache.get(p).includes('id="'+id+'"')||cache.get(p).includes("id='"+id+"'"),topic.id+': âncora inexistente '+href);links++;
 }
 if(topic.practice){const p=topic.practice.split(/[?#]/)[0];assert(existsSync(resolve(root,p)),topic.id+': prática inexistente '+p);}
}
function verify(id,required,forbidden=[]){
 const refs=topics.get(id).lessons.map(x=>x.href);
 for(const x of required)assert(refs.includes(x),id+': vínculo corrigido ausente '+x);
 for(const x of forbidden)assert(!refs.includes(x),id+': regressão semântica conhecida '+x);
}
verify('TI-07',['aulas/ima-2026-12-16.html#d15-2-1','aulas/ima-2026-12-16.html#d15-2-2'],['aulas/seguranca.html#seg-1-2']);
verify('TI-09',['aulas/ima-2027-01-05.html#d30-1-1','aulas/ima-2027-01-05.html#d30-1-2','aulas/ima-2027-01-05.html#d30-2-1'],['aulas/seguranca.html#seg-1-2']);
verify('TI-11',['aulas/seguranca.html#seg-1-1','aulas/seguranca.html#seg-3-3','aulas/ima-2027-01-06.html#d31-2-2'],['aulas/seguranca.html#seg-3-1','aulas/seguranca.html#seg-3-2']);
verify('TI-18',['aulas/ima-2026-11-24.html#d24-2-1','aulas/ima-2026-11-24.html#d24-2-2','aulas/ima-2026-11-24.html#d24-2-3']);
verify('TI-24',['aulas/ima-2026-11-24.html#d24-1-2']);
verify('ADM-06',['aulas/ima-2027-01-18.html#d41-2-1','aulas/ima-2027-01-18.html#d41-2-2'],['aulas/administracao-publica-ima.html#adm-3-1']);
verify('ADM-11',['aulas/ima-2026-12-30.html#d26-2-1','aulas/ima-2026-12-30.html#d26-2-2'],['aulas/administracao-publica-ima.html#adm-3-3','aulas/seguranca.html#seg-3-1']);
verify('RLM-01',['aulas/ima-2027-01-15.html#d39-1-1','aulas/ima-2027-01-15.html#d39-1-2'],['aulas/rlm.html#m5-s1']);
verify('RLM-09',['aulas/ima-2027-01-14.html#d38-1-1','aulas/ima-2027-01-14.html#d38-2-2'],['aulas/rlm.html#m5-s1']);
verify('PT-04',['aulas/portugues-casan-19-11.html#pt19-5-4'],['aulas/portugues-casan-19-11.html#pt19-5-1']);
verify('PT-05',['aulas/portugues-casan-19-11.html#pt19-5-3','aulas/portugues-casan-19-11.html#pt19-5-4'],['aulas/portugues-casan-19-11.html#pt19-5-2']);
verify('PT-07',['aulas/portugues-casan-19-11.html#pt19-1-3'],['aulas/portugues-casan-19-11.html#pt19-2-2']);
// Rastreabilidade semântica estrutural da Aula 01: âncoras, questões válidas e catálogo ordenado.
const literalTI=json('dados/rastreabilidade-ti-literal.json');
const complementosTI=json('dados/rastreabilidade-ti-complementos.json');
const aula01=cfg.adaptive_study.lessons.find(l=>l.id==='ima-2026-11-24');
assert(aula01,'Aula 01 ausente do catálogo');
const aula01Dados=json('dados/aulas-diarias/ima-2026-11-24.json');
const aula01Html=read(aula01.url);
const quiz01Path=aula01.question_href.replace(/^aulas\\/questoes-/,'dados/questionarios/questoes-').replace(/\\.html$/i,'.json');
const quiz01=json(quiz01Path);
const questoes01=new Map(quiz01.questions.map(q=>[q.id,q]));
const secoes01=new Set(aula01Dados.modules.flatMap(m=>m.sections.map(s=>s.id)));
assert.deepEqual(aula01.question_ids,quiz01.questions.map(q=>q.id),'Manifesto deve preservar ordem e total de IDs do questionário');
assert.deepEqual(aula01.annulled_question_ids,quiz01.questions.filter(q=>q.annulled).map(q=>q.id),'Anulações devem permanecer explícitas e sincronizadas');
function verificarAncoraA01(href){
 const [arquivo,ancora]=href.split('#');
 assert.equal(arquivo,aula01.url,'Âncora de teoria deve apontar para a aula declarada');
 assert(secoes01.has(ancora),'Subseção inexistente na fonte JSON: '+href);
 assert(aula01Html.includes('id="'+ancora+'"')||aula01Html.includes("id='"+ancora+"'"),'Âncora ausente no HTML gerado: '+href);
}
function verificarQuestaoA01(candidata){
 assert.equal(candidata.question_href,aula01.question_href,'Questão deve apontar para o questionário da Aula 01');
 const q=questoes01.get(candidata.id);
 assert(q,'Questão rastreada inexistente: '+candidata.id);
 assert(!q.annulled,'Questão anulada não pode comprovar cobertura: '+candidata.id);
 assert(aula01.question_ids.includes(candidata.id),'Questão fora do manifesto: '+candidata.id);
}
for(const id of ['TI-LIT-151','TI-LIT-152','TI-LIT-153','TI-LIT-154','TI-LIT-155','TI-LIT-156','TI-LIT-195']){
 const objetivo=literalTI.objectives.find(o=>o.id===id);
 assert(objetivo,'Objetivo literal ausente: '+id);
 const ancoras=(objetivo.mandatory_theory_candidates||[]).filter(h=>h.startsWith(aula01.url+'#'));
 const questoes=(objetivo.question_candidates||[]).filter(q=>q.question_href===aula01.question_href);
 for(const href of ancoras)verificarAncoraA01(href);
 for(const q of questoes)verificarQuestaoA01(q);
 if(id!=='TI-LIT-195')assert(ancoras.length&&questoes.length,id+': teoria e questão da Aula 01 precisam estar vinculadas');
}
const objetivo195=literalTI.objectives.find(o=>o.id==='TI-LIT-195');
assert(objetivo195.mandatory_theory_candidates.includes('aulas/ima-2026-11-24.html#d24-1-2'),'TI-LIT-195 deve reconhecer apoio da Aula 01 em estruturas Python');
for(const id of ['ima-d24-audit3-conjunto','ima-d24-audit3-custos','ima-d24-audit3-hash','ima-d24-audit3-prioridade','ima-d24-audit3-circular']){
 assert(objetivo195.question_candidates.some(q=>q.id===id&&q.question_href===aula01.question_href),'TI-LIT-195 sem questão de apoio '+id);
}
const complementaresA01=complementosTI.objectives.filter(o=>o.lesson_id==='ima-2026-11-24');
for(const objetivo of complementaresA01){
 for(const href of objetivo.anchors||[])verificarAncoraA01(href);
 if(objetivo.question_id){
  const q=questoes01.get(objetivo.question_id);
  assert(q&&!q.annulled&&aula01.question_ids.includes(objetivo.question_id),'Questão complementar inválida: '+objetivo.question_id);
  assert.equal(objetivo.question_href,aula01.question_href);
 }
}
assert(complementaresA01.some(o=>o.objective_id==='BASE-TI-ALGORITMOS-INVARIANTE'),'Invariante de busca binária ausente da matriz complementar');
assert(quiz01.questions.filter(q=>!q.annulled).length===36,'Aula 01 deve manter 36 questões válidas após a ampliação');
console.log('Rastreabilidade TI/Aula 01: âncoras literais, apoio a TI-LIT-195, BASE-TI, anulações e 37 IDs conferidos.');
const categories={'Tecnologia da Informação':'tecnologia','Português':'portugues','Raciocínio Lógico-Matemático':'rlm','Administração Pública':'administracao','Legislação Ambiental':'legislacao'};
const cards=new Map([...catalog.matchAll(/<article\b[^>]+data-lesson-id="([^"]+)"[^>]*>/g)].map(m=>[m[1],m[0]]));
for(const l of cfg.adaptive_study.lessons.filter(l=>l.daily&&l.subjects?.ima)){
 const card=cards.get(l.id),expected=Object.entries(categories).filter(([name])=>l.subjects.ima.includes(name)).map(([,cat])=>cat);
 assert(expected.length&&card&&card.includes('data-exam="ima"'),l.id+': concurso ou disciplina ausente');
 const actual=(card.match(/data-categories="([^"]+)"/)?.[1]||card.match(/data-category="([^"]+)"/)?.[1]||'').split(/\s+/);
 assert.deepEqual([...actual].sort(),expected.sort(),l.id+': classificação do catálogo divergente');
}
for(const id of ['administracao-publica-ima','legislacao-ambiental-ima'])assert(cards.get(id)?.includes('data-exam="ima"'),id+': filtro do concurso incorreto');
assert(catalog.includes('data-filter="administracao"'),'Filtro Administração Pública ausente');
assert(catalog.includes('Não cobre integralmente o edital do IMA'),'Limite complementar não informado');
console.log('SUCESSO: '+links+' vínculos em '+cache.size+' páginas, 10 grupos com regressões específicas e classificação de '+cfg.adaptive_study.lessons.filter(l=>l.daily&&l.subjects?.ima).length+' aulas diárias. Teste estrutural; não certifica cobertura semântica.');

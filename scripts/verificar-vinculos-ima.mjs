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
verify('ADM-06',['aulas/ima-2027-01-18.html#d41-2-1','aulas/ima-2027-01-18.html#d41-2-2'],['aulas/administracao-publica-ima.html#adm-3-1']);
verify('ADM-11',['aulas/ima-2026-12-30.html#d26-2-1','aulas/ima-2026-12-30.html#d26-2-2'],['aulas/administracao-publica-ima.html#adm-3-3','aulas/seguranca.html#seg-3-1']);
verify('RLM-01',['aulas/ima-2027-01-15.html#d39-1-1','aulas/ima-2027-01-15.html#d39-1-2'],['aulas/rlm.html#m5-s1']);
verify('RLM-09',['aulas/ima-2027-01-14.html#d38-1-1','aulas/ima-2027-01-14.html#d38-2-2'],['aulas/rlm.html#m5-s1']);
verify('PT-04',['aulas/portugues-casan-19-11.html#pt19-5-4'],['aulas/portugues-casan-19-11.html#pt19-5-1']);
verify('PT-05',['aulas/portugues-casan-19-11.html#pt19-5-3','aulas/portugues-casan-19-11.html#pt19-5-4'],['aulas/portugues-casan-19-11.html#pt19-5-2']);
verify('PT-07',['aulas/portugues-casan-19-11.html#pt19-1-3'],['aulas/portugues-casan-19-11.html#pt19-2-2']);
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

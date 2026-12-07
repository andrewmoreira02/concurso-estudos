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
 if(!entries.length||entries.some(entry=>!entry.title.includes(ids.length+' itens')))errors.push(l.id+': agenda divergente');
 const marker='href="'+href+'">Questões ('+ids.length+')';
 if(!catalog.includes(marker))errors.push(l.id+': contagem/link do catálogo divergente');
}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
else console.log(lessons.length+' aulas IMA, '+total+' questões; catálogo e agenda coerentes (não certifica cobertura semântica).');

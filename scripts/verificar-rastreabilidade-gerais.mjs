import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(resolve(root,p),'utf8');
const json=p=>JSON.parse(read(p));
const m=json('dados/rastreabilidade-gerais-ima.json'), conf=json('dados/concursos.json'), cov=json('dados/cobertura-ima.json');
const daily=new Map(conf.adaptive_study.lessons.filter(l=>l.daily&&l.subjects?.ima).map(l=>[l.id,l]));
const errors=[],cache=new Map(),ids=new Set(),groups=new Set(),counts={I:0,C:0,P:0,A:0,D:0};
let refs=0;
for(const o of m.objectives){
 if(ids.has(o.id))errors.push(o.id+': duplicado'); ids.add(o.id);groups.add(o.group);
 if(!(o.status in counts))errors.push(o.id+': estado inválido'); else counts[o.status]++;
 const lesson=daily.get(o.lesson_id);if(!lesson||!o.regular){errors.push(o.id+': não regular');continue;}
 if(!cache.has(lesson.id))cache.set(lesson.id,{html:read(lesson.url),quiz:json('dados/questionarios/questoes-'+lesson.id+'.json'),quizHtml:read(lesson.question_href)});
 const {html,quiz,quizHtml}=cache.get(lesson.id);
 if(o.lesson_href!==lesson.url+'#'+o.section_id||!html.includes('id="'+o.section_id+'"')||o.quiz_href!==lesson.question_href)errors.push(o.id+': link ou âncora divergente');
 if(o.status==='I'&&(!o.questions.length||o.correction_remaining))errors.push(o.id+': I sem avaliação ou com lacuna');
 for(const ref of o.questions){refs++;const q=quiz.questions[ref.number-1], section=ref.section_id||o.section_id;
 if(!q||q.id!==ref.id||q.annulled||lesson.question_ids[ref.number-1]!==ref.id||!q.section_ids?.includes(section)||!html.includes('id="'+section+'"')||!quizHtml.includes('data-ce-question="'+ref.id+'"'))errors.push(o.id+': vínculo inválido '+ref.id);
 }
}
if(groups.size!==m.groups||Object.entries(counts).some(([s,n])=>n!==(m.counts[s]||0)))errors.push('contagem divergente');
const groupIds=cov.areas.slice(1).flatMap(a=>a.topics.map(t=>t.id));if(groupIds.length!==groups.size||groupIds.some(x=>!groups.has(x)))errors.push('grupos da cobertura divergentes');
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log(ids.size+' objetivos, '+groups.size+' grupos, '+cache.size+' aulas e '+refs+' referências válidas; validação estrutural, não aceite semântico.');

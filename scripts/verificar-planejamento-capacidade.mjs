import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const s=readFileSync(new URL('../assets/planner.js',import.meta.url),'utf8');
const raw=s.slice(s.indexOf('function utcDate('),s.indexOf('function weekStart('))+s.slice(s.indexOf(' function allocateWeek('),s.indexOf(' function initPlanning('))+';allocateWeek';
const allocate=runInNewContext(raw,{Date});
const units=[{id:'a',minutes:75,title:'A',lesson:'Sintético',href:'aulas/a.html#1'},{id:'b',minutes:35,title:'B',lesson:'Sintético',href:'aulas/b.html#1'}],reviews=[{id:'r1',date:'2026-12-07',errors:2,session:{topic:'R'}},{id:'r2',date:'2026-12-09',errors:3,session:{topic:'R2'}}];
const params={start:'2026-12-07',today:'2026-12-07',days:[0,2],minutes:60,units,reviews};
const plan=allocate(params);assert.equal(plan.length,2);assert.equal(plan[0].tasks[0].id,'r1');assert.equal(plan[1].tasks[0].id,'r2');assert(plan.every(d=>d.minutes<=60));assert.equal(plan.flatMap(d=>d.tasks).filter(t=>t.id==='a').reduce((n,t)=>n+t.minutes,0),75);assert.equal(plan.flatMap(d=>d.tasks).filter(t=>t.id==='b').reduce((n,t)=>n+t.minutes,0),20);assert.equal(units[0].minutes,75);assert.equal(allocate({...params,days:[]}).length,0);assert.equal(allocate({...params,minutes:undefined}).length,0);assert.equal(allocate({...params,today:'2026-12-08'}).length,1);console.log('Agenda adaptativa: prioridade, dias explícitos, capacidade, divisão de teoria e não mutação aprovados.');

const practice=[{id:'p',type:'practice',minutes:9,title:'Questões 1–3',lesson:'Aula',href:'aulas/questoes-a.html?plano=1&de=1&ate=3'}];
const mixed=allocate({...params,minutes:15,units:[{...units[0],minutes:12},...practice],reviews:[]});assert.equal(mixed[0].tasks.length,1);assert.equal(mixed[1].tasks[0].type,'practice');assert.equal(mixed[1].tasks[0].minutes,9);
const adaptive=readFileSync(new URL('../assets/adaptive.js',import.meta.url),'utf8');const build=runInNewContext(adaptive.slice(adaptive.indexOf(' function plannedPracticeUnits('),adaptive.indexOf(' const planningUnits=[];'))+';plannedPracticeUnits');
const blocks=build({id:'ima-teste',title:'Teste',question_href:'aulas/questoes-ima-teste.html',question_ids:['a','b','c','d','e','f','g']},new Set(['b','f']));assert.equal(blocks.map(b=>b.minutes).join(','),'3,9,3');assert.equal(blocks[1].href,'aulas/questoes-ima-teste.html?plano=1&de=3&ate=5');
const quiz=readFileSync(new URL('../assets/quiz.js',import.meta.url),'utf8');const select=runInNewContext(quiz.slice(quiz.indexOf('function plannedFields('),quiz.indexOf('function setupBlocks('))+';plannedFields',{URLSearchParams});assert.equal(select([1,2,3,4,5],'?plano=1&de=3&ate=5').join(','),'3,4,5');assert.equal(select([1,2,3,4,5],'?plano=1&de=0&ate=3').length,0);assert.equal(select([1,2,3,4,5],'?plano=1&de=1&ate=4').length,0);assert.equal(select([1,2,3,4,5],'').length,5);console.log('Prática regular: intervalos exatos, questões inéditas, estimativa e capacidade aprovados.');

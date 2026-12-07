// Regressão do motor compartilhado: anulação sem resposta e sem penalidade.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../assets/quiz.js',import.meta.url),'utf8');
const raw=source.slice(source.indexOf('const LOG_KEY='),source.indexOf('function feedbackLine('))+source.slice(source.indexOf('function validateMeta('),source.indexOf('// Classificação é declaração'))+';({score,persist})';
const store=new Map(),messages=[];
const {score,persist}=runInNewContext(raw,{localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},report:(f,m)=>messages.push(m),Intl,Date,Math});
const field=(id,annulled,selected,subject='ti')=>({dataset:{ceQuestion:id,correct:'a',ceSubject:subject,annulled:String(annulled)},querySelectorAll:()=>['a','b','c','d'].map(k=>({name:id,value:k,checked:k===selected,closest:()=>({textContent:k}),focus(){}})),querySelector:()=>null});
const form=(items)=>({dataset:{exam:'ima',subject:'ti',topic:'Teste sintético',reviewId:'session-12345-abcdef-1'},querySelectorAll:()=>items});
const f=form([field('valid-1',false,'a'),field('annulled-1',true,null),field('valid-2',false,'b')]);
const r=score(f);assert.equal(r.valid,2);assert.equal(r.correct,1);assert.equal(r.annulled,1);assert.equal(r.grouped[0].wrongQuestionIds.join(','),'valid-2');assert.equal(r.feedback[1].answer,null);assert.equal(r.feedback[1].distractors.length,0);assert.ok(persist(r,f).ok);assert.equal(score(f),null);assert.equal(score(form([field('valid-3',false,null)])),null);assert.equal(score(form([field('annulled-2',true,null)])),null);assert.equal(JSON.parse(store.get('ce_question_logs_v1')).length,1);console.log('Quiz: anulação sem resposta, sem penalidade, validação e persistência aprovadas.');

const mixed=form([field('valid-ti',false,'b'),field('annulled-rlm',true,null,'rlm')]);mixed.dataset.subject='mixed';const mixedResult=score(mixed);assert.equal(mixedResult.grouped.length,2);const saved=persist(mixedResult,mixed);assert.equal(saved.sessions.reduce((n,s)=>n+s.annulled,0),1);assert.equal(saved.sessions.find(s=>s.subject==='rlm').valid,0);assert.equal(saved.sessions.find(s=>s.subject==='rlm').wrongQuestionIds.length,0);console.log('Simulado misto: anulação preservada na disciplina correta.');

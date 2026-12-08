// Teste ponta a ponta: treino IMA -> correção automática -> sessões por disciplina
// -> fila de revisões -> novo quiz -> revisão marcada por evidência (sem formulário manual).
// Dados exclusivamente sintéticos; nenhuma conta ou chave pessoal.
import {chromium} from 'playwright-core';
import {existsSync} from 'node:fs';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {resolve,sep,extname} from 'node:path';
const root=resolve('.');
const chrome=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
if(!chrome||!existsSync(chrome))throw Error('Chromium indisponível.');
function assert(ok,text){if(!ok)throw Error(text);}
const data=JSON.parse(await readFile(resolve(root,'dados/concursos.json'),'utf8'));
assert(!data.calendar.special['2026-11-21'],'Agenda encerrada não deve voltar ao planejamento ativo');
assert(Object.values(data.calendar.cycles[0].weekdays).filter(a=>a.some(t=>t.id==='ima-questions')).length>=2,'IMA não possui blocos semanais de questões');
const server=createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1');
  const file=resolve(root,'.'+decodeURIComponent(url.pathname));
  if(!file.startsWith(root+sep)){res.writeHead(403);res.end();return;}
  let bytes=await readFile(file);
  // Prazo curto somente nesta resposta sintética; CASAN segue arquivada.
  if(url.pathname==='/dados/concursos.json'){
    const cfg=JSON.parse(bytes.toString('utf8'));cfg.exams.ima.deadline='2026-12-08';bytes=Buffer.from(JSON.stringify(cfg),'utf8');
  }
  const type=extname(file)==='.js'?'text/javascript':extname(file)==='.json'?'application/json':extname(file)==='.css'?'text/css':'text/html';
  res.writeHead(200,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store'});
  res.end(bytes);
 }catch{res.writeHead(404);res.end();}
});
server.listen(0,'127.0.0.1');await once(server,'listening');
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:chrome,args:['--no-sandbox']});
const context=await browser.newContext({viewport:{width:390,height:780},isMobile:true,hasTouch:true});
await context.addInitScript(()=>{
 const Original=Date;
 const fixed='2026-12-07T14:00:00.000Z';
 class FixedDate extends Original{
   constructor(...args){super(...(args.length?args:[fixed]));}
   static now(){return new Original(fixed).valueOf();}
 }
 window.Date=FixedDate;
});
const page=await context.newPage();
const errors=[];page.on('pageerror',e=>errors.push(e.message));
async function goto(path){await page.goto(base+'/'+path,{waitUntil:'domcontentloaded'});}
async function ready(count){
 await page.waitForFunction(expected=>document.querySelectorAll('form[data-ce-quiz] [data-ce-question]').length===expected,count,{timeout:20000});
}
async function answerQuiz(wrong=0){
 await page.evaluate(count=>{
   const items=[...document.querySelectorAll('form[data-ce-quiz] [data-ce-question]')];
   for(let i=0;i<items.length;i++){
     const correct=items[i].dataset.correct;
     const answer=i<count?[...items[i].querySelectorAll('input[type="radio"]')].find(r=>r.value!==correct)?.value:correct;
     const chosen=items[i].querySelector('input[type="radio"][value="'+answer+'"]');
     chosen.checked=true;
   }
 },wrong);
 await page.locator('form[data-ce-quiz] button[type="submit"]').click();
 await page.waitForFunction(()=>document.querySelector('form[data-ce-quiz]')?.dataset.ceSubmitted==='true',{timeout:12000});
}
async function inspect(){return await page.evaluate(()=>{
 const logs=JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]');
 const done=JSON.parse(localStorage.getItem('ce_review_done_v1')||'{}');
 return {logs,done};
});}
let failed=false;
try{
 await context.route('**/*',route=>route.request().url().startsWith(base+'/')?route.continue():route.abort());
 await goto('aulas/questoes-ima.html');
 await ready(12);
 let distribution=await page.evaluate(()=>{
   const map={};for(const f of document.querySelectorAll('form[data-ce-quiz] [data-ce-question]'))map[f.dataset.ceSubject]=(map[f.dataset.ceSubject]||0)+1;
   return map;
 });
 assert(distribution.ti===8&&distribution.portugues===2&&distribution.rlm===2,
   'Distribuição da reta final incorreta: '+JSON.stringify(distribution));
 const originalCount=await page.locator('.ce-original-source').count();
 assert(originalCount===12,'Treino IMA deve ter 12 questões adaptadas de fontes reais, encontrado '+originalCount);
 const originalLinks=await page.locator('.ce-original-source a').evaluateAll(anchors=>
   anchors.map(a=>({href:a.href,text:a.textContent.trim()})));
 assert(originalLinks.every(x=>/^https:\/\/(?:arquivos\.qconcursos\.com|anexos\.cdn\.selecao\.net\.br)\//.test(x.href)&&
   /Caderno original|Gabarito original/.test(x.text)),
   'Fontes externas devem ser apenas links opcionais e verificáveis; enunciados e alternativas permanecem no site');
 assert(await page.locator('.ce-original-source strong').evaluateAll(nodes=>nodes.every(n=>n.textContent.includes('FURB')&&n.textContent.includes('2023'))),'Bloco IMA contém referências incorretas');
 assert(await page.locator('input[type="radio"][value="e"]').count()===12,
   'Cada questão adaptada deve exibir cinco alternativas completas A–E');
 const inline=await page.locator('.ce-original-source').evaluateAll(nodes=>nodes.every(n=>{
   const item=n.closest('fieldset');
   const labels=[...item.querySelectorAll('label')];
   const legend=item.querySelector('legend')?.textContent||'';
   return legend.length>70&&!/consulte o caderno.*alternativas/i.test(legend)&&
     labels.length===5&&labels.every(l=>l.textContent.trim().length>=3)&&
     /Adaptaç[ãa]o|Adaptada/i.test(n.textContent)&&n.textContent.includes('questão');
 }));
 assert(inline,'Questão adaptada sem enunciado, alternativas completas e referência histórica visível');
 console.log('OK: treino IMA exibe 12 adaptações FURB.');

 await page.locator('form[data-ce-quiz] button[type="submit"]').click();
 assert((await inspect()).logs.length===0,'Envio incompleto criou resultado inventado');
 await answerQuiz(2);
 let state=await inspect();
 assert(state.logs.length===3,'Simulado misto deveria gerar três registros, não '+state.logs.length);
 assert(state.logs.reduce((n,x)=>n+x.valid,0)===12,'Contagem de válidas incorreta');
 assert(state.logs.reduce((n,x)=>n+x.correct,0)===10,'Acertos não correspondem às respostas enviadas');
 assert(state.logs.every(x=>x.exam==='ima'&&x.date==='2026-12-07'),'Data ou concurso do simulado incorreto');
 assert(state.logs.every(x=>Array.isArray(x.questionIds)&&Array.isArray(x.wrongQuestionIds)),'Falta detalhe de erros por questão');
 console.log('OK: IMA, 12 questões, três disciplinas, 10/12 efetivamente enviados.');

 await goto('revisoes.html');
 await page.waitForFunction(()=>document.querySelectorAll('#reviewAutoList .ce-auto-review-item').length>=3,{timeout:20000});
 assert(await page.locator('#practiceForm').count()===0,'Página ainda exige cadastro manual de sessão');
 assert(await page.locator('#practiceDate').count()===0,'Página ainda exige data manual');
 const reviewId=await page.locator('[data-review-task]').first().getAttribute('data-review-task');
 assert(/^session-\d+-[a-z0-9]+-\d+$/.test(reviewId),'ID da revisão gerada é inválido');
 await page.locator('[data-review-task]').first().click();
 await page.waitForFunction(()=>document.querySelector('#reviewAutoPractice form[data-ce-quiz] [data-ce-question]')!==null,{timeout:15000});
 await answerQuiz(0);
 state=await inspect();
 assert(state.done[reviewId]===true,'Revisão não marcada após envio real de respostas');
 assert(state.logs.length===4,'Quiz de revisão não gerou novo registro de avaliação');
 assert(state.logs.at(-1).reviewOf===reviewId,'Faltou relação com revisão original');
 await page.waitForFunction(id=>!!document.querySelector('[data-undo-review="'+id+'"]'),reviewId,{timeout:10000});
 page.once('dialog',dialog=>{void dialog.accept();});
 await page.locator('[data-undo-review="'+reviewId+'"]').click();
 state=await inspect();
 assert(state.done[reviewId]===false,'Não foi possível desfazer status da revisão');
 assert(state.logs.length===4,'Desfazer revisão apagou respostas realmente enviadas');
 console.log('OK: revisão gerada, respondida e reversível sem apagar avaliação.');

 const legacyPattern=/\/dados\/(?:questoes-casan-aocp|blocos-questoes-casan|questoes-casan-extra)\.json(?:\?.*)?$/;
 const legacyRequests=[];
 const blockLegacy=route=>{legacyRequests.push(route.request().url());return route.fulfill({status:404,body:'Banco histórico indisponível no cenário IMA'});};
 await context.route(legacyPattern,blockLegacy);
 // Histórico sintético de concurso encerrado: nunca importar como IMA.
 const archived={id:'session-987654-abc123',exam:'casan',subject:'ti',topic:'Histórico arquivado sintético',date:'2026-11-21',valid:2,correct:1,annulled:0,questionIds:['qa-hist-1','qa-hist-2'],wrongQuestionIds:['qa-hist-1'],source:'Fixture'};
 await page.evaluate(x=>{const k='ce_question_logs_v1';localStorage.setItem(k,JSON.stringify([...JSON.parse(localStorage.getItem(k)||'[]'),x]));},archived);
 await goto('aulas/questoes-ima-especificas.html');
 await ready(9);
 assert(legacyRequests.length===0,'Treino IMA requisitou banco exclusivo CASAN');
 assert(await page.locator('.ce-original-source').count()===9,
   'Treino IMA específico deve usar 9 questões adaptadas de temas da banca FURB.');
 assert(await page.locator('form[data-ce-quiz] fieldset label').count()===45,'Treino IMA específico deve exibir 9 × 5 alternativas completas');

 await answerQuiz(0);
 state=await inspect();
 assert(state.logs.length===8,'Treino IMA específico deveria gerar 3 sessões de disciplinas');
 assert(state.logs.slice(-3).every(x=>x.exam==='ima'),'Avaliação do IMA misturada com CASAN');
 assert(JSON.stringify(state.logs.find(x=>x.id===archived.id))===JSON.stringify(archived),'Histórico CASAN alterado');
 assert(legacyRequests.length===0,'Correção IMA requisitou banco exclusivo CASAN');
 await context.unroute(legacyPattern,blockLegacy);
 console.log('OK: treino específico IMA, nove questões em três disciplinas; histórico arquivado intacto.');

 await goto('aulas/banco-dados.html');
 assert(await page.locator('form[data-ce-quiz]').count()===0,'Aula de Banco de Dados não pode incluir avaliação');
 await goto('aulas/questoes-micro-ima.html?u=ima-bd-3-1&de=1&ate=3');
 await ready(3);
 await answerQuiz(1);
 state=await inspect();
 assert(state.logs.length===9&&state.logs.at(-1).exam==='ima'&&state.logs.at(-1).subject==='ti','Bloco separado não registrou avaliação');
 assert(state.logs.at(-1).correct===2&&state.logs.at(-1).valid===3,'Bloco separado de 3 questões corrigiu errado');
 console.log('OK: aulas sem quiz; página de Banco de Dados exibiu somente questões 1–3 e corrigiu.');

 await goto('index.html');
 await page.waitForFunction(()=>window.ConcursoAdaptive?.model()?.picks?.length>0,{timeout:20000});
 const model=await page.evaluate(()=>window.ConcursoAdaptive.model());
 const link=await page.locator('#dynamicFocusLink').getAttribute('href');
 assert(model.daysRemaining===1,'Prazo sintético IMA deve ser 1 dia');
 assert(model.picks[0].type==='lesson','Reta final exige priorizar conteúdo ainda pendente antes de simulado');
 assert(link.includes('aulas/')&&!link.includes('questoes-'),'Link inicial não prioriza teoria');
 assert(model.exam==='ima'&&model.imaPhase==='final','Reta final sintética IMA não aplicada');
 assert(!model.picks.some(x=>/questoes-.*casan\.html/.test(x.href)),'Recomendação reativou material encerrado');
 await goto('revisoes.html');
 await page.waitForSelector('#ce-ima-adaptive button');
 assert(!(await page.locator('#reviewAutoList').innerText()).includes(archived.topic),'Sessão encerrada gerou nova revisão');
 assert(JSON.stringify((await inspect()).logs.find(x=>x.id===archived.id))===JSON.stringify(archived),'Sessão histórica modificada');

 // Regressão da aula diária multidisciplinar: leitura -> 4 blocos -> revisão.
 // Todos os registros abaixo são sintéticos, em contexto de teste descartável.
 await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
 await context.route('**/*',route=>route.request().url().startsWith(base+'/')?route.continue():route.abort());
 await context.route(legacyPattern,blockLegacy);
 const dailyId='ima-2026-11-29', quizId='questoes-'+dailyId;
 const daily=JSON.parse(await readFile(resolve(root,'dados/aulas-diarias/'+dailyId+'.json'),'utf8'));
 const quiz=JSON.parse(await readFile(resolve(root,'dados/questionarios/'+quizId+'.json'),'utf8'));
 const dailySections=daily.modules.flatMap(m=>m.sections);
 assert(dailySections.length===6,'Aula 06 perdeu uma subseção');
 assert(quiz.questions.length>=12&&new Set(quiz.questions.map(q=>q.id)).size===quiz.questions.length,'Questionário diário incompleto ou com IDs duplicados');
 assert(dailySections.every(s=>quiz.questions.some(q=>q.section_ids?.includes(s.id))),'Há subseção sem questão vinculada');
 await goto('aulas/'+dailyId+'.html');
 await page.waitForSelector('[data-ce-next="d29-1-1"]',{state:'attached'});
 assert(await page.locator('[data-ce-read]').count()===6,'Controles Lido incompletos');
 await page.locator('[data-ce-next="d29-1-1"]').evaluate(el=>el.click());
 assert(await page.locator('[data-ce-read="d29-1-1"]').isChecked(),'Avanço não marcou a origem');
 assert(!await page.locator('[data-ce-read="d29-1-2"]').isChecked(),'Avanço marcou indevidamente o destino');
 await page.locator('[data-ce-read="d29-1-1"]').evaluate(el=>el.click());
 assert(!await page.locator('[data-ce-read="d29-1-1"]').isChecked(),'Lido não é reversível');
 await page.locator('[data-ce-next="d29-3-2"]').evaluate(el=>el.click());
 await page.waitForURL('**/'+quizId+'.html?ceFlow=1');
 await page.waitForSelector('.ce-quiz-block-status');
 assert((await inspect()).logs.length===0,'Abrir questionário criou avaliação');
 const seenDaily=[],expectedDaily=new Map(quiz.questions.map(q=>[q.id,q]));
 let block=0;
 while(true){
   const shown=await page.locator('form[data-ce-quiz] [data-ce-question]').evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.ceQuestion,correct:n.dataset.correct,subject:n.dataset.ceSubject,options:n.querySelectorAll('input[type=radio]').length})));
   assert(shown.length>0&&shown.length<=3,'Bloco diário deve conter de 1 a 3 questões');
   for(const q of shown){const expected=expectedDaily.get(q.id);assert(expected&&!seenDaily.includes(q.id)&&q.correct===expected.correct&&q.subject===expected.subject&&q.options===Object.keys(expected.options).length,'Questão diária divergente: '+q.id);seenDaily.push(q.id);}
   if(block===0){
     await page.locator('form[data-ce-quiz] button[type="submit"]').click();
     assert((await inspect()).logs.length===0,'Envio incompleto registrou respostas');
   }
   await answerQuiz(block===0?1:0);
   assert(await page.locator('[data-ce-feedback] li').count()===shown.length,'Correção não explicou todas as questões do bloco');
   const feedback=await page.locator('[data-ce-feedback] .ce-quiz-feedback-list>li').evaluateAll(items=>items.map(li=>({
     number:li.value,status:li.querySelector('.ce-quiz-feedback-status')?.textContent,
     result:li.querySelector('.ce-quiz-feedback-status')?.dataset.result,
     lines:[...li.querySelectorAll('.ce-quiz-feedback-line')].map(p=>p.textContent),
     distractors:[...li.querySelectorAll('.ce-quiz-feedback-distractor')].map(p=>p.textContent)
   })));
   for(const [i,entry] of feedback.entries()){
     const q=expectedDaily.get(shown[i].id);
     assert(entry.number===seenDaily.indexOf(q.id)+1,'Numeração do feedback difere da legenda');
     assert(entry.status===(block===0&&i===0?'INCORRETA':'CORRETA'),'Status repetido ou incorreto');
     assert(entry.lines.some(x=>x.startsWith('Sua resposta:'))&&entry.lines.some(x=>x.startsWith('Gabarito:'))&&entry.lines.some(x=>x.startsWith('Fundamentação:')),'Feedback sem resposta/gabarito/fundamento');
     assert(entry.distractors.length===Object.keys(q.options).length-1,'Distratores não separados');
     assert(entry.distractors.every(x=>/^[A-E]:\s/i.test(x)),'Justificativa sem identificação da alternativa');
   }
   if(block===0){
     for(const width of [320,360,390,430,768]){
       await page.setViewportSize({width,height:780});
       assert(await page.locator('[data-ce-feedback] .ce-quiz-feedback-list>li').evaluateAll(items=>items.every(x=>x.scrollWidth<=x.clientWidth+1)), 'Overflow do feedback em '+width+' px');
     }
     await page.setViewportSize({width:390,height:780});
   }
   block++;
   const next=page.getByRole('button',{name:'Próximo bloco de questões →'});
   if(!await next.count())break;
   assert(block<=quiz.questions.length,'Fila de blocos não termina');
   await next.click();
 }
 assert(seenDaily.length===quiz.questions.length,'Questões omitidas durante a navegação');
 const dailyState=await inspect(),dailyLogs=dailyState.logs;
 assert(dailyLogs.every(s=>s.exam==='ima')&&new Set(dailyLogs.map(s=>s.subject)).size===2,'Disciplina ou edital do registro diário incorreto');
 assert(dailyLogs.reduce((n,s)=>n+s.valid,0)===quiz.questions.length&&dailyLogs.reduce((n,s)=>n+s.correct,0)===quiz.questions.length-1,'Pontuação diária divergente');
 const wrongDaily=dailyLogs.flatMap(s=>s.wrongQuestionIds);
 assert(wrongDaily.length===1&&wrongDaily[0]===seenDaily[0],'Questão errada não foi registrada por ID');
 await goto('revisoes.html');
 await page.waitForFunction(()=>document.querySelector('#ce-ima-adaptive button')!==null,null,{timeout:20000});
 assert(await page.locator('[data-review-task]').count()===3,'Erro diário deve gerar três revisões');
 const missedSession=dailyLogs.find(s=>s.wrongQuestionIds.length);
 const dailyReviewId=missedSession.id+'-1';
 await page.locator('[data-review-task="'+dailyReviewId+'"]').click();
 await page.waitForSelector('#reviewAutoPractice [data-ce-question]');
 assert(await page.locator('#reviewAutoPractice [data-ce-question="'+wrongDaily[0]+'"]').count()===1,'Revisão não recuperou a questão diária errada');
 assert(!(await inspect()).done[dailyReviewId],'Abrir revisão não pode concluí-la');
 const reviewQuestions=await page.locator('#reviewAutoPractice [data-ce-question]').evaluateAll(items=>items.map(el=>({id:el.dataset.ceQuestion,distractors:el.querySelectorAll('input[type="radio"]').length-1})));
 await answerQuiz(0);
 const reviewFeedback=await page.locator('#reviewAutoPractice [data-ce-feedback] .ce-quiz-feedback-list>li').evaluateAll(items=>items.map(li=>({status:li.querySelector('.ce-quiz-feedback-status')?.textContent,distractors:li.querySelectorAll('.ce-quiz-feedback-distractor').length})));
 assert(reviewFeedback.length===reviewQuestions.length&&reviewFeedback.every(x=>x.status==='CORRETA'),'Revisão sem feedback estruturado');
 assert(reviewFeedback.every((x,i)=>x.distractors===reviewQuestions[i].distractors),'Revisão concatenou distratores');
 assert(legacyRequests.length===0,'Revisão diária IMA requisitou banco exclusivo CASAN');
 const reviewedDaily=await inspect();
 assert(reviewedDaily.done[dailyReviewId]===true&&reviewedDaily.logs.some(s=>s.reviewOf===dailyReviewId&&s.exam==='ima'),'Revisão diária não registrada após envio');
 console.log('OK: aula 06, seis subseções, leitura reversível, '+seenDaily.length+' questões em '+block+' blocos, disciplinas separadas e revisão do erro por ID.');

 // Regressão dirigida das sete aulas complementadas em 07/12. Contexto sintético.
 for(const date of ['07','08','09','16','18','19','20']){
   const id='ima-2027-01-'+date;
   const lesson=JSON.parse(await readFile(resolve(root,'dados/aulas-diarias/'+id+'.json'),'utf8'));
   const quiz=JSON.parse(await readFile(resolve(root,'dados/questionarios/questoes-'+id+'.json'),'utf8'));
   const sections=lesson.modules.flatMap(m=>m.sections);
   const expected=new Map(quiz.questions.map(q=>[q.id,q]));
   assert(sections.length===4&&expected.size===quiz.questions.length,id+': subseções ou IDs inválidos');
   assert(sections.every(s=>quiz.questions.some(q=>q.section_ids?.includes(s.id))),id+': subseção sem questões');
   await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
   await goto('aulas/'+id+'.html');
   const first=sections[0].id,second=sections[1].id;
   await page.waitForSelector('[data-ce-next="'+first+'"]',{state:'attached'});
   await page.locator('[data-ce-next="'+first+'"]').evaluate(el=>el.click());
   assert(await page.locator('[data-ce-read="'+first+'"]').isChecked(),id+': avanço não marca origem');
   assert(!await page.locator('[data-ce-read="'+second+'"]').isChecked(),id+': avanço marca destino');
   await page.locator('[data-ce-read="'+first+'"]').evaluate(el=>el.click());
   assert(!await page.locator('[data-ce-read="'+first+'"]').isChecked(),id+': leitura irreversível');
   await page.locator('[data-ce-next="'+sections.at(-1).id+'"]').evaluate(el=>el.click());
   await page.waitForURL('**/questoes-'+id+'.html?ceFlow=1');
   await page.waitForSelector('.ce-quiz-block-status');
   assert((await inspect()).logs.length===0,id+': leitura criou avaliação');
   const seen=[];let blocks=0;
   while(true){
     const shown=await page.locator('form[data-ce-quiz] [data-ce-question]').evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.ceQuestion,correct:n.dataset.correct,options:n.querySelectorAll('input[type=radio]').length})));
     assert(shown.length>0&&shown.length<=3,id+': bloco inválido');
     for(const q of shown){assert(expected.has(q.id)&&!seen.includes(q.id)&&expected.get(q.id).correct===q.correct,id+': ID/gabarito divergente');seen.push(q.id);}
     if(!blocks){await page.locator('form[data-ce-quiz] button[type="submit"]').click();assert((await inspect()).logs.length===0,id+': envio incompleto');}
     await answerQuiz(blocks===0?1:0);
     const feedback=await page.locator('[data-ce-feedback] .ce-quiz-feedback-list>li').evaluateAll(items=>items.map(li=>({number:li.value,status:li.querySelector('.ce-quiz-feedback-status')?.textContent,distractors:[...li.querySelectorAll('.ce-quiz-feedback-distractor')].map(p=>p.textContent)})));
     assert(feedback.length===shown.length&&feedback.every((x,i)=>x.number===seen.indexOf(shown[i].id)+1&&x.status===(blocks===0&&i===0?'INCORRETA':'CORRETA')&&x.distractors.length===shown[i].options-1&&x.distractors.every(d=>/^[A-E]:\s/.test(d))),id+': feedback inválido');
     if(!blocks){for(const width of [320,360,390,430,768]){await page.setViewportSize({width,height:780});assert(await page.locator('[data-ce-feedback] .ce-quiz-feedback-list>li').evaluateAll(items=>items.every(x=>x.scrollWidth<=x.clientWidth+1)),id+': feedback com overflow '+width);}await page.setViewportSize({width:390,height:780});}
     blocks++;
     const next=page.getByRole('button',{name:'Próximo bloco de questões →'});
     if(!await next.count())break;
     assert(blocks<=quiz.questions.length,id+': ciclo de navegação');await next.click();
   }
   const logs=(await inspect()).logs;
   assert(seen.length===expected.size&&logs.every(s=>s.exam==='ima')&&logs.reduce((n,s)=>n+s.valid,0)===expected.size&&logs.reduce((n,s)=>n+s.correct,0)===expected.size-1,id+': resultado agregado incorreto');
   assert(logs.flatMap(s=>s.wrongQuestionIds).join()===seen[0],id+': erro sem ID correto');
   console.log('OK: '+id+', '+seen.length+' questões, '+blocks+' blocos, leitura reversível, feedback e registro por ID.');
 }
 // Verificação de todos os distratores legados nos dados, inclusive os cartões contextuais.
 for(const name of ['questoes','questoes-adaptadas','questoes-ima-micro']){
   const b=JSON.parse(await readFile(resolve(root,'dados/'+name+'.json'),'utf8'));
   for(const q of b.questions){const labels=q.whyWrong.split(' | ').map(p=>p.slice(0,1).toLowerCase()).sort();const expected=Object.keys(q.options).filter(k=>k!==q.correct).sort();assert(labels.join()===expected.join(),name+': distratores divergentes '+q.id);}
 }
 const raw=(await readFile(resolve(root,'assets/cobranca-dados.js'),'utf8')).split('window.ConcursoCobrancaData=')[1].trim().replace(/;$/,'');
 const cards=JSON.parse(raw);
 for(const rows of Object.values(cards.cases))for(const q of rows){const labels=q.whyWrong.split(' | ').map(p=>p[0]).sort();assert(labels.join()===Array.from('ABCDE').filter((_,i)=>i!==q.answer).join(),'Cartão sem distratores '+q.n);}
 console.log('OK: três bancos ativos e cartões contextuais com justificativas por alternativa.');
 assert(errors.length===0,'Erros JS: '+errors.join('; '));
 console.log('SUCESSO: foco na teoria com prazo curto, faixas de questões e registros separados.');
}catch(e){failed=true;console.error(e);}
finally{await context.close();await browser.close();server.closeAllConnections?.();await new Promise(ok=>server.close(ok));}
if(failed)process.exitCode=1;

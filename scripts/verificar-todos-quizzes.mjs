// Regressão de TODOS os questionários publicados, inclusive 25 URLs da microtrilha.
// Contextos descartáveis, rede externa bloqueada, nenhuma informação do usuário.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {existsSync,readdirSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {resolve,sep,extname} from 'node:path';
const root=resolve('.'),chrome=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
assert(chrome,'Chrome indisponível');
const files=readdirSync('aulas').filter(n=>/^questoes-.*\.html$/.test(n)).sort().map(n=>'aulas/'+n);
const units=JSON.parse(readFileSync('dados/microaulas-ima.json','utf8')).units;
const pages=files.filter(n=>!n.endsWith('questoes-micro-ima.html')).concat(units.map(u=>'aulas/questoes-micro-ima.html?u='+encodeURIComponent(u.id)),['aulas/questoes-ima.html?de=3&ate=6']);
const widths=[320,360,390,430,768,1280];
const server=createServer((req,res)=>{try{const u=new URL(req.url,'http://127.0.0.1');const path=resolve(root,'.'+decodeURIComponent(u.pathname));assert(path.startsWith(root+sep));const type={'.js':'text/javascript','.json':'application/json','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.png':'image/png'}[extname(path)]||'application/octet-stream';const bytes=readFileSync(path);res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'});res.end(bytes);}catch{res.writeHead(404);res.end();}});
server.listen(0,'127.0.0.1');await once(server,'listening');
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:chrome,args:['--no-sandbox','--disable-dev-shm-usage']});
const results=[],failures=[];let cursor=0;
mkdirSync('artifacts/quiz-functional',{recursive:true});
async function audit(path){
 const isA22=path.split('?')[0]==='aulas/questoes-ima-2026-12-24.html';
 const expectedA22=isA22?JSON.parse(readFileSync('dados/questionarios/questoes-ima-2026-12-24.json','utf8')).questions.map(q=>q.id):null;
 if(expectedA22){assert.equal(new Set(expectedA22).size,expectedA22.length,'Aula 22: ID duplicado na fonte');}
 const context=await browser.newContext({viewport:{width:390,height:800},deviceScaleFactor:1});
 await context.route('**/*',route=>route.request().url().startsWith(base+'/')?route.continue():route.abort());
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const legacyRequests=[];
 await context.route(/\/dados\/(?:questoes-casan-aocp|blocos-questoes-casan|questoes-casan-extra)\.json(?:\?.*)?$/,route=>{legacyRequests.push(route.request().url());return route.fulfill({status:404,body:'Banco histórico indisponível no cenário IMA'});});
 try{
  await page.goto(base+'/'+path,{waitUntil:'domcontentloaded'});
  const form=page.locator('form[data-ce-quiz]');await form.locator('[data-ce-question]').first().waitFor({timeout:15000});
  assert.equal(await form.count(),1,path+': múltiplos formulários');
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]').length),0,path+': avaliação sem envio');
  const seen=new Set(),wrongIds=[];let valid=0,correct=0,annulled=0,blocks=0,expectedNumber=path.includes('de=3')?3:1,checks=0;
  do{
   const items=await form.locator('[data-ce-question]').evaluateAll(fields=>fields.map(f=>({id:f.dataset.ceQuestion,answer:f.dataset.correct,annulled:f.dataset.annulled==='true',number:Number(f.querySelector('legend').textContent.match(/^Questão\s+(\d+)/i)?.[1]),choices:[...f.querySelectorAll('input[type=radio]')].map(r=>r.value)})));
   assert(items.length,path+': bloco vazio');
   for(const q of items){assert(!seen.has(q.id),path+': questão repetida '+q.id);seen.add(q.id);assert.equal(q.number,expectedNumber++,path+': numeração');assert(q.choices.includes(q.answer),path+': gabarito ausente');}
   const wrong=items.find(q=>!q.annulled);if(wrong)wrongIds.push(wrong.id);
   // Força tentativa incompleta pelo motor, não apenas validação nativa do navegador.
   const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]').length);
   if(wrong){assert.equal(await form.evaluate(f=>window.ConcursoQuiz.submit(f)),false,path+': envio incompleto aceito');assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]').length),before);}
   await form.evaluate((f,{items,wrongId})=>{for(const q of items){if(q.annulled)continue;const chosen=q.id===wrongId?q.choices.find(a=>a!==q.answer):q.answer;[...f.querySelectorAll('input[type=radio]')].find(r=>r.name===q.id&&r.value===chosen).checked=true;}},{items,wrongId:wrong?.id});
   assert.equal(await form.evaluate(f=>window.ConcursoQuiz.submit(f)),true,path+': envio válido rejeitado');
   const feedback=await form.locator('[data-ce-feedback] .ce-quiz-feedback-list>li').evaluateAll(list=>list.map(li=>({number:li.value,status:li.querySelector('.ce-quiz-feedback-status')?.textContent,lines:[...li.querySelectorAll('p')].map(p=>p.textContent),distractors:[...li.querySelectorAll('.ce-quiz-feedback-distractor')].map(p=>p.textContent)})));
   assert.equal(feedback.length,items.length,path+': feedback incompleto');
   for(let i=0;i<items.length;i++){const q=items[i],f=feedback[i];assert.equal(f.number,q.number,path+': número do feedback');assert.equal(f.status,q.annulled?'ANULADA':q.id===wrong?.id?'INCORRETA':'CORRETA');assert(f.lines.some(x=>x.startsWith(q.annulled?'Fundamentação da anulação:':'Fundamentação:')),path+': fundamento ausente');
    if(q.annulled){annulled++;continue;}valid++;if(q.id!==wrong?.id)correct++;
    assert(f.lines.some(x=>x.startsWith('Gabarito:')),path+': gabarito ausente');assert.deepEqual(f.distractors.map(x=>x.match(/^[A-E]\s*:/i)?.[0]?.[0].toLowerCase()).sort(),q.choices.filter(k=>k!==q.answer).sort(),path+': distratores');
   }
   if(wrong){const select=form.locator('.ce-quiz-error-classification select');assert.equal(await select.count(),1);await select.selectOption('interpretacao');assert(await page.evaluate(id=>JSON.parse(localStorage.getItem('ce_question_logs_v1')).some(s=>s.errorKinds?.[id]==='interpretacao'),wrong.id));await select.selectOption('nao-classificado');assert(await page.evaluate(id=>JSON.parse(localStorage.getItem('ce_question_logs_v1')).every(s=>!s.errorKinds?.[id]),wrong.id));}
   for(const width of widths){await page.setViewportSize({width,height:800});const overflow=await form.locator('[data-ce-feedback] .ce-quiz-feedback-list>li').evaluateAll(nodes=>nodes.filter(x=>x.scrollWidth>x.clientWidth+2||x.getBoundingClientRect().right>innerWidth+2).length);assert.equal(overflow,0,path+': feedback com overflow em '+width);checks++;}
   if(!blocks){await page.setViewportSize({width:320,height:800});await form.locator('[data-ce-feedback]').screenshot({path:'artifacts/quiz-functional/'+path.replace(/[^a-z0-9-]/gi,'_')+'.png'});}
   await page.setViewportSize({width:390,height:800});
   const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]'));
   assert.equal(await form.evaluate(f=>window.ConcursoQuiz.submit(f)),false,path+': envio duplicado aceito');assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]').length),stored.length);
   blocks++;const next=form.getByRole('button',{name:'Próximo bloco de questões →'});if(!await next.count())break;
   assert(blocks<100,path+': ciclo');
   await next.click();
   // O avanço deve realmente remover o botão do bloco anterior.
   // Não repetir clique, não pular bloco e não mascarar duplicidade.
   await next.waitFor({state:'detached',timeout:5000});
   const nextNumber=await form.locator('[data-ce-question] legend').first().textContent();
   assert.equal(Number(nextNumber.match(/^Questão\s+(\d+)/i)?.[1]),expectedNumber,path+': avanço não chegou à próxima questão esperada');
  }while(true);
  if(expectedA22)assert.deepEqual([...seen],expectedA22,path+': IDs e ordem dos blocos divergem da fonte');
  assert.deepEqual(legacyRequests,[],path+': prática IMA requisitou banco exclusivo CASAN');
  const logs=await page.evaluate(()=>JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]'));
  assert.equal(logs.reduce((n,s)=>n+s.valid,0),valid,path+': válidas');assert.equal(logs.reduce((n,s)=>n+s.correct,0),correct,path+': acertos');assert.equal(logs.reduce((n,s)=>n+s.annulled,0),annulled,path+': anuladas');assert.deepEqual(logs.flatMap(s=>s.wrongQuestionIds).sort(),wrongIds.sort(),path+': erros');assert.deepEqual([...new Set(logs.map(s=>s.exam))],['ima'],path+': concursos misturados');assert.deepEqual(errors,[],path+': erros JS');
  return {path,questions:seen.size,valid,correct,annulled,blocks,viewportChecks:checks};
 }finally{await context.close();}
}
const stability=[];
try{await Promise.all(Array.from({length:4},async()=>{for(;;){const i=cursor++;if(i>=pages.length)return;const path=pages[i];try{const r=await audit(path);results.push(r);console.log('OK '+JSON.stringify(r));}catch(e){failures.push({path,error:String(e)});console.error('FALHA '+path+' '+e);}}}));
 // Reproduzir o cenário intermitente em três novos contextos, além da matriz integral.
 for(let attempt=1;attempt<=3;attempt++){
  const path='aulas/questoes-ima-2026-12-24.html?qa_repeat='+attempt;
  try{const r=await audit(path);stability.push(r);console.log('ESTABILIDADE A22 '+JSON.stringify(r));}
  catch(e){failures.push({path,error:String(e)});console.error('FALHA ESTABILIDADE A22 '+path+' '+e);}
 }
}finally{await browser.close();server.closeAllConnections?.();await new Promise(ok=>server.close(ok));}
writeFileSync('artifacts/quiz-functional/resultados.json',JSON.stringify({pages:pages.length,results,stability,failures},null,2));console.log('TOTAL '+JSON.stringify({pages:pages.length,passed:results.length,questions:results.reduce((n,r)=>n+r.questions,0),blocks:results.reduce((n,r)=>n+r.blocks,0),viewportChecks:results.reduce((n,r)=>n+r.viewportChecks,0),stabilityChecks:stability.length,failures}));if(failures.length)process.exitCode=1;

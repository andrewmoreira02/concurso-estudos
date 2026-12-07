// Regressão dirigida de aulas IMA 32–34. Dados exclusivamente sintéticos.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {existsSync,readFileSync,mkdirSync} from 'node:fs';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {createRequire} from 'node:module';
const axePath=createRequire(import.meta.url).resolve('axe-core/axe.min.js');
import {resolve,sep,extname} from 'node:path';
const root=resolve('.');
const chrome=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
const server=createServer(async(req,res)=>{
 try{const u=new URL(req.url,'http://127.0.0.1'),p=resolve(root,'.'+decodeURIComponent(u.pathname));if(!p.startsWith(root+sep))throw Error('path');
 const types={'.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.html':'text/html'};
 res.writeHead(200,{'Content-Type':types[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(await readFile(p));}catch{if(!res.headersSent)res.writeHead(404);res.end();}
});
server.listen(0,'127.0.0.1');await once(server,'listening');
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:chrome,args:['--no-sandbox','--disable-dev-shm-usage']});
const ids=['ima-2027-01-07','ima-2027-01-08','ima-2027-01-09'];
const widths=[320,360,390,430,768,1280],LOG='ce_question_logs_v1',DONE='ce_review_done_v1';
mkdirSync('artifacts/ima-32-34',{recursive:true});
const db=Object.fromEntries(ids.map(id=>[id,JSON.parse(readFileSync('dados/questionarios/questoes-'+id+'.json','utf8')).questions]));
const catalog=JSON.parse(readFileSync('dados/concursos.json','utf8'));
const allIds=ids.flatMap(id=>db[id].map(q=>q.id));
assert.equal(new Set(allIds).size,allIds.length);
async function layout(page,label){
 const bad=await page.evaluate(()=>{
  const width=innerWidth, problems=[];
  if(document.documentElement.scrollWidth>width+2||document.body.scrollWidth>width+2)problems.push('documento '+document.documentElement.scrollWidth);
  const els=document.querySelectorAll('main :is(p,li,legend,label,td,th,button,input,pre,code,table,figure,svg,img),main :is(.diagram,.nl-table-wrap,.ce-lesson-tools,.ce-lesson-tools-content,.ce-quiz-feedback-list)');
  for(const el of els){
   if(el.closest('[hidden]'))continue;
   const closed=el.closest('details:not([open])');if(closed&&!el.closest('summary'))continue;
   const s=getComputedStyle(el),r=el.getBoundingClientRect();if(s.display==='none'||s.visibility==='hidden'||r.width<4||r.height<4)continue;
   if(r.left<-3||r.right>width+3)problems.push(el.tagName+' '+(el.id||el.className)+' '+Math.round(r.left)+'..'+Math.round(r.right)+' '+el.textContent.trim().slice(0,50));
   if(el.matches('pre,table,figure,.diagram,.nl-table-wrap,.ce-lesson-tools,.ce-lesson-tools-content,.ce-quiz-feedback-list')&&el.scrollWidth>el.clientWidth+3)problems.push('interno '+el.tagName+' '+el.scrollWidth+'/'+el.clientWidth);
  }
  return problems;
 });
 assert.deepEqual(bad,[],label);
}
async function capture(page,tag,preview=false){
 await page.screenshot({path:'artifacts/ima-32-34/'+tag+'.png',animations:'disabled'});
 if(preview){const b=await page.screenshot({type:'jpeg',quality:40,animations:'disabled'});console.log('VISUAL '+tag+' '+b.toString('base64'));}
}
async function readLogs(page){return page.evaluate(k=>JSON.parse(localStorage.getItem(k)||'[]'),LOG);}
let total=0;
try{
 for(const width of widths){
  const ctx=await browser.newContext({viewport:{width,height:width>=1280?900:760},isMobile:width<1280,hasTouch:width<1280,deviceScaleFactor:1,reducedMotion:'reduce'});
  await ctx.route('**/*',r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
  const page=await ctx.newPage();page.on('dialog',d=>d.accept());const errs=[];page.on('pageerror',e=>errs.push(e.message));
  for(const [n,id] of ids.entries()){
   const tag=String(32+n)+'-'+width, qs=db[id],src=JSON.parse(readFileSync('dados/aulas-diarias/'+id+'.json','utf8'));
   const sections=src.modules.flatMap(m=>m.sections.map(s=>s.id));
   assert.deepEqual(catalog.adaptive_study.lessons.find(x=>x.id===id).question_ids,qs.map(q=>q.id));
   await page.goto(base+'/aulas/'+id+'.html');await page.locator('a.ce-step-next').first().waitFor();await page.evaluate(()=>document.fonts.ready);
   assert.equal(await page.locator('input[data-ce-read]').count(),sections.length);
   assert.equal(await page.locator('[data-ce-module-count]').count(),src.modules.length);
   await layout(page,tag+' teoria');await capture(page,tag+'-aula',width===320);
   const input=page.locator('input[data-ce-read]').first();
   await input.check();assert.equal(await input.isChecked(),true);
   await page.reload();await page.locator('a.ce-step-next').first().waitFor();assert.equal(await input.isChecked(),true);
   await input.uncheck();assert.equal(await input.isChecked(),false);
   await page.locator('a.ce-step-next').first().click();assert.equal(await input.isChecked(),true);assert.equal(await page.locator('input[data-ce-read]').nth(1).isChecked(),false);
   await input.uncheck();
   await page.locator('#ferramentas-da-aula > summary').click();
   await layout(page,tag+' backup aberto');
   await page.locator('#ce-next-reading-preference input').uncheck();
   await page.locator('a.ce-step-next').first().click();assert.equal(await input.isChecked(),false);
   for(const s of sections){await page.locator('#'+s+' h3').scrollIntoViewIfNeeded();await capture(page,tag+'-'+s);}
   if(width<=430){
    await page.evaluate(id=>{location.hash=id;document.getElementById(id).scrollIntoView({block:'start',behavior:'instant'});},sections.at(-1));
    const bar=page.locator('.ce-reader-bottom');await bar.waitFor({state:'visible'});
    await page.waitForFunction(()=>document.querySelector('.ce-reader-bottom a:last-child')?.textContent.includes('questões'));
    const clipping=await bar.locator('a').evaluateAll(links=>links.filter(a=>a.scrollWidth>a.clientWidth+2||a.scrollHeight>a.clientHeight+2).map(a=>a.textContent));
    assert.deepEqual(clipping,[],tag+' barra fixa com texto cortado');await capture(page,tag+'-barra-final',width===320);
   }
   if(width===320||width===1280){await page.addScriptTag({path:axePath});const axe=await page.evaluate(async()=>{const r=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return {violations:r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))};});assert.deepEqual(axe.violations,[],tag+' axe');console.log('AXE '+tag+' '+JSON.stringify(axe));}
   await page.goto(base+'/aulas/questoes-'+id+'.html');await page.locator('.ce-quiz-block-status').waitFor();await layout(page,tag+' quiz');
   await capture(page,tag+'-quiz',width===320);
   const found=[],wrong=[],old=(await readLogs(page)).length;
   const quiz=page.locator('form[data-ce-quiz]');
   // Envio incompleto deve ser recusado sem registrar avaliação.
   await quiz.locator('button[type=submit]').click();assert.equal((await readLogs(page)).length,old);
   let block=0;
   while(await quiz.locator('fieldset[data-ce-question]').count()){
    const current=await quiz.locator('fieldset[data-ce-question]').evaluateAll(fs=>fs.map(f=>({id:f.dataset.ceQuestion,answer:f.dataset.correct,options:[...f.querySelectorAll('input[type=radio]')].map(r=>r.value)})));
    const expectedWrong=[];
    for(const [i,v] of current.entries()){const q=qs.find(q=>q.id===v.id);assert.ok(q);assert.equal(q.correct,v.answer);assert.deepEqual(v.options,Object.keys(q.options).sort());assert.ok(!found.includes(v.id));found.push(v.id);
     const answer=i===0?v.options.find(x=>x!==v.answer):v.answer;if(i===0){expectedWrong.push(v.id);wrong.push(v.id);}
     await quiz.locator('input[name="'+v.id+'"][value="'+answer+'"]').check();
    }
    const before=(await readLogs(page)).length;
    await quiz.locator('button[type=submit]').click();
    const sessions=await readLogs(page),latest=sessions.at(-1);
    assert.equal(sessions.length,before+1);assert.equal(latest.exam,'ima');assert.equal(latest.subject,'ti');
    assert.equal(latest.valid,current.length);assert.equal(latest.correct,current.length-1);assert.equal(latest.annulled,0);assert.deepEqual(latest.questionIds,current.map(v=>v.id));assert.deepEqual(latest.wrongQuestionIds,expectedWrong);
    assert.equal(await quiz.locator('.ce-quiz-feedback-list > li').count(),current.length);
    for(const [i,v] of current.entries()){const item=quiz.locator('.ce-quiz-feedback-list > li').nth(i);assert.equal(await item.locator('.ce-quiz-feedback-distractor').count(),v.options.length-1);assert.equal(await item.getAttribute('value'),String(qs.findIndex(q=>q.id===v.id)+1));}
    await layout(page,tag+' feedback '+(++block));if(width===320)await capture(page,tag+'-feedback-'+block,block===1);
    await quiz.evaluate(form=>form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));assert.equal((await readLogs(page)).length,before+1);
    const next=quiz.getByRole('button',{name:/Próximo bloco de questões/});if(!await next.count())break;await next.click();
   }
   assert.deepEqual(found,qs.map(q=>q.id));total+=found.length;
   console.log('OK '+tag+' '+found.length+' questões, '+block+' blocos, '+wrong.length+' erros sintéticos; leitura reversível, backup aberto, gabarito, feedback, persistência e largura.');
  }
  const logs=await readLogs(page),intervals=catalog.review_policy.interval_days,expected=logs.filter(s=>s.valid>s.correct).length*intervals.length;
  await page.goto(base+'/revisoes.html');await page.locator('#reviewAutoList [data-review-task]').first().waitFor({timeout:30000});
  assert.equal(await page.locator('#reviewAutoList [data-review-task]').count(),expected);
  const session=logs.find(s=>s.wrongQuestionIds.some(q=>q.includes('fechamento-'))),task=session.id+'-'+intervals[0];
  await page.locator('[data-review-task="'+task+'"]').click();
  const review=page.locator('#reviewAutoPractice form[data-ce-quiz]');
  await review.waitFor();
  const fields=await review.locator('[data-ce-question]').evaluateAll(fs=>fs.map(f=>({id:f.dataset.ceQuestion,correct:f.dataset.correct})));
  assert.ok(session.wrongQuestionIds.every(id=>fields.some(f=>f.id===id)),'revisão não recuperou o erro da aula');
  for(const v of fields)await review.locator('input[name="'+v.id+'"][value="'+v.correct+'"]').check();
  await review.locator('button[type=submit]').click();
  assert.equal(await page.evaluate(([k,id])=>JSON.parse(localStorage.getItem(k)||'{}')[id],[DONE,task]),true);
  await page.locator('[data-undo-review="'+task+'"]').click();
  assert.equal(await page.evaluate(([k,id])=>JSON.parse(localStorage.getItem(k)||'{}')[id],[DONE,task]),false);
  assert.deepEqual(errs,[]);
  console.log('OK '+width+'px revisões +1/+3/+7 conforme configuração, erro específico, conclusão e reversão; '+expected+' tarefas sintéticas.');
  await ctx.close();
 }
 assert.equal(total,allIds.length*widths.length);
 console.log('ACEITE DIRIGIDO: '+allIds.length+' IDs, '+total+' respostas testadas, 6 larguras, sem dados pessoais.');
}finally{await browser.close();server.close();}

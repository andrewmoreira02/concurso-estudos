/* QA no Chromium: bancos separados exibem só a faixa solicitada.
 * Logs sintéticos em navegador descartável; não acessa Supabase nem dados pessoais. */
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright-core';
const chrome=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
if(!chrome||!existsSync(chrome))throw Error('Chromium indisponível');
const sets=JSON.parse(readFileSync('dados/blocos-questoes-casan.json','utf8')).sets;
const browser=await chromium.launch({headless:true,executablePath:chrome,args:['--no-sandbox','--allow-file-access-from-files']});
async function historicFixture(context){
 await context.addInitScript(()=>{const original=window.fetch.bind(window);window.fetch=async(input,init)=>{const res=await original(input,init);if(!String(input instanceof Request?input.url:input).includes('dados/concursos.json')||!res.ok)return res;const cfg=await res.json();cfg.exams.casan.status='ativo';return new Response(JSON.stringify(cfg),{status:200,headers:{'Content-Type':'application/json'}});};});
}
let count=0;
try{
 for(const width of [320,390,430]){
  const context=await browser.newContext({viewport:{width,height:850},isMobile:true,hasTouch:true});
  await historicFixture(context);
  for(const s of sets){
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   const url=pathToFileURL(resolve(s.href)).href+'?de=1&ate=3';
   await page.goto(url,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>document.querySelectorAll('[data-ce-practice="topic"] [data-ce-question]').length===3,{timeout:15000});
   const details=await page.evaluate(()=>({
    ids:[...document.querySelectorAll('[data-ce-practice="topic"] [data-ce-question]')].map(el=>el.dataset.ceQuestion),
    title:document.title,
    width:document.documentElement.scrollWidth,
    forms:document.querySelectorAll('[data-ce-practice="topic"] [data-ce-quiz]').length,
    exam:document.querySelector('[data-ce-practice="topic"] form')?.dataset.exam,
    opt:[...document.querySelectorAll('[data-ce-practice="topic"] [data-ce-question]')].map(el=>el.querySelectorAll('input[type="radio"]').length),
    reading:Object.keys(localStorage).filter(k=>/read|lido/.test(k)).sort(),
    logs:JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]').length
   }));
   assert.deepEqual(details.ids,s.question_ids.slice(0,3),s.id+' não isolou questões 1–3');
   assert.equal(details.forms,1,s.id+' formulário duplicado');
   assert.equal(details.exam,'casan',s.id+' editou outra prova');
   assert(details.opt.every(n=>n>=4&&n<=5),s.id+' alternativas faltando');
   assert(details.width<=width+3,s.id+' overflow mobile '+width+'px: '+details.width);
   assert.equal(errors.length,0,s.id+' erro JS: '+errors.join(' | '));
   const form=page.locator('[data-ce-practice="topic"] form[data-ce-quiz]');
   await form.locator('button[type="submit"]').click();
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]').length),details.logs,
    s.id+' envio incompleto criou sessão');
   const items=form.locator('[data-ce-question]');
   let annulled=0;
   for(let i=0;i<3;i++){
    const field=items.nth(i);
    const correct=await field.getAttribute('data-correct');
    const radios=field.locator('input[type="radio"]');
    const cancelled=await field.getAttribute('data-annulled')==='true';
    const disabled=await radios.evaluateAll(nodes=>nodes.every(n=>n.disabled));
    assert.equal(disabled,cancelled,s.id+' estado de alternativas anuladas');
    assert.equal(cancelled, (await field.getAttribute('data-ce-question'))==='ti-bigo-08',s.id+' anulação esperada na fixture');
    if(cancelled){annulled++;assert.equal(await radios.evaluateAll(nodes=>nodes.filter(n=>n.checked).length),0);continue;}
    await field.locator('input[type="radio"][value="'+correct+'"]').check();
   }
   await form.locator('button[type="submit"]').click();
   await page.waitForFunction(n=>JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]').length>n,details.logs,{timeout:5000});
   const after=await page.evaluate(()=>({
    logs:JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]'),
    reading:Object.keys(localStorage).filter(k=>/read|lido/.test(k)).sort()
   }));
   assert.deepEqual(after.reading,details.reading,s.id+' questões alteraram estado de leitura');
   const groupCount=await page.evaluate(()=>new Set([...document.querySelectorAll('[data-ce-practice="topic"] [data-ce-question]')].map(el=>el.dataset.ceSubject)).size);
   const recent=after.logs.slice(-groupCount);
   assert(after.logs.length===details.logs+groupCount,s.id+' envio deve gravar uma sessão por disciplina');
   assert(recent.every(log=>log.exam==='casan')&&recent.reduce((n,x)=>n+x.valid,0)===3-annulled&&
     recent.reduce((n,x)=>n+x.correct,0)===3-annulled&&recent.reduce((n,x)=>n+x.annulled,0)===annulled,
    s.id+' correção/registro por disciplina incorretos');
   count++;
   console.log('OK '+width+'px '+s.id+' · só 1–3 e correção após envio');
   await page.close();
  }
  await context.close();
 }
 // Recusar faixa fora dos limites, jamais exibir todas as questões como fallback.
 const badContext=await browser.newContext();await historicFixture(badContext);const bad=await badContext.newPage();
 const url=pathToFileURL(resolve(sets[0].href)).href+'?de=40&ate=50';
 await bad.goto(url,{waitUntil:'domcontentloaded'});
 await bad.waitForFunction(()=>document.querySelector('[data-ce-practice="topic"]')?.textContent?.includes('Faixa de questões inválida'),{timeout:15000});
 assert.equal(await bad.locator('[data-ce-practice="topic"] [data-ce-question]').count(),0,
  'Faixa inválida não pode exibir questões não solicitadas');
 await bad.close();await badContext.close();
 console.log('SUCESSO: '+count+' blocos mobile isolados, faixas exatas, alternativas, envio e Lido preservado.');
}finally{await browser.close();}

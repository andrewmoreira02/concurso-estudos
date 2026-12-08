/* Verificação fim-a-fim da nova trilha IMA com navegador descartável.
 * Confirma 1 seção, Lido reversível, questões no mesmo assunto,
 * correção/sessão IMA ao enviar e link para o próximo texto. */
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright-core';
const chrome=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
if(!chrome||!existsSync(chrome))throw Error('Chromium indisponível');
const units=JSON.parse(readFileSync('dados/microaulas-ima.json','utf8')).units;
const bank=JSON.parse(readFileSync('dados/questoes-ima-micro.json','utf8'));
assert.equal(units.length,25);
assert.equal(bank.questions.length,64);
assert.equal(units.reduce((n,u)=>n+u.question_ids.length,0),78);
// No modo publicado, comparar os recursos efetivamente usados com o checkout antes do E2E.
const published=process.argv.includes('--published');
const base='https://andrewmoreira02.github.io/concurso-estudos/';
if(published){
 const paths=['aulas/microaula-ima.html','aulas/questoes-micro-ima.html','aulas/algoritmos-oo.html',
  'assets/ima-micro.js','assets/ima-micro-next.js','assets/practice-auto.js','assets/quiz.js','assets/cobranca-dados.js','assets/lesson-unified.js',
  'assets/new-lesson.css','assets/lesson-unified.css','assets/practice-auto.css','assets/diagramas-mobile.css','assets/diagramas-mobile.js',
  'dados/microaulas-ima.json','dados/questoes-ima-micro.json','dados/questoes.json','dados/questoes-reais.json','dados/questoes-adaptadas.json','dados/concursos.json'];
 const expected=new Map(paths.map(path=>[path,readFileSync(path)]));
 let failures=[];
 for(let attempt=0;attempt<12;attempt++){
  failures=(await Promise.all(paths.map(async path=>{
   try{
    const url=new URL(path,base);url.searchParams.set('qa',String(Date.now())+'-'+attempt);
    const res=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(15000)});
    if(!res.ok)return path+' HTTP '+res.status;
    if(!Buffer.from(await res.arrayBuffer()).equals(expected.get(path)))return path+' diverge do checkout';
    return null;
   }catch(error){return path+': '+error.message;}
  }))).filter(Boolean);
  if(!failures.length)break;
  console.log('Aguardando versão pública: '+failures.join('; '));
  if(attempt<11)await new Promise(r=>setTimeout(r,10000));
 }
 assert.equal(failures.length,0,'Recursos públicos divergentes: '+failures.join('; '));
 console.log('Recursos públicos idênticos ao checkout: '+paths.join(', '));
}
const browser=await chromium.launch({headless:true,executablePath:chrome,args:['--no-sandbox','--allow-file-access-from-files']});
const context=await browser.newContext({viewport:{width:390,height:850},isMobile:true,hasTouch:true});
// Teste público não envia dados sintéticos a serviços externos.
if(published)await context.route('**/*',route=>route.request().url().startsWith(base)?route.continue():route.abort());
const page=await context.newPage(),errors=[];
page.on('pageerror',e=>errors.push(e.message));
const file=(path)=>published?new URL(path,base).href:pathToFileURL(resolve(path)).href;
try{
 const first=units[0];
 await page.goto(file('aulas/microaula-ima.html')+'?u='+first.id,{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.querySelectorAll('#microRoot article.nl-section').length===1,{timeout:15000});
 const rendered=await page.evaluate(()=>({
   article:document.querySelector('#microRoot article.nl-section')?.id,
   inputs:[...document.querySelectorAll('#microRoot input[data-ce-read]')].map(x=>x.dataset.ceRead),
   width:document.documentElement.scrollWidth
 }));
 assert.equal(rendered.article,first.source.section);
 assert.deepEqual(rendered.inputs,[first.source.section]);
 assert(rendered.width<=393,'Microaula transborda 390px: '+rendered.width);
 const check=page.locator('#microRoot input[data-ce-read]');
 await check.check();
 assert(await page.evaluate(id=>JSON.parse(localStorage.getItem('ce_lesson_read_v1:algoritmos-oo')).read.includes(id),first.source.section));
 assert.equal(await page.locator('#microNext').isVisible(),true,'Questões não foram sugeridas após Lido');
 await check.uncheck();
 assert.equal(await page.locator('#microNext').isVisible(),false,'Lido não pode ser irreversível');
 await page.locator('#microMarkGo').click();
 await page.waitForURL(/questoes-micro-ima\.html\?u=ima-alg-1-1/,{timeout:15000});
 try{await page.waitForFunction(expected=>document.querySelectorAll('[data-ce-practice="ima-micro"] fieldset[data-ce-question]').length===expected,first.question_ids.length,{timeout:9000});}
 catch(error){
   const stage=await page.locator('[data-ce-practice="ima-micro"]').textContent().catch(()=>'(raiz ausente)');
   console.error('DIAGNÓSTICO IMA: ',stage,'; erros JS:',errors);
   throw error;
 }
 assert.equal(await page.locator('[data-ce-practice="ima-micro"] form').getAttribute('data-exam'),'ima');
 const items=page.locator('[data-ce-practice="ima-micro"] fieldset[data-ce-question]');
 assert.deepEqual(await items.evaluateAll(nodes=>nodes.map(n=>n.dataset.ceQuestion)),first.question_ids);
 assert.equal(await items.count(),first.question_ids.length);
 assert(first.question_ids.includes('ti-bigo-08-v2'),'Substituta justa ausente da microaula');
 assert(!first.question_ids.includes('ti-bigo-08'),'Questão anulada não pode integrar microaula ativa');
 const expectedAnnulled=0;
 const expectedValid=3;
 const quizWidth=await page.evaluate(()=>document.documentElement.scrollWidth);
 assert(quizWidth<=393,'Quiz transborda 390px: '+quizWidth);
 for(const field of await items.all()){
  const id=await field.getAttribute('data-ce-question'),cancelled=await field.getAttribute('data-annulled')==='true';
  const radios=field.locator('input[type="radio"]');
  assert.equal(cancelled,false,'Questão ativa não pode estar anulada');
  if(id==='ti-bigo-08-v2'){assert.equal(await field.getAttribute('data-correct'),'c');assert.match(await field.textContent(),/Θ\(n\)/u);}
  assert.equal(await radios.evaluateAll(nodes=>nodes.every(n=>n.disabled)),cancelled);
  if(cancelled){assert.equal(await radios.evaluateAll(nodes=>nodes.filter(n=>n.checked).length),0);continue;}
  await field.locator('input[type="radio"][value="'+await field.getAttribute('data-correct')+'"]').check();
 }
 await page.locator('[data-ce-practice="ima-micro"] form button[type="submit"]').click();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]').length>0,{timeout:8000});
 const logs=await page.evaluate(()=>JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]'));
 assert.equal(logs.length,1);assert.equal(logs[0].exam,'ima');assert.equal(logs[0].valid,expectedValid);assert.equal(logs[0].correct,expectedValid);assert.equal(logs[0].annulled,expectedAnnulled);assert.deepEqual(logs[0].questionIds,first.question_ids);
 await page.waitForFunction(()=>document.querySelector('#imaNextLink')?.getAttribute('href')?.includes('u=ima-alg-2-1'),{timeout:5000});
 assert.deepEqual(errors,[],'Erros JS: '+errors.join(' | '));
 // Regressões negativas: substituir somente a primeira referência na resposta simulada do catálogo.
 for(const invalidId of ['ti-bigo-08','fixture-questao-inexistente','fixture-questao-inelegivel']){
  const negative=await browser.newContext({viewport:{width:390,height:850},isMobile:true,hasTouch:true});
  try{
   if(published)await negative.route('**/*',route=>route.request().url().startsWith(base)?route.continue():route.abort());
   await negative.addInitScript(id=>{const original=window.fetch.bind(window);window.fetch=async(input,init)=>{
    const response=await original(input,init),url=String(input instanceof Request?input.url:input);
    if(!response.ok)return response;
    if(url.includes('dados/microaulas-ima.json')){
     const data=await response.json();data.units[0].question_ids[0]=id;
     return new Response(JSON.stringify(data),{status:200,headers:{'Content-Type':'application/json'}});
    }
    if(id==='fixture-questao-inelegivel'&&url.endsWith('dados/questoes.json')){
     const data=await response.json(),q=data.questions.find(q=>q.id==='ti-bigo-08-v2');
     data.questions.push({...q,id,exams:['casan']});
     return new Response(JSON.stringify(data),{status:200,headers:{'Content-Type':'application/json'}});
    }
    return response;
   };},invalidId);
   const rejected=await negative.newPage();
   await rejected.goto(file('aulas/questoes-micro-ima.html')+'?u='+first.id,{waitUntil:'domcontentloaded'});
   await rejected.waitForFunction(()=>document.querySelector('[data-ce-practice="ima-micro"]')?.textContent.includes('Conjunto de microaula IMA com questão inválida'));
   assert.equal(await rejected.locator('[data-ce-practice="ima-micro"] fieldset[data-ce-question]').count(),0);
   assert.equal(await rejected.evaluate(()=>JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]').length),0);
  }finally{await negative.close();}
 }
 console.log('SUCESSO: 3 questões válidas e 3 acertos IMA, substituta Θ(n), rejeição de anulada/inexistente/inelegível, Lido reversível e próximo texto.');
}finally{await context.close();await browser.close();}

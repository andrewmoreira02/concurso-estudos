/* QA no Chromium: bancos separados exibem só a faixa solicitada.
 * Logs sintéticos em navegador descartável; não acessa Supabase nem dados pessoais. */
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright-core';
const chrome=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
if(!chrome||!existsSync(chrome))throw Error('Chromium indisponível');
// Doze unidades reais do IMA (quatro por disciplina, priorizando conjuntos
// com mais de três itens) substituem os doze antigos blocos exclusivos CASAN.
// O cenário misto sintético cobre anulação e contagem por disciplina.
const units=JSON.parse(readFileSync('dados/microaulas-ima.json','utf8')).units;
const sets=['ti','adm','legislacao'].flatMap(subject=>units.filter(u=>u.subject===subject)
 .sort((a,b)=>b.question_ids.length-a.question_ids.length).slice(0,4)
 .map(u=>({id:u.id,href:u.questions_href,question_ids:u.question_ids.slice(0,3),type:'ima-micro',from:1,to:3})));
assert.equal(sets.length,12,'Fixture exige doze unidades IMA distintas');
const origins=new Map(JSON.parse(readFileSync('dados/questoes-reais.json','utf8')).questions.map(q=>[q.id,q]));
const adapted=JSON.parse(readFileSync('dados/questoes-adaptadas.json','utf8')).questions;
const pool=['ti','portugues','rlm'].flatMap((subject,i)=>adapted.filter(q=>q.subject===subject&&origins.get(q.origin_id)?.exams.includes('ima')).slice(0,[8,2,2][i]));
assert.equal(pool.length,12,'Treino IMA deve ter 12 itens');
const annulledOrigin=pool[7].id,annulledId='qa-range-annulled-v1';
sets.push({id:'qa-mixed-annulled',href:'aulas/questoes-ima.html',question_ids:[annulledId,...pool.slice(8,10).map(q=>q.id)],type:'ima',from:8,to:10});
const browser=await chromium.launch({headless:true,executablePath:chrome,args:['--no-sandbox','--allow-file-access-from-files']});
async function rangeFixture(context){
 await context.route(/^https?:\/\//,route=>route.abort());
 await context.addInitScript(({annulledOrigin,annulledId})=>{
  const original=window.fetch.bind(window);
  window.__qaLegacyRequests=[];
  window.fetch=async(input,init)=>{
   const path=String(input instanceof Request?input.url:input);
   if(/dados\/(?:questoes-casan-aocp|blocos-questoes-casan|questoes-casan-extra)\.json(?:\?|$)/.test(path)){
    window.__qaLegacyRequests.push(path);
    return new Response('Banco arquivado indisponível',{status:404});
   }
   const res=await original(input,init);
   if(!location.pathname.endsWith('/questoes-ima.html')||!path.includes('dados/questoes-adaptadas.json')||!res.ok)return res;
   const data=await res.json(),q=data.questions.find(q=>q.id===annulledOrigin);
   if(!q)throw Error('Questão de origem da fixture não encontrada');
   // Mutação exclusiva deste navegador descartável; não alterar o banco publicado.
   Object.assign(q,{id:annulledId,annulled:true,prompt:'Fixture sintética de anulação: este item não deve exigir resposta nem penalizar o candidato.'});
   return new Response(JSON.stringify(data),{status:200,headers:{'Content-Type':'application/json'}});
  };
 },{annulledOrigin,annulledId});
}
function rangeUrl(s,from=s.from,to=s.to){
 const [path,query='']=s.href.split('?'),url=new URL(pathToFileURL(resolve(path)).href);
 url.search=query;url.searchParams.set('de',String(from));url.searchParams.set('ate',String(to));
 return url.href;
}
let count=0;
try{
 for(const width of [320,390,430]){
  const context=await browser.newContext({viewport:{width,height:850},isMobile:true,hasTouch:true});
  await rangeFixture(context);
  for(const s of sets){
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   const url=rangeUrl(s);
   await page.goto(url,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>document.querySelectorAll('[data-ce-practice] [data-ce-question]').length===3,null,{timeout:15000});
   const details=await page.evaluate(()=>({
    ids:[...document.querySelectorAll('[data-ce-practice] [data-ce-question]')].map(el=>el.dataset.ceQuestion),
    title:document.title,
    width:document.documentElement.scrollWidth,
    forms:document.querySelectorAll('[data-ce-practice] [data-ce-quiz]').length,
    exam:document.querySelector('[data-ce-practice] form')?.dataset.exam,
    opt:[...document.querySelectorAll('[data-ce-practice] [data-ce-question]')].map(el=>el.querySelectorAll('input[type="radio"]').length),
    reading:Object.keys(localStorage).filter(k=>/read|lido/.test(k)).sort(),
    logs:JSON.parse(localStorage.getItem('ce_question_logs_v1')||'[]').length
   }));
   assert.deepEqual(details.ids,s.question_ids,s.id+' não isolou a faixa '+s.from+'–'+s.to);
   assert.equal(details.forms,1,s.id+' formulário duplicado');
   assert.equal(details.exam,'ima',s.id+' editou outra prova');
   assert(details.opt.every(n=>n>=4&&n<=5),s.id+' alternativas faltando');
   assert(details.width<=width+3,s.id+' overflow mobile '+width+'px: '+details.width);
   assert.equal(errors.length,0,s.id+' erro JS: '+errors.join(' | '));
   const form=page.locator('[data-ce-practice] form[data-ce-quiz]');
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
    assert.equal(cancelled, (await field.getAttribute('data-ce-question'))===annulledId,s.id+' anulação esperada na fixture');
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
   assert.deepEqual(await page.evaluate(()=>window.__qaLegacyRequests),[],s.id+' requisitou banco CASAN');
   const groupCount=await page.evaluate(()=>new Set([...document.querySelectorAll('[data-ce-practice] [data-ce-question]')].map(el=>el.dataset.ceSubject)).size);
   const recent=after.logs.slice(-groupCount);
   assert(after.logs.length===details.logs+groupCount,s.id+' envio deve gravar uma sessão por disciplina');
   assert(recent.every(log=>log.exam==='ima')&&recent.reduce((n,x)=>n+x.valid,0)===3-annulled&&
     recent.reduce((n,x)=>n+x.correct,0)===3-annulled&&recent.reduce((n,x)=>n+x.annulled,0)===annulled,
    s.id+' correção/registro por disciplina incorretos');
   count++;
   console.log('OK '+width+'px '+s.id+' · só '+s.from+'–'+s.to+' e correção após envio');
   await page.close();
  }
  await context.close();
 }
 // Recusar faixa fora dos limites, jamais exibir todas as questões como fallback.
 const badContext=await browser.newContext();await rangeFixture(badContext);const bad=await badContext.newPage();
 const url=rangeUrl(sets[0],40,50);
 await bad.goto(url,{waitUntil:'domcontentloaded'});
 await bad.waitForFunction(()=>document.querySelector('[data-ce-practice]')?.textContent?.includes('Faixa de questões inválida'),null,{timeout:15000});
 assert.equal(await bad.locator('[data-ce-practice] [data-ce-question]').count(),0,
  'Faixa inválida não pode exibir questões não solicitadas');
 assert.deepEqual(await bad.evaluate(()=>window.__qaLegacyRequests),[],'Faixa inválida consultou banco arquivado');
 await bad.close();await badContext.close();
 assert.equal(count,39,'Cobertura mobile incompleta');
 console.log('SUCESSO: '+count+' blocos mobile IMA, faixas exatas, anulação sintética, envio e Lido preservado; sem bancos CASAN.');
}finally{await browser.close();}

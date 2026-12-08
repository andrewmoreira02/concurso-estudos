import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve} from 'node:path';
import {EventEmitter} from 'node:events';
import {pathToFileURL} from 'node:url';
import {inventory,staticGraph,observeRequests,evidenceFor,validateEvidence,validateInventory} from './auditoria-mobile-dependencias.mjs';
const root=mkdtempSync(resolve(tmpdir(),'ce-deps-'));
try{
 for(const d of ['assets','dados','aulas'])mkdirSync(resolve(root,d));
 const files={'aulas/teste.html':'<!doctype html><link href="../assets/main.css?v=1" rel="stylesheet"><script type="module" src="../assets/main.js"></script><p style="font-family:x">Fixture</p><img src="../assets/figure.svg">',
 'assets/main.css':'@import "theme.css";','assets/theme.css':'@font-face{font-family:x;src:url(font.woff2)}',
 'assets/font.woff2':'synthetic font','assets/main.js':'Promise.all([import("./dynamic.js"),fetch("../dados/data.json").then(r=>r.json())]).then(()=>window.ready=true);',
 'assets/dynamic.js':'export const x=1;','dados/data.json':'{"x":1}','assets/figure.svg':'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><rect width="20" height="20"/></svg>','assets/conditional.js':'export const y=1'};
 for(const [p,s] of Object.entries(files))writeFileSync(resolve(root,p),s);
 const names=Object.keys(files),manifest=inventory(root,names),entry='aulas/teste.html';
 const graph=staticGraph(root,entry,manifest);
 for(const p of names.filter(p=>!p.endsWith('conditional.js')))assert(graph.files.some(x=>x.file===p),'Dependência transitiva ausente: '+p);
 const page=new EventEmitter(),trace=observeRequests(page,root,entry,manifest,320);
 trace.state('interactive');
 const req={url:()=>pathToFileURL(resolve(root,'assets/conditional.js')).href+'?token=synthetic-secret#hash',resourceType:()=> 'script'};
 page.emit('request',req);page.emit('requestfinished',req);
 const outside={url:()=> 'https://example.org/private?secret=1',resourceType:()=> 'fetch'};page.emit('request',outside);
 const runtime=trace.stop(),evidence=evidenceFor(root,entry,manifest,runtime);
 assert.equal(runtime.edges.length,1);assert.equal(runtime.edges[0].state,'interactive');assert.equal(runtime.edges[0].status,'finished');
 assert(!JSON.stringify(evidence).includes('synthetic-secret'));assert(!JSON.stringify(evidence).includes('example.org'));
 validateEvidence(root,entry,manifest,evidence,320);validateInventory(manifest,inventory(root,names));
 for(const p of ['assets/theme.css','assets/dynamic.js','dados/data.json','assets/font.woff2','assets/figure.svg','assets/conditional.js']){
  writeFileSync(resolve(root,p),files[p]+' ');
  const changed=inventory(root,names);assert.equal(changed[entry],manifest[entry]);
  assert.throws(()=>validateEvidence(root,entry,changed,evidence,320),/Dependências alteradas/);
  assert.throws(()=>validateInventory(manifest,changed),/Manifesto público alterado/);
  writeFileSync(resolve(root,p),files[p]);
 }
 assert.throws(()=>validateEvidence(root,entry,manifest,{...evidence,missing:['assets/absent.js']},320),/incompleta/);
 if(process.argv.includes('--browser')){
  const {chromium}=await import('playwright-core');
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--no-sandbox','--allow-file-access-from-files']});
  try{
   const page=await browser.newPage({viewport:{width:320,height:780}});
   const tracer=observeRequests(page,root,entry,manifest,320);
   await page.goto(pathToFileURL(resolve(root,entry)).href);
   await page.waitForFunction(()=>window.ready===true);
   await page.evaluate(()=>document.fonts.ready.then(()=>true));
   tracer.state('interactive');
   await page.evaluate(()=>import('../assets/conditional.js'));
   const observed=tracer.stop();
   for(const p of names)assert(observed.edges.some(x=>x.to===p),'Requisição Playwright ausente: '+p);
   assert(observed.edges.some(x=>x.to==='assets/conditional.js'&&x.state==='interactive'));
   validateEvidence(root,entry,manifest,evidenceFor(root,entry,manifest,observed),320);
   console.log('SUCESSO: requisições reais Playwright, CSS, fonte, SVG, JSON e import dinâmico.');
  }finally{await browser.close();}
 }
 console.log('SUCESSO: dependências indiretas, runtime, privacidade e invalidação sem alterar HTML.');
}finally{rmSync(root,{recursive:true,force:true});}

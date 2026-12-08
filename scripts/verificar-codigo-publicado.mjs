import { chromium } from 'playwright-core';
import { existsSync, readFileSync, mkdirSync } from 'node:fs';
import { lessonAssetVersion, demoAssetVersion } from './versao-assets-aula.mjs';
import assert from 'node:assert/strict';
import {editorialSlugs,editorialBodyPattern} from './limpeza-editorial.mjs';
const base='https://andrewmoreira02.github.io/concurso-estudos/';
const expected=JSON.parse(readFileSync('dados/aulas-diarias/ima-2026-11-24.json','utf8')).modules.flatMap(m=>m.sections).find(s=>s.id==='d24-1-1').blocks.find(b=>b.type==='code').code;
const chrome=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
assert(chrome,'Chromium indisponível');
const browser=await chromium.launch({executablePath:chrome,headless:true,args:['--no-sandbox']});
mkdirSync('artifacts/codigo-publicado',{recursive:true});
try{
 for(const width of [320,385,390,1280]){
  // Aproximação POCO F8 Pro: 1156 px físicos / DPR 3 ≈ 385 CSS px;
  // altura CSS 780 estima a área útil com barras do navegador. Não é aparelho físico.
  const poco=width===385;
  const page=await browser.newPage({viewport:{width,height:poco?780:900},...(poco?{deviceScaleFactor:3,isMobile:true,hasTouch:true}:{})});
  let last;
  for(let attempt=0;attempt<12;attempt++){
   try{
    const url=base+'aulas/ima-2026-11-24.html?verificacao='+lessonAssetVersion('js')+'#d24-1-1';
    // Navegação completa a cada tentativa: repetir URL com fragmento pode retornar null.
    await page.goto('about:blank');
    const response=await page.goto(url.replace('#', '&tentativa='+attempt+'-'+Date.now()+'#'),{waitUntil:'domcontentloaded',timeout:20000});
    assert(response?.ok(),'HTTP '+response?.status());
    const firstDebugger=page.locator('#d24-1-1 [data-ce-debugger]').first();
    const firstCode=firstDebugger.locator(':scope > pre > code');
    const keyword=firstCode.locator('.ce-syntax-keyword').first();
    await firstDebugger.locator('.ce-debug-code-line.ce-debug-active').waitFor({timeout:5000});
    assert.equal(await firstDebugger.locator('[data-demo-code-toggle]').count(),0,'Código completo sem alternância');
    assert.ok(await firstCode.locator('.ce-debug-code-line').evaluateAll(linhas=>linhas.length>1&&linhas.every(linha=>getComputedStyle(linha).display!=='none')),'Todas as linhas devem permanecer disponíveis');
    await keyword.waitFor({state:'visible',timeout:5000});
    assert.equal(await page.locator('[data-ce-debugger]').count(),15,'Quantidade de depuradores no site');
    assert.equal(await page.locator('link[href*="demonstracoes.css"]').getAttribute('href'),'../assets/demonstracoes.css?v='+demoAssetVersion('css'));
    assert.equal(await page.locator('script[src*="demonstracoes.js"]').getAttribute('src'),'../assets/demonstracoes.js?v='+demoAssetVersion('js'));
    assert.equal(await page.locator('[data-ce-debugger] > pre[tabindex="0"]').count(),15,'Foco dos painéis na publicação');
    assert.ok(await page.locator('.ce-debug-cell').count()>0,'Visualização do vetor indisponível');
    const result=await page.locator('#d24-1-1 [data-ce-debugger] > pre > code').first().evaluate(el=>{
      const s=getComputedStyle(el),p=getComputedStyle(el.parentElement);
      return {text:el.textContent,border:s.borderTopWidth,padding:s.paddingTop,outer:p.borderTopWidth,colors:[...new Set([...el.querySelectorAll('span')].map(x=>getComputedStyle(x).color))],overflow:el.scrollWidth-el.clientWidth,css:document.querySelector('link[href*="lesson-unified.css"]').href,js:document.querySelector('script[src*="lesson-unified.js"]').src};
    });
    assert.equal(result.text,expected);
    assert.equal(result.border,'0px');assert.equal(result.padding,'0px');assert.notEqual(result.outer,'0px');
    assert(result.colors.length>=4);assert(result.overflow<=3);
    assert(result.css.endsWith('?v='+lessonAssetVersion('css')), 'CSS publicado ainda não corresponde: '+result.css);
    assert(result.js.endsWith('?v='+lessonAssetVersion('js')), 'JS publicado ainda não corresponde: '+result.js);
    await page.locator('#d24-1-1 [data-ce-debugger] > pre:has(> code)').first().screenshot({path:'artifacts/codigo-publicado/'+width+'.png'});
    const demos=page.locator('[data-ce-debugger]');
    for(let indice=0;indice<await demos.count();indice++){
      const demo=demos.nth(indice);
      const nome='artifacts/codigo-publicado/depurador-'+width+'-'+String(indice+1).padStart(2,'0');
      if(width<=600){
        const geometria=await demo.locator(':scope > pre > code').evaluate(el=>({viewport:document.documentElement.clientWidth,code:el.clientWidth,painel:el.parentElement.getBoundingClientRect().width,overflow:el.scrollWidth-el.clientWidth}));
        assert.ok(geometria.painel>=geometria.viewport*.92,JSON.stringify(geometria));
        assert.ok(geometria.code>=geometria.viewport*.85,JSON.stringify(geometria));
        assert.ok(geometria.overflow<=3,JSON.stringify(geometria));
        assert.ok(await demo.locator('.ce-debug-code-line').evaluateAll(linhas=>linhas.length>1&&linhas.every(linha=>getComputedStyle(linha).display!=='none')));
      }
      await demo.locator('[data-demo-action="restart"]').click();
      assert.equal(await demo.locator('[data-demo-action="pause"]').textContent(),'Reproduzir');
      assert.ok(await demo.locator('[data-demo-tip]').count()>0,'Dicas específicas ausentes');
      if(poco||width===1280){
        await demo.screenshot({path:nome+'-inicio.png',scale:'css'});
        const quantidade=await demo.locator('.ce-demo-steps > li').count();
        for(let passo=0;passo<Math.floor(quantidade/2);passo++)await demo.locator('[data-demo-action="next"]').evaluate(botao=>botao.click());
        await demo.screenshot({path:nome+'-intermediario.png',scale:'css'});
        if(poco){
          await demo.locator(':scope > pre').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
          await page.screenshot({path:nome+'-viewport.png',scale:'css'});
        }
      }
      await demo.locator('[data-demo-action="finish"]').click();
      await demo.screenshot({path:nome+'.png',scale:'css'});
    }
    console.log('URL pública verificada: '+width+'px; '+JSON.stringify({...result,text:undefined}));
    last=null;break;
   }catch(e){last=e;console.log('Tentativa '+(attempt+1)+': '+e.message);if(attempt<11)await new Promise(r=>setTimeout(r,10000));}
  }
  await page.close();if(last)throw last;
 }
}finally{await browser.close()}

// O Pages precisa servir exatamente os HTMLs do lote editorial limpo, não apenas a aula de código.

for(const path of [...editorialSlugs().map(slug=>'aulas/'+slug+'.html'),'aulas.html']){
 const expectedHtml=readFileSync(path,'utf8');
 let error;
 for(let attempt=0;attempt<12;attempt++){
  try{
   const response=await fetch(base+path+'?editorial='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(20000)});
   assert(response.ok,'HTTP '+response.status+' em '+path);
   const actual=await response.text();
   assert.equal(actual,expectedHtml,'Versão publicada diverge: '+path);
   if(path!=='aulas.html')assert.doesNotMatch(actual,editorialBodyPattern,path);
   console.log('Limpeza editorial publicada, HTML idêntico: '+path);
   error=null;break;
  }catch(e){error=e;console.log('Editorial '+path+' tentativa '+(attempt+1)+': '+String(e.message).slice(0,180));if(attempt<11)await new Promise(r=>setTimeout(r,10000));}
 }
 if(error)throw error;
}

for(const path of ['assets/demonstracoes.js','assets/demonstracoes.css']){
 const expectedAsset=readFileSync(path,'utf8');
 let error;
 for(let attempt=0;attempt<12;attempt++){
  try{
   const response=await fetch(base+path+'?v='+demoAssetVersion(path.endsWith('.js')?'js':'css'),{cache:'no-store',signal:AbortSignal.timeout(20000)});
   assert(response.ok,'HTTP '+response.status+' em '+path);
   assert.equal(await response.text(),expectedAsset,'Asset publicado diverge: '+path);
   console.log('Asset publicado idêntico: '+path);
   error=null;break;
  }catch(e){error=e;console.log('Asset '+path+' tentativa '+(attempt+1)+': '+String(e.message).slice(0,180));if(attempt<11)await new Promise(r=>setTimeout(r,10000));}
 }
 if(error)throw error;
}

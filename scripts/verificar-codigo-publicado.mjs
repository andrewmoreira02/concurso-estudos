import { chromium } from 'playwright-core';
import { existsSync, readFileSync, mkdirSync } from 'node:fs';
import { lessonAssetVersion } from './versao-assets-aula.mjs';
import assert from 'node:assert/strict';
const base='https://andrewmoreira02.github.io/concurso-estudos/';
const expected=JSON.parse(readFileSync('dados/aulas-diarias/ima-2026-11-24.json','utf8')).modules.flatMap(m=>m.sections).find(s=>s.id==='d24-1-1').blocks.find(b=>b.type==='code').code;
const chrome=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
assert(chrome,'Chromium indisponível');
const browser=await chromium.launch({executablePath:chrome,headless:true,args:['--no-sandbox']});
mkdirSync('artifacts/codigo-publicado',{recursive:true});
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:900}});
  let last;
  for(let attempt=0;attempt<12;attempt++){
   try{
    const url=base+'aulas/ima-2026-11-24.html?verificacao='+lessonAssetVersion('js')+'#d24-1-1';
    // Navegação completa a cada tentativa: repetir URL com fragmento pode retornar null.
    await page.goto('about:blank');
    const response=await page.goto(url.replace('#', '&tentativa='+attempt+'-'+Date.now()+'#'),{waitUntil:'domcontentloaded',timeout:20000});
    assert(response?.ok(),'HTTP '+response?.status());
    await page.locator('#d24-1-1 pre code[data-ce-syntax="python"] .ce-syntax-keyword').first().waitFor({timeout:5000});
    const result=await page.locator('#d24-1-1 pre > code').evaluate(el=>{
      const s=getComputedStyle(el),p=getComputedStyle(el.parentElement);
      return {text:el.textContent,border:s.borderTopWidth,padding:s.paddingTop,outer:p.borderTopWidth,colors:[...new Set([...el.querySelectorAll('span')].map(x=>getComputedStyle(x).color))],overflow:el.scrollWidth-el.clientWidth,css:document.querySelector('link[href*="lesson-unified.css"]').href,js:document.querySelector('script[src*="lesson-unified.js"]').src};
    });
    assert.equal(result.text,expected);
    assert.equal(result.border,'0px');assert.equal(result.padding,'0px');assert.notEqual(result.outer,'0px');
    assert(result.colors.length>=4);assert(result.overflow<=3);
    assert(result.css.endsWith('?v='+lessonAssetVersion('css')), 'CSS publicado ainda não corresponde: '+result.css);
    assert(result.js.endsWith('?v='+lessonAssetVersion('js')), 'JS publicado ainda não corresponde: '+result.js);
    await page.locator('#d24-1-1 pre').screenshot({path:'artifacts/codigo-publicado/'+width+'.png'});
    console.log('URL pública verificada: '+width+'px; '+JSON.stringify({...result,text:undefined}));
    last=null;break;
   }catch(e){last=e;console.log('Tentativa '+(attempt+1)+': '+e.message);if(attempt<11)await new Promise(r=>setTimeout(r,10000));}
  }
  await page.close();if(last)throw last;
 }
}finally{await browser.close()}

// O Pages precisa servir exatamente os HTMLs do lote editorial limpo, não apenas a aula de código.
const editorialSlugs=['ima-2026-11-24','ima-2026-11-25','ima-2026-11-26','ima-2026-11-27','ima-2026-11-28','ima-2026-11-29','ima-2026-12-07','ima-2026-12-08','ima-2026-12-09','ima-2026-12-10','ima-2026-12-11'];
for(const path of [...editorialSlugs.map(slug=>'aulas/'+slug+'.html'),'aulas.html']){
 const expectedHtml=readFileSync(path,'utf8');
 let error;
 for(let attempt=0;attempt<12;attempt++){
  try{
   const response=await fetch(base+path+'?editorial='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(20000)});
   assert(response.ok,'HTTP '+response.status+' em '+path);
   const actual=await response.text();
   assert.equal(actual,expectedHtml,'Versão publicada diverge: '+path);
   if(path!=='aulas.html')assert.doesNotMatch(actual,/Núcleo sugerido: 55 minutos|Ajuste ao tempo disponível|concentre-se nas lacunas/i,path);
   console.log('Limpeza editorial publicada, HTML idêntico: '+path);
   error=null;break;
  }catch(e){error=e;console.log('Editorial '+path+' tentativa '+(attempt+1)+': '+String(e.message).slice(0,180));if(attempt<11)await new Promise(r=>setTimeout(r,10000));}
 }
 if(error)throw error;
}

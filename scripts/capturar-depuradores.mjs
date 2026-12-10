// Capturas reutilizáveis de estados reais; geração não implica inspeção humana.
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
const aula=process.argv[2]||'aulas/ima-2026-11-24.html';
const destino='artifacts/depuradores-visual';
mkdirSync(destino,{recursive:true});
const chrome=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
assert.ok(chrome,'Chrome não encontrado');
const browser=await chromium.launch({executablePath:chrome,headless:true,args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
const mobileProfiles=JSON.parse(readFileSync(resolve('config/mobile-profiles.json'),'utf8')).profiles;
const perfis=[
 {nome:'poco-385',profileId:'poco-f8-pro-approx',viewport:mobileProfiles['poco-f8-pro-approx'].viewport,deviceScaleFactor:mobileProfiles['poco-f8-pro-approx'].deviceScaleFactor,isMobile:mobileProfiles['poco-f8-pro-approx'].isMobile,hasTouch:mobileProfiles['poco-f8-pro-approx'].hasTouch},
 {nome:'desktop-1280',profileId:'desktop-1280',viewport:mobileProfiles['desktop-1280'].viewport,deviceScaleFactor:mobileProfiles['desktop-1280'].deviceScaleFactor,isMobile:mobileProfiles['desktop-1280'].isMobile,hasTouch:mobileProfiles['desktop-1280'].hasTouch}
];
const relatorio={aula,commit:process.env.GITHUB_SHA||null,perfis:[],estados:[]};
try{
 for(const {nome,profileId,...perfil} of perfis){
  const page=await browser.newPage({...perfil,reducedMotion:'reduce'});
  await page.goto(pathToFileURL(resolve(aula)).href);
  await page.locator('.ce-debug-active').first().waitFor();
  await page.evaluate(()=>document.fonts.ready);
  const demos=page.locator('[data-ce-debugger]'), quantidade=await demos.count();
  if(aula==='aulas/ima-2026-11-24.html')assert.equal(quantidade,16);
  relatorio.perfis.push({nome,profileId,profile:mobileProfiles[profileId],quantidade,...await page.evaluate(()=>({viewport:innerWidth,altura:innerHeight,dpr:devicePixelRatio}))});
  for(let i=0;i<quantidade;i++){
   const d=demos.nth(i), etapas=d.locator('.ce-demo-steps > li'), total=await etapas.count();
   const titulo=await d.getAttribute('aria-label'), prefixo=nome+'-'+String(i+1).padStart(2,'0');
   const btn=acao=>d.locator('[data-demo-action="'+acao+'"]');
   await btn('restart').evaluate(b=>b.click());
   let pos=0;
   for(const alvo of new Set([0,Math.floor((total-1)/2),total-1])){
    while(pos<alvo){await btn('next').evaluate(b=>{if(b.disabled)throw Error('Próxima indisponível');b.click()});pos++}
    assert.equal(await d.locator('[data-demo-progress]').textContent(),'Etapa '+(alvo+1)+' de '+total);
    assert.equal(await btn('pause').textContent(),'Reproduzir');
    assert.ok(await etapas.nth(alvo).isVisible());
    const arquivo=prefixo+'-etapa-'+String(alvo+1).padStart(3,'0')+'.png';
    await d.screenshot({path:destino+'/'+arquivo,animations:'disabled',scale:'device',timeout:15000});
    const medidas=await d.evaluate(el=>{
     const code=el.querySelector(':scope > pre'), state=el.querySelector('.ce-demo-steps > li:not([hidden])');
     const membro=[...code.querySelectorAll('.ce-debug-code-line')].find(x=>x.textContent.includes('getSimpleName'));
     let identificador=null;
     if(membro){
      const walker=document.createTreeWalker(membro,NodeFilter.SHOW_TEXT), chars=[];let node;
      while((node=walker.nextNode()))for(let k=0;k<node.length;k++)chars.push({node,k,c:node.data[k]});
      const termo='getSimpleName', start=chars.map(x=>x.c).join('').indexOf(termo);
      if(start>=0){const ys=[];for(const ch of chars.slice(start,start+termo.length)){const range=document.createRange();range.setStart(ch.node,ch.k);range.setEnd(ch.node,ch.k+1);ys.push(Math.round(range.getBoundingClientRect().top))}identificador={linhas:[...new Set(ys)],quebrado:new Set(ys).size>1}}
     }
     const box=e=>e?{width:e.clientWidth,scrollWidth:e.scrollWidth,height:e.clientHeight,scrollHeight:e.scrollHeight}:null;
     return {demo:box(el),codigo:box(code),controles:box(el.querySelector('.ce-demo-controls')),estado:box(state),linhaAtiva:el.querySelector('.ce-debug-active')?.getAttribute('data-line'),dica:!!state?.querySelector('[data-demo-tip]'),metricas:!!state?.querySelector('[data-demo-visual-kind="metrics"]'),saida:state?.querySelector('[data-demo-visual-kind="output"]')?.textContent||null,identificador};
    });
    relatorio.estados.push({nome,titulo,total,etapa:alvo+1,arquivo,...medidas});
    if(medidas.identificador)assert.equal(medidas.identificador.quebrado,false,'getSimpleName não deve quebrar dentro do identificador em '+nome);
   }
   await d.locator(':scope > pre').focus();
   await page.keyboard.press('Tab');
   await page.evaluate(()=>document.activeElement?.scrollIntoView({block:'center',behavior:'instant'}));
   await page.screenshot({path:destino+'/'+prefixo+'-foco.png',animations:'disabled',scale:'device'});
   const dica=d.locator('[data-demo-tip-toggle]');
   if(await dica.isVisible()){
    const ids=(await dica.getAttribute('aria-controls')||'').split(/\s+/).filter(Boolean);
    const tips=d.locator('[data-demo-tip]');
    const totalTips=await tips.count();
    const tipsExpandidas=()=>d.evaluate(root=>root.querySelectorAll('[data-demo-tip]:not([hidden])').length);
    assert.ok(ids.length>0,'Dicas devem estar ligadas por aria-controls');
    assert.ok(totalTips>0,'O depurador deve conter dicas');
    assert.equal(await dica.getAttribute('aria-expanded'),'true');
    assert.equal(await tipsExpandidas(),totalTips,'Estado expandido deve liberar todas as dicas');
    await dica.click();
    assert.equal(await dica.getAttribute('aria-expanded'),'false');
    assert.equal(await tipsExpandidas(),0,'Ocultar dicas deve ocultar todos os conteúdos');
    await dica.click();
    assert.equal(await dica.getAttribute('aria-expanded'),'true');
    assert.equal(await tipsExpandidas(),totalTips,'Mostrar dicas deve restaurar os conteúdos');
    await dica.focus();
    await dica.press('Space');
    assert.equal(await dica.getAttribute('aria-expanded'),'false','Space deve ocultar as dicas');
    assert.equal(await tipsExpandidas(),0);
    await dica.press('Enter');
    assert.equal(await dica.getAttribute('aria-expanded'),'true','Enter deve reabrir as dicas');
    assert.equal(await tipsExpandidas(),totalTips);
   }
  }
  await page.close();
 }
}finally{
 writeFileSync(destino+'/manifesto.json',JSON.stringify(relatorio,null,2)+'\n');
 await browser.close();
}

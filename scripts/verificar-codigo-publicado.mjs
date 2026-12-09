import { chromium } from 'playwright-core';
import { existsSync, readFileSync, mkdirSync } from 'node:fs';
import { lessonAssetVersion, demoAssetVersion, newLessonAssetVersion } from './versao-assets-aula.mjs';
import assert from 'node:assert/strict';
import {editorialSlugs,editorialBodyPattern} from './limpeza-editorial.mjs';
const base='https://andrewmoreira02.github.io/concurso-estudos/';
const expected=JSON.parse(readFileSync('dados/aulas-diarias/ima-2026-11-24.json','utf8')).modules.flatMap(m=>m.sections).find(s=>s.id==='d24-1-1').blocks.find(b=>b.type==='code').code;
const chrome=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
assert(chrome,'Chromium indisponível');
const browser=await chromium.launch({executablePath:chrome,headless:true,args:['--no-sandbox']});
mkdirSync('artifacts/codigo-publicado',{recursive:true});
try{
 for(const width of [320,360,385,390,430,1280]){
  // Aproximação POCO F8 Pro: 1156 px físicos / DPR 3 ≈ 385 CSS px;
  // altura CSS 780 estima a área útil com barras do navegador. Não é aparelho físico.
  const poco=width===385;
  const page=await browser.newPage({viewport:{width,height:poco?780:900},...(poco?{deviceScaleFactor:3,isMobile:true,hasTouch:true}:{})});
  let last;
  for(let attempt=0;attempt<24;attempt++){
   try{
    const url=base+'aulas/ima-2026-11-24.html?verificacao='+lessonAssetVersion('js')+'#d24-1-1';
    // Navegação completa a cada tentativa: repetir URL com fragmento pode retornar null.
    await page.goto('about:blank');
    const response=await page.goto(url.replace('#', '&tentativa='+attempt+'-'+Date.now()+'#'),{waitUntil:'domcontentloaded',timeout:20000});
    assert(response?.ok(),'HTTP '+response?.status());
    assert.equal(await page.locator('html').getAttribute('lang'),'pt-BR');
    assert.equal(await page.locator('html').getAttribute('translate'),'no');
    assert.equal(await page.locator('meta[name="google"]').getAttribute('content'),'notranslate');
    assert.equal(await page.locator('link[href*="new-lesson.css"]').getAttribute('href'),'../assets/new-lesson.css?v='+newLessonAssetVersion());
    const firstDebugger=page.locator('#d24-1-1 [data-ce-debugger]').first();
    const firstCode=firstDebugger.locator(':scope > pre > code');
    const keyword=firstCode.locator('.ce-syntax-keyword').first();
    await firstDebugger.locator('.ce-debug-code-line.ce-debug-active').waitFor({timeout:5000});
    assert.equal(await firstDebugger.locator('[data-demo-code-toggle]').count(),0,'Código completo sem alternância');
    assert.ok(await firstCode.locator('.ce-debug-code-line').evaluateAll(linhas=>linhas.length>1&&linhas.every(linha=>getComputedStyle(linha).display!=='none')),'Todas as linhas devem permanecer disponíveis');
    await keyword.waitFor({state:'visible',timeout:5000});
    assert.equal(await page.locator('[data-ce-debugger]').count(),16,'Quantidade de depuradores no site');
    assert.equal(await page.locator('link[href*="demonstracoes.css"]').getAttribute('href'),'../assets/demonstracoes.css?v='+demoAssetVersion('css'));
    assert.equal(await page.locator('script[src*="demonstracoes.js"]').getAttribute('src'),'../assets/demonstracoes.js?v='+demoAssetVersion('js'));
    assert.equal(await page.locator('[data-ce-debugger] > pre[tabindex="0"]').count(),16,'Foco dos painéis na publicação');
    const colecoesDebugger=page.locator('[data-ce-debugger][aria-label="Lista, conjunto e mapa: operações"]');
    assert.equal(await colecoesDebugger.count(),1);
    const colecoesCode=colecoesDebugger.locator(':scope > pre > code');
    await colecoesCode.waitFor({state:'visible',timeout:5000});
    assert.equal(await colecoesCode.getAttribute('data-language'),'python');
    const tokens=await colecoesCode.evaluate(el=>{
      const names=['keyword','type','builtin','method','variable','string','number','operator'];
      return Object.fromEntries(names.map(name=>{const token=el.querySelector('.ce-syntax-'+name);return [name,token?{text:token.textContent,color:getComputedStyle(token).color}:null];}));
    });
    for(const name of ['keyword','type','builtin','method','variable','string','number','operator'])assert.ok(tokens[name],`Destaque sintático ausente: ${name}`);
    assert.notEqual(tokens.type.color,tokens.variable.color);
    assert.notEqual(tokens.string.color,tokens.number.color);
    const syntaxProbe=await page.evaluate(()=>{
 const root=document.querySelector('.ce-lesson-page');
 const criar=(linguagem,codigo)=>{const pre=document.createElement('pre');pre.className='ce-code-block';pre.style.cssText='position:fixed;left:-10000px;top:0;width:1px;height:1px;overflow:hidden';const code=document.createElement('code');code.dataset.language=linguagem;code.textContent=codigo;pre.append(code);root.append(pre);return {pre,code};};
 const python=criar('python',"def exemplo(valor):\n    if valor is None:\n        return False\n    return True\nlista = list()\nconjunto = set()\nmapa = dict()\nlista.append(1)\nconjunto.add(1)\nCAPACIDADE = 5\nresultado = 2 == 2\nresultado -= 1\nresultado = -resultado - 2 // 3 ** 2\nprint('ok-a', lista, conjunto, mapa) # comentário");
 const java=criar('java',"class Animal {\n    int idade;\n    int falar() { return idade > 0 ? idade - 1 : 0; }\n    void limpar() {}\n}\nclass Cao extends Animal {}\n");
 window.CEHighlightLessonCode(root);
 const textos=(code,classe)=>Array.from(code.querySelectorAll('.ce-syntax-'+classe)).map(el=>el.textContent.trim());
 const names=['keyword','type','builtin','function','method','variable','constant','number','string','literal','operator','comment'];
 const colors=Object.fromEntries(names.map(name=>{const el=python.code.querySelector('.ce-syntax-'+name)||java.code.querySelector('.ce-syntax-'+name);return [name,el?getComputedStyle(el).color:null];}).filter(([,color])=>color));
  const background=getComputedStyle(python.pre).backgroundColor;
  const activeLine=document.createElement('span');
  activeLine.className='ce-debug-code-line ce-debug-active';
  activeLine.textContent='linha ativa';
  root.append(activeLine);
  const activeBackground=getComputedStyle(activeLine).backgroundColor;
  const resultado={python:{keyword:textos(python.code,'keyword'),type:textos(python.code,'type'),builtin:textos(python.code,'builtin'),function:textos(python.code,'function'),method:textos(python.code,'method'),constant:textos(python.code,'constant'),literal:textos(python.code,'literal'),operator:textos(python.code,'operator'),string:textos(python.code,'string'),number:textos(python.code,'number'),comment:textos(python.code,'comment')},java:{type:textos(java.code,'type'),method:textos(java.code,'method'),variable:textos(java.code,'variable'),operator:textos(java.code,'operator')},colors,background,activeBackground};
 python.pre.remove();java.pre.remove();activeLine.remove();return resultado;
});
assert.ok(syntaxProbe.python.keyword.includes('def')&&syntaxProbe.python.function.includes('exemplo'),'Palavras reservadas e funções devem ter classes próprias.');
assert.ok(['list','set','dict'].every(x=>syntaxProbe.python.type.includes(x)),'list, set e dict devem ser tipos.');
assert.ok(['append','add'].every(x=>syntaxProbe.python.method.includes(x)),'append e add devem ser métodos.');
assert.ok(syntaxProbe.python.builtin.includes('print'),'print deve ser função nativa.');
assert.ok(syntaxProbe.python.constant.includes('CAPACIDADE'),'Constantes devem ter classe própria.');
assert.ok(['True','False','None'].every(x=>syntaxProbe.python.literal.includes(x)),'True, False e None devem ser literais.');
assert.ok(syntaxProbe.python.operator.includes('==')&&syntaxProbe.python.string.includes("'ok-a'")&&syntaxProbe.python.comment.some(x=>x.includes('comentário')),'Operadores, strings e comentários devem ser destacados.');
assert.ok(['Animal','Cao','int','void'].every(x=>syntaxProbe.java.type.includes(x)),'Tipos declarados e primitivos Java devem ser reconhecidos como tipos.');
assert.ok(['-','-=','//','**'].every(x=>syntaxProbe.python.operator.includes(x)),'Operadores Python simples e compostos devem receber destaque.');
assert.ok(['-','?',':','>'].every(x=>syntaxProbe.java.operator.includes(x)),'Operadores Java simples e ternários devem receber destaque.');
assert.ok(syntaxProbe.java.method.includes('falar')&&syntaxProbe.java.variable.includes('idade'),'Métodos e variáveis Java devem ter destaque distinto.');
assert.equal(new Set(Object.values(syntaxProbe.colors)).size,Object.keys(syntaxProbe.colors).length,'Cada categoria sintática presente deve ter cor própria.');
const rgb = value => (value.match(/[0-9]+(?:\.[0-9]+)?/g)||[]).slice(0,3).map(Number);
const linear = value => { const c=value/255; return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4; };
const luminance = color => { const [r,g,b]=rgb(color); return 0.2126*linear(r)+0.7152*linear(g)+0.0722*linear(b); };
const contraste = (a,b) => { const x=luminance(a),y=luminance(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); };
for(const [category,color] of Object.entries(syntaxProbe.colors)){
 assert.ok(contraste(color,syntaxProbe.background)>=4.5,`Contraste insuficiente para ${category}: ${color} sobre ${syntaxProbe.background}`);
 assert.ok(contraste(color,syntaxProbe.activeBackground)>=4.5,`Contraste insuficiente na linha ativa para ${category}: ${color} sobre ${syntaxProbe.activeBackground}`);
}

const circularCode=page.locator('[data-ce-debugger][aria-label="Fila circular: índices, retorno e estados cheio/vazio"] > pre > code');
    assert.equal(await circularCode.getAttribute('data-language'),'python');
    assert.ok(await circularCode.locator('.ce-syntax-literal').count()>0,'Literais True, False e None devem receber destaque próprio');
    for(const diagram of ['busca-binaria-intervalo.svg','pilha-fila-lifo-fifo.svg','fila-circular-indices.svg','recursao-fibonacci-ramificada.svg','lista-encadeada-simples.svg','oo-classe-objeto-referencia.svg','java-compilacao-execucao.svg','solid-dip-dependencias.svg']){
      const image=page.locator(`img[src="../assets/diagramas/${diagram}"]`);
      assert.equal(await image.count(),1,`Diagrama ausente: ${diagram}`);
      assert.ok((await image.getAttribute('alt'))?.trim(),`Texto alternativo ausente: ${diagram}`);
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(img=>img.decode());
      assert.ok(await image.evaluate(img=>img.complete&&img.naturalWidth>0),`Diagrama não carregou: ${diagram}`);
      if(width===385||width===1280)await image.locator('..').screenshot({path:'artifacts/codigo-publicado/diagrama-'+width+'-'+diagram+'.png',scale:'css'});
    }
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
    // Comparações simples: cabeçalhos uma vez, tabela nativa e sem cartões repetidos.
    const tables=page.locator('.nl-section table.nl-compare');
    assert.equal(await tables.count(),5,'Cinco tabelas compactas da Aula 01');
    for(const table of await tables.all()){
      assert.equal(await table.getAttribute('data-ce-mobile-table'),'compact');
      await table.waitFor({state:'visible',timeout:5000});
      const info=await table.evaluate(el=>{const rect=el.getBoundingClientRect();const style=getComputedStyle(el);const cards=el.nextElementSibling;
        return {title:el.caption.textContent,display:style.display,font:parseFloat(style.fontSize),width:rect.width,height:rect.height,overflow:el.scrollWidth-el.clientWidth,viewport:document.documentElement.clientWidth,headers:[...el.tHead.rows[0].cells].map(c=>c.textContent),rows:[...el.tBodies[0].rows].map(r=>[...r.cells].map(c=>c.textContent)),rowHeights:[...el.tBodies[0].rows].map(r=>r.getBoundingClientRect().height),cardsVisible:cards?.classList.contains('ce-mobile-table-cards')&&getComputedStyle(cards).display!=='none',cellOverflow:[...el.querySelectorAll('td,th')].some(c=>c.scrollWidth-c.clientWidth>2)}});
      assert.equal(info.display,'table',info.title);assert.ok(info.width<=info.viewport+2&&info.overflow<=2&&!info.cellOverflow,JSON.stringify(info));
      assert.ok(!info.cardsVisible&&info.font>=13,JSON.stringify(info));
      assert.equal(await table.evaluate(el=>el.nextElementSibling?.classList.contains('ce-mobile-table-cards')||false),false,'Tabela compacta não deve gerar cartões');
      if(info.title==='Estruturas e operações'){
        assert.deepEqual(info.headers,['Estrutura','Regra','Aplicação']);
        assert.deepEqual(info.rows,[['Pilha','LIFO','Desfazer'],['Fila','FIFO','Atendimento'],['Conjunto','Sem duplicatas','IDs únicos'],['Mapa','Chave → valor','Cadastro']]);
        if(width<=430){assert.ok(info.height<=260&&Math.max(...info.rowHeights)<=64,JSON.stringify(info));}
      }
      if(width===320||poco||width===1280)await table.screenshot({path:'artifacts/codigo-publicado/tabela-'+width+'-'+(await table.getAttribute('aria-label')).replace(/[^a-zA-Z0-9]+/g,'-')+'.png',scale:'css'});
    }
    const demos=page.locator('[data-ce-debugger]');

 // A navegação da aula não pode encobrir a área didática. Medir colisões reais
 // no viewport, em vez de esconder barras só para produzir screenshots.
 async function verificarBarras(alvo) {
   await alvo.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
   await page.waitForFunction(()=>{
     const areas=[...document.querySelectorAll('[data-ce-debugger]')].map(el=>el.getBoundingClientRect());
     return [...document.querySelectorAll('.ce-lesson-page :is(.nl-header,.ce-standard-header,.topbar,.masthead,.ce-reader-bottom)')].every(barra=>{
       const r=barra.getBoundingClientRect(), s=getComputedStyle(barra);
       const fixa=['fixed','sticky'].includes(s.position);
       if(!fixa||!r.width||!r.height)return true;
       const colide=areas.some(a=>a.width>0&&a.height>0&&r.left<a.right&&r.right>a.left&&r.top<a.bottom&&r.bottom>a.top);
       return barra.classList.contains('ce-demo-navigation-obscuring')===colide &&
         (colide ? barra.matches(':focus-within')||s.visibility==='hidden' : s.visibility==='visible');
     });
   },{},{timeout:3000});
   return await page.locator('.ce-demo-navigation-obscuring').count();
 }
 let colisoesObservadas=0;
 let linhasCentro=0;

    for(let indice=0;indice<await demos.count();indice++){
      const demo=demos.nth(indice);
      const nome='artifacts/codigo-publicado/depurador-'+width+'-'+String(indice+1).padStart(2,'0');
      if(width<=600){
        const geometria=await demo.locator(':scope > pre > code').evaluate(el=>({viewport:document.documentElement.clientWidth,code:el.clientWidth,painel:el.parentElement.getBoundingClientRect().width,overflow:el.scrollWidth-el.clientWidth}));
        assert.ok(geometria.painel>=geometria.viewport*.92,JSON.stringify(geometria));
        assert.ok(geometria.code>=geometria.viewport*.85,JSON.stringify(geometria));
        assert.ok(geometria.overflow<=3,JSON.stringify(geometria));
        const dimensoes=await demo.locator(':scope > pre').evaluate(painel=>({
          scrollVertical:painel.scrollHeight-painel.clientHeight,
          scrollHorizontal:painel.scrollWidth-painel.clientWidth,
          maxHeight:getComputedStyle(painel).maxHeight,
          fontSize:parseFloat(getComputedStyle(painel.querySelector('code')).fontSize)
        }));
        assert.ok(dimensoes.scrollVertical<=2&&dimensoes.scrollHorizontal<=2&&dimensoes.maxHeight==='none'&&dimensoes.fontSize>=12,JSON.stringify(dimensoes));
        assert.ok(await demo.locator('.ce-debug-code-line').evaluateAll(linhas=>linhas.length>1&&linhas.every(linha=>getComputedStyle(linha).display!=='none')));
        const centros=await demo.locator('.ce-debug-code-line').evaluateAll(linhas=>linhas.filter(l=>l.textContent.trim()==='meio = (esquerda + direita) // 2').map(l=>({
          texto:l.textContent,altura:l.getBoundingClientRect().height,linha:parseFloat(getComputedStyle(l).lineHeight)
        })));
        for(const centro of centros){
          assert.equal(centro.texto,'        meio = (esquerda + direita) // 2','Indentação original preservada');
          assert.ok(centro.altura<=centro.linha+2,'Cálculo central quebrado em '+width+'px: '+JSON.stringify(centro));
          linhasCentro++;
        }
      }
      await demo.locator('[data-demo-action="restart"]').click();
      for(const alvo of [demo.locator(':scope > pre'),demo.locator('.ce-demo-controls'),demo.locator('.ce-demo-steps > li:not([hidden])')]){
        colisoesObservadas+=await verificarBarras(alvo);
      }

      assert.equal(await demo.locator('[data-demo-action="pause"]').textContent(),'Reproduzir');
      assert.ok(await demo.locator('[data-demo-tip]').count()>0,'Dicas específicas ausentes');
      if(poco||width===1280){
        await demo.screenshot({path:nome+'-inicio.png',scale:'css'});
        const quantidade=await demo.locator('.ce-demo-steps > li').count();
        for(let passo=0;passo<Math.floor(quantidade/2);passo++)await demo.locator('[data-demo-action="next"]').evaluate(botao=>botao.click());
        await demo.screenshot({path:nome+'-intermediario.png',scale:'css'});
        if(poco){
          const titulo=demo.locator(':scope > h4');
          await titulo.evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
          await verificarBarras(titulo);
          const tituloEstado=await titulo.evaluate(el=>{const r=el.getBoundingClientRect();const x=Math.min(window.innerWidth-1,Math.max(0,r.left+8));const y=Math.min(window.innerHeight-1,Math.max(0,r.top+8));return {top:r.top,bottom:r.bottom,viewportHeight:window.innerHeight,visible:r.bottom>0&&r.top<window.innerHeight,hit:document.elementFromPoint(x,y)?.closest('h4')===el};});
          assert.ok(tituloEstado.visible&&tituloEstado.top>=0&&tituloEstado.bottom<=tituloEstado.viewportHeight&&tituloEstado.hit,`Título fora do viewport ou encoberto: ${nome}`);
          await page.screenshot({path:nome+'-viewport-cabecalho.png',scale:'css'});
          await demo.locator(':scope > pre').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
          await page.screenshot({path:nome+'-viewport-codigo.png',scale:'css'});
        }
      }
      await demo.locator('[data-demo-action="finish"]').click();
      await demo.screenshot({path:nome+'.png',scale:'css'});
    }
    if(width<=600)assert.equal(linhasCentro,1,'A busca binária deve ter um único código-fonte compartilhado');
    assert.ok(colisoesObservadas>0,'Nenhuma colisão exercitada em '+width+'px');
    console.log('Colisões de navegação verificadas: '+width+'px; '+colisoesObservadas);
    console.log('URL pública verificada: '+width+'px; '+JSON.stringify({...result,text:undefined}));
    last=null;break;
   }catch(e){last=e;console.log('Tentativa '+(attempt+1)+': '+e.message);if(attempt<23)await new Promise(r=>setTimeout(r,10000));}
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

for(const path of ['assets/demonstracoes.js','assets/demonstracoes.css','assets/new-lesson.css','assets/lesson-unified.js','assets/lesson-unified.css']){
 const expectedAsset=readFileSync(path,'utf8');
 const version=path==='assets/new-lesson.css'?newLessonAssetVersion():path.includes('lesson-unified')?lessonAssetVersion(path.endsWith('.js')?'js':'css'):demoAssetVersion(path.endsWith('.js')?'js':'css');
 let error;
 for(let attempt=0;attempt<12;attempt++){
  try{
   const response=await fetch(base+path+'?v='+version,{cache:'no-store',signal:AbortSignal.timeout(20000)});
   assert(response.ok,'HTTP '+response.status+' em '+path);
   assert.equal(await response.text(),expectedAsset,'Asset publicado diverge: '+path);
   console.log('Asset publicado idêntico: '+path);
   error=null;break;
  }catch(e){error=e;console.log('Asset '+path+' tentativa '+(attempt+1)+': '+String(e.message).slice(0,180));if(attempt<11)await new Promise(r=>setTimeout(r,10000));}
 }
 if(error)throw error;
}

// Teste de regressão visual/funcional mínima em viewport móvel.
// Não acessa dados pessoais: navega apenas em arquivos HTML do checkout.
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { existsSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { blobSha, inventory, observeRequests, evidenceFor, dependencyVersion } from './auditoria-mobile-dependencias.mjs';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const revision=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const root=process.cwd(), publicManifest=inventory(root);
const axePath=process.env.CE_AUDIT_AXE==='1'?createRequire(import.meta.url).resolve('axe-core/axe.min.js'):null;

const chrome = process.env.CHROME_BIN || ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
if (!chrome || !existsSync(chrome)) throw new Error('Chromium/Chrome não encontrado no runner');
const browser = await chromium.launch({
  executablePath: chrome, headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--allow-file-access-from-files'],
});
// Enumeração automática: não deixar páginas recém-publicadas fora da auditoria.
function htmlFiles(dir,recursive=false){
 return readdirSync(dir,{withFileTypes:true}).flatMap(v=>{
  const path=dir==='.'?v.name:dir+'/'+v.name;
  return v.isFile()&&v.name.endsWith('.html')?[path]:recursive&&v.isDirectory()?htmlFiles(path,true):[];
 });
}
const htmls=[...htmlFiles('.'),...htmlFiles('aulas',true)];
const micros = JSON.parse(readFileSync('dados/microaulas-ima.json','utf8')).units || [];
const pages = [...new Set([
 ...htmls,
 'aulas/microaula-ima.html?u=__invalida__',
 'aulas/questoes-micro-ima.html?u=__invalida__',
 ...micros.flatMap(unit=>[
  'aulas/microaula-ima.html?u='+encodeURIComponent(unit.id),
  'aulas/questoes-micro-ima.html?u='+encodeURIComponent(unit.id)
 ])
])].sort();
const allWidths=[320,360,390,430,768,1280];
const widths=process.env.CE_AUDIT_WIDTHS?process.env.CE_AUDIT_WIDTHS.split(',').map(Number):allWidths;
if(!widths.length||new Set(widths).size!==widths.length||widths.some(w=>!allWidths.includes(w)))throw Error('Larguras de auditoria inválidas');
const capture=process.env.CE_MOBILE_CAPTURE!=='0';
const errors=[];
const results=[];
mkdirSync('artifacts/mobile',{recursive:true});
async function inspectOverflow(page){
 return page.evaluate(()=>{
  const max=window.innerWidth;
  const interesting='pre,table,svg,main,article,figure,section,nav,.diagram,.table-scroll,.table-wrap,.tablewrap,.nl-table-wrap,.ce-visual-example,.formula,.code,.flowline,.primary-nav,.catalog-filters';
  const failures=[];
  for(const el of document.querySelectorAll('body *')){
   if(!(el instanceof HTMLElement || el instanceof SVGElement))continue;
   const st=getComputedStyle(el);
   if(st.display==='none'||st.visibility==='hidden'||st.position==='fixed'&&st.opacity==='0')continue;
   const rect=el.getBoundingClientRect();
   if(rect.width<4 || rect.height<4)continue;
   const delta=el.scrollWidth-el.clientWidth;
   const scrollable=/auto|scroll|hidden|clip/.test(st.overflowX);
   if(delta<=3 || (!scrollable && !el.matches(interesting)))continue;
   const clip=el.getAttribute('class')||'';
   if(el.closest('[hidden]'))continue;
   // Contêineres sem conteúdo didático e cortes decorativos não são bloqueadores.
   if(!el.matches(interesting) && !el.querySelector('table,svg,pre,code,p,li,button,a,input'))continue;
   const ident=el.id?'#'+el.id:(clip?'.'+String(clip).trim().split(/\s+/).slice(0,2).join('.'):'');
   failures.push({element:el.tagName.toLowerCase()+ident,scrollWidth:el.scrollWidth,
    clientWidth:el.clientWidth,overflowX:st.overflowX,
    excerpt:(el.innerText||el.getAttribute('aria-label')||'').trim().slice(0,110)});
  }
  const outside=[];
  for(const el of document.querySelectorAll('main :is(p,li,legend,label,td,th,button,pre,code,table,figure,svg,img),article :is(p,li,legend,label,td,th,button,pre,code,table,figure,svg,img)')){
   if(el.closest('[hidden]')||el.closest('svg')&&el.tagName.toLowerCase()!=='svg')continue;
   const st=getComputedStyle(el),rect=el.getBoundingClientRect();
   if(st.display==='none'||st.visibility==='hidden'||rect.width<4||rect.height<4)continue;
   if(rect.left<-3||rect.right>max+3)outside.push({element:el.tagName.toLowerCase(),id:el.id,left:Math.round(rect.left),right:Math.round(rect.right),excerpt:(el.textContent||el.getAttribute('aria-label')||'').trim().slice(0,110)});
  }
  // Texto SVG pode extrapolar o viewBox mesmo que a caixa externa caiba na tela.
  for(const el of document.querySelectorAll('svg text')){
   if(el.closest('[hidden]')||getComputedStyle(el).visibility==='hidden')continue;
   const r=el.getBoundingClientRect(),s=el.ownerSVGElement?.getBoundingClientRect();
   if(!s||!r.width||!r.height||!s.width||!s.height)continue;
   if(r.left<s.left-1.5||r.right>s.right+1.5||r.top<s.top-1.5||r.bottom>s.bottom+1.5)outside.push({element:'svg text',svg:el.ownerSVGElement.id||el.ownerSVGElement.getAttribute('aria-label'),excerpt:el.textContent.trim().slice(0,110),reason:'rótulo fora do SVG',margin:[r.left-s.left,s.right-r.right,r.top-s.top,s.bottom-r.bottom]});
  }
  return {viewport:max,htmlWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,internals:failures,outside};
 });
}
// Captura por coordenadas de documento, sem redimensionar a viewport. O screenshot
// de locator pode redimensionar temporariamente a viewport móvel para elementos altos,
// disparando resize dos gráficos de RLM e impedindo a estabilidade da rolagem.
// Preservar a geometria real e falhar explicitamente se não for possível capturar.
// No desktop, o screenshot nativo do elemento evita o bloqueio observado no
// CDP de RLM a 1280 px. Verificar a viewport e as dimensões sem omitir alvos.
async function desktopRect(el,scroll=false){
 return bounded(el.evaluate(async (n,shouldScroll)=>{
  if(shouldScroll)n.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
  await document.fonts.ready;
  let prior=null,stable=0;
  for(let i=0;i<40;i++){
   await new Promise(requestAnimationFrame);
   const b=n.getBoundingClientRect();
   const next={x:b.left+scrollX,y:b.top+scrollY,width:b.width,height:b.height,viewport:innerWidth};
   stable=prior&&Object.keys(next).every(k=>Math.abs(next[k]-prior[k])<.5)?stable+1:0;
   if(stable>=3)return next;
   prior=next;
  }
  throw Error('Componente desktop não estabilizou');
 },scroll),'estabilização desktop');
}
async function captureDesktop(page,session,el,path){
 const failures=[];
 // O próprio screenshot pode provocar resize/relayout. Repetir após
 // estabilização e usar CDP como alternativa, sem aceitar PNG cortado.
 for(let attempt=0;attempt<2;attempt++){
  try{
   const before=await desktopRect(el,true);
   const png=await el.screenshot({animations:'disabled',timeout:12000});
   const after=await desktopRect(el);
   if(before.viewport!==1280||after.viewport!==1280||Object.keys(before).some(k=>Math.abs(after[k]-before[k])>1))throw Error('Geometria alterada durante a captura desktop: '+JSON.stringify({before,after}));
   if(png.length<24)throw Error('PNG desktop inválido');
   const width=png.readUInt32BE(16),height=png.readUInt32BE(20);
   if(Math.abs(width-before.width)>2||Math.abs(height-before.height)>2)throw Error('PNG desktop não corresponde às dimensões do elemento');
   writeFileSync(path,png);
   return {file:path.replace(/^artifacts\//,''),width,height};
  }catch(e){failures.push(String(e));}
 }
 try{return await captureComponent(page,session,el,path);}
 catch(e){throw Error('Métodos de captura desktop falharam: '+[...failures,String(e)].join(' | '));}
}
function bounded(promise,label,ms=12000){
 let timer;
 return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(label+' excedeu '+ms+'ms')),ms);})]).finally(()=>clearTimeout(timer));
}
// A captura inicial é a interface real, com barras fixas. Para fotos isoladas
// de componentes, impedir que navegação externa esconda partes do alvo.
// Nunca alterar estilos do componente ou de seus ancestrais/descendentes.
async function captureIsolated(page,el,callback){
 await bounded(el.evaluate(n=>{
  if(window.__ceCaptureExternalOverlays)throw Error('Overlays de captura anterior não restaurados');
  const overlays=[...document.body.querySelectorAll('*')].filter(v=>!n.contains(v)&&!v.contains(n)&&['fixed','sticky'].includes(getComputedStyle(v).position));
  window.__ceCaptureExternalOverlays=overlays.map(node=>({node,value:node.style.getPropertyValue('visibility'),priority:node.style.getPropertyPriority('visibility')}));
  for(const v of overlays)v.style.setProperty('visibility','hidden','important');
 }),'isolar somente navegação externa');
 try{return {...await callback(),overlaysIsolated:true};}
 finally{
  await bounded(page.evaluate(()=>{
   for(const {node,value,priority} of window.__ceCaptureExternalOverlays||[]){if(value)node.style.setProperty('visibility',value,priority);else node.style.removeProperty('visibility');}
   delete window.__ceCaptureExternalOverlays;
  }),'restaurar navegação externa');
 }
}
async function captureComponent(page,session,el,path){
 const rect=await bounded(el.evaluate(async n=>{
  n.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
  let prior=null;
  for(let i=0;i<20;i++){
   await new Promise(requestAnimationFrame);
   const b=n.getBoundingClientRect();
   const next={x:b.left+scrollX,y:b.top+scrollY,width:b.width,height:b.height,viewport:innerWidth};
   if(prior&&Object.keys(next).every(k=>Math.abs(next[k]-prior[k])<.5))return next;
   prior=next;
  }
  throw Error('Componente não estabilizou na viewport original');
 }),'estabilização do componente');
 const x=Math.floor(rect.x),y=Math.floor(rect.y),w=Math.ceil(rect.x+rect.width)-x,h=Math.ceil(rect.y+rect.height)-y;
 if(x<0||y<0||w<1||h<1||x+w>rect.viewport+3)throw Error('Geometria de captura inválida: '+JSON.stringify(rect));
 const shot=await bounded(session.send('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:true,clip:{x,y,width:w,height:h,scale:1}}),'captura CDP');
 const png=Buffer.from(shot.data,'base64');
 if(png.length<24||png.readUInt32BE(16)!==w||png.readUInt32BE(20)!==h)throw Error('PNG não corresponde à geometria solicitada: '+w+'×'+h);
 const after=await el.evaluate(n=>{const b=n.getBoundingClientRect();return {x:b.left+scrollX,y:b.top+scrollY,width:b.width,height:b.height,viewport:innerWidth}});
 if(Object.keys(rect).some(k=>Math.abs(rect[k]-after[k])>1))throw Error('Geometria alterada durante a captura');
 writeFileSync(path,png);
 return {file:path.replace(/^artifacts\//,''),width:w,height:h};
}
// RLM mobile: capturar somente a viewport real e compor recortes verticais,
// sem Page.captureScreenshot(captureBeyondViewport) nem resize. A captura
// inicial e a análise de overflow/axe já ocorreram com os overlays originais.
// Esconder apenas barras fixas/sticky externas ao alvo durante a foto isolada;
// nunca ocultar o conteúdo do alvo. Repor estilos mesmo em caso de falha.
async function captureViewportTiles(page,el,path){
 const {PNG}=createRequire(import.meta.url)('pngjs');
 await bounded(el.evaluate(n=>{
  if(window.__ceCaptureOverlays)throw Error('Captura anterior não restaurou overlays');
  const overlays=[...document.body.querySelectorAll('*')].filter(v=>!n.contains(v)&&!v.contains(n)&&['fixed','sticky'].includes(getComputedStyle(v).position));
  window.__ceCaptureOverlays=overlays.map(v=>({node:v,value:v.style.getPropertyValue('visibility'),priority:v.style.getPropertyPriority('visibility')}));
  for(const v of overlays)v.style.setProperty('visibility','hidden','important');
 }),'preparação de captura em faixas');
 try{
  const rect=await desktopRect(el,true);
  const x=Math.floor(rect.x),y=Math.floor(rect.y),w=Math.ceil(rect.x+rect.width)-x,h=Math.ceil(rect.y+rect.height)-y;
  if(x<0||y<0||w<1||h<1||x+w>rect.viewport)throw Error('Geometria inválida para faixas: '+JSON.stringify(rect));
  const out=new PNG({width:w,height:h});let offset=0,tiles=0;
  while(offset<h){
   const scroll=await bounded(page.evaluate(async target=>{
    scrollTo({top:target,left:0,behavior:'instant'});
    for(let i=0;i<3;i++)await new Promise(requestAnimationFrame);
    return {x:scrollX,y:scrollY,width:innerWidth,height:innerHeight};
   },y+offset),'rolagem da faixa');
   if(scroll.x!==0||Math.abs(scroll.y-Math.round(scroll.y))>.01||scroll.width!==rect.viewport)throw Error('Viewport alterada durante a faixa');
   const a=await desktopRect(el);
   if(Object.keys(rect).some(k=>Math.abs(rect[k]-a[k])>1))throw Error('Componente mudou antes da faixa');
   const shot=PNG.sync.read(await page.screenshot({animations:'disabled',timeout:12000,scale:'css'}));
   const b=await desktopRect(el);
   if(Object.keys(rect).some(k=>Math.abs(rect[k]-b[k])>1))throw Error('Componente mudou depois da faixa');
   const screenY=y+offset-Math.round(scroll.y);
   const rows=Math.min(h-offset,shot.height-screenY);
   if(shot.width!==scroll.width||shot.height!==scroll.height||screenY<0||rows<1||x+w>shot.width)throw Error('Faixa não cobre o alvo: '+JSON.stringify({screenY,rows,shotWidth:shot.width,shotHeight:shot.height,scroll,rect}));
   PNG.bitblt(shot,out,x,screenY,w,rows,0,offset);
   offset+=rows;tiles++;
  }
  if(offset!==h||tiles<1)throw Error('Faixas incompletas');
  const png=PNG.sync.write(out);
  if(png.readUInt32BE(16)!==w||png.readUInt32BE(20)!==h)throw Error('PNG recomposto inválido');
  writeFileSync(path,png);
  return {file:path.replace(/^artifacts\//,''),width:w,height:h,method:'viewport-tiles',tiles};
 }finally{
  await bounded(page.evaluate(()=>{
   for(const {node,value,priority} of window.__ceCaptureOverlays||[]){if(value)node.style.setProperty('visibility',value,priority);else node.style.removeProperty('visibility');}
   delete window.__ceCaptureOverlays;
  }),'restauração dos overlays');
 }
}
let assertions = 0;
function check(ok, message) { assertions++; if (!ok) errors.push(message); }
try {
  for (const width of widths) {
    // SVGs externos não expõem os nós de texto quando carregados como <img>.
    // Renderizar localmente todos os arquivos do diretório didático, sem rede.
    const svgPage=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1});
    try{
      const folder='assets/diagramas';
      for(const path of readdirSync(folder).filter(n=>n.endsWith('.svg')).sort()){
        const raw=readFileSync(folder+'/'+path,'utf8').replace(/^\s*<\?xml[^?]*\?>/,'');
        const available=Math.min(650,Math.max(200,width-120));
        await svgPage.setContent('<!doctype html><html><head><style>html,body{margin:0;background:#102536}svg{display:block;width:'+available+'px;height:auto}</style></head><body>'+raw+'</body></html>');
        const labels=await svgPage.evaluate(()=>{
          const svg=document.querySelector('svg'),outer=svg.getBoundingClientRect();
          return [...svg.querySelectorAll('text')].map(n=>{const r=n.getBoundingClientRect(),b=n.getBBox();return {text:n.textContent,x:b.x,right:b.x+b.width,inside:r.left>=outer.left-1.5&&r.right<=outer.right+1.5&&r.top>=outer.top-1.5&&r.bottom<=outer.bottom+1.5}});
        });
        check(labels.every(n=>n.inside),path+' rótulo fora do SVG em '+width+'px: '+JSON.stringify(labels.filter(n=>!n.inside)));
        if(path==='casan-revisao-bpmn.svg'){
          const valid=labels.find(n=>n.text==='válido'),invalid=labels.find(n=>n.text==='inválido');
          check(!!valid&&!!invalid&&valid.x>79&&invalid.right<240,path+' rótulos sobrepostos aos fluxos de sequência');
        }
      }
    }finally{await svgPage.close();}
    const page = await browser.newPage({
      viewport: { width, height: width>=1280?900:780 }, isMobile: width<1280, hasTouch: width<1280,
      deviceScaleFactor: 1,
    });
    for (const file of pages) {
      const [filename,query] = file.split('?');
      const uri = pathToFileURL(resolve(filename));
      if(query)uri.search='?'+query;
      const trace=observeRequests(page,root,filename,publicManifest,width);
      await page.goto(uri.href, {waitUntil: 'domcontentloaded'});
      await page.waitForTimeout(query?550:220);
      await page.evaluate(()=>document.fonts.ready.then(()=>true));
      if(filename==='aulas/ima-2026-11-24.html'){
        const syntax=await page.locator('#d24-1-1 [data-ce-debugger] > pre > code').first().evaluate(el=>{
          const st=getComputedStyle(el), parent=getComputedStyle(el.parentElement);
          return {text:el.textContent,lang:el.dataset.ceSyntax,border:st.borderTopWidth,padding:st.paddingTop,outer:parent.borderTopWidth,keyword:el.querySelector('.ce-syntax-keyword')?.textContent,fn:el.querySelector('.ce-syntax-function')?.textContent,variable:el.querySelector('.ce-syntax-variable')?.textContent,number:el.querySelector('.ce-syntax-number')?.textContent,colors:[...new Set([...el.querySelectorAll('span')].map(n=>getComputedStyle(n).color))]};
        });
        const data=JSON.parse(readFileSync('dados/aulas-diarias/ima-2026-11-24.json','utf8'));
        const original=data.modules.flatMap(m=>m.sections).find(s=>s.id==='d24-1-1').blocks.find(b=>b.type==='code').code;
        check(syntax.text===original,'Destaque mudou código original em '+width+'px');
        check(syntax.lang==='python'&&syntax.border==='0px'&&syntax.padding==='0px'&&syntax.outer!=='0px','Moldura de código inválida em '+width+'px');
        check(syntax.keyword==='def'&&syntax.fn==='busca_binaria'&&syntax.variable==='vetor'&&syntax.number==='0'&&syntax.colors.length>=4,'Destaque lexical ausente em '+width+'px');
      }
      // Estado vazio e parâmetro inválido: nunca deixar carregamento infinito ou ações de estudo falsas.
      if((filename==='aulas/microaula-ima.html'||filename==='aulas/questoes-micro-ima.html')&&(!query||query==='u=__invalida__')){
        const isLesson=filename==='aulas/microaula-ima.html';
        const status=page.locator(isLesson?'#microCount':'#practiceCount');
        const stage=page.locator(isLesson?'#microRoot':'[data-ce-practice="ima-micro"]');
        const expected=!query?'Nenhuma unidade selecionada':isLesson?'Unidade indisponível':'Questões indisponíveis';
        await page.waitForFunction(({id,expected})=>document.getElementById(id)?.textContent===expected,{id:isLesson?'microCount':'practiceCount',expected},{timeout:10000});
        check((await status.textContent())===expected,file+' estado vazio incorreto');
        check(await stage.locator('a[href="../aulas.html#ima-microtrilha"]').count()===1,file+' sem retorno ao catálogo');
        check(await page.locator('form[data-ce-quiz],input[data-ce-read]').count()===0,file+' apresentou controles sem unidade');
        if(isLesson)check(!(await page.locator('#microActions').isVisible()),file+' exibiu ações de estudo sem unidade');
      }
      const estadoDicas=await page.evaluate(()=>[...document.querySelectorAll('[data-demo-tip-toggle]')].map((button,index)=>{
        const ids=(button.getAttribute('aria-controls')||'').split(/\s+/).filter(Boolean);
        const nodes=ids.map(id=>document.getElementById(id));
        const tips=nodes.filter(node=>node?.matches('[data-demo-tip]'));
        return {index,expanded:button.getAttribute('aria-expanded'),pressed:button.getAttribute('aria-pressed'),ids:ids.length,missing:nodes.filter(node=>!node).length,invalid:nodes.filter(node=>node&&!node.matches('[data-demo-tip]')).length,total:tips.length,visible:tips.filter(node=>!node.hidden).length};
      }));
      for(const tip of estadoDicas){
        check(tip.ids>0&&tip.missing===0&&tip.invalid===0&&tip.total===tip.ids,file+' dica sem associação aria-controls válida');
        check((tip.expanded==='true'||tip.expanded==='false')&&tip.expanded===tip.pressed,file+' estado ARIA da dica inconsistente');
        check(tip.expanded==='true'?tip.visible===tip.total:tip.visible===0,file+' visibilidade da dica diverge de aria-expanded');
      }
      trace.state('interactive');
      const diagramCounts={'aulas/administracao-publica-ima.html':2,'aulas/algoritmos-oo.html':3,'aulas/banco-dados.html':2,'aulas/legislacao-ambiental-ima.html':2,'aulas/seguranca.html':2,'aulas/portugues-casan-19-11.html':2,'aulas/engenharia-qualidade.html':5,'aulas/rlm.html':10};
      if(diagramCounts[file]){
        const source=page.locator('svg[data-ce-reflow="ready"]'),alt=page.locator('[data-ce-mobile-diagram]');
        check(await source.count()===diagramCounts[file]&&await alt.count()===diagramCounts[file],file+' mapeamento visual incompleto');
        const mapped=await page.evaluate(()=>[...document.querySelectorAll('svg[data-ce-reflow="ready"]')].map(s=>({source:getComputedStyle(s).display!=='none',alt:getComputedStyle(s.nextElementSibling?.matches('[data-ce-mobile-diagram]')?s.nextElementSibling:s.parentElement.querySelector('[data-ce-mobile-diagram]')).display!=='none'})));
        check(mapped.every(x=>x.source===(width>650)&&x.alt===(width<=650)),file+' variante visual incorreta em '+width);
        if(file==='aulas/rlm.html'){
          const chart=await page.locator('#interestChart').evaluate(n=>({view:n.viewBox.baseVal.width,render:n.getBoundingClientRect().width}));
          check(width<=650?chart.view<=chart.render+2:chart.view===650,file+' gráfico interativo sem ajuste da escala');
          // Não basta a caixa externa do SVG: verificar texto interno em todos os extremos do simulador.
          const cases=await page.evaluate(()=>{
            const controls=['pctBase','pctRate','pctType'].map(id=>document.getElementById(id)),original=controls.map(n=>n.value),result=[];
            const render=()=>controls[2].dispatchEvent(new Event('input',{bubbles:true}));
            try{
              for(const base of [100,1000,5000])for(const rate of [0,20,80])for(const type of ['up','down']){
                [base,rate,type].forEach((v,i)=>controls[i].value=String(v));render();
                const svg=document.getElementById('pctSvg'),v=svg.viewBox.baseVal,r=svg.getBoundingClientRect();
                const labels=[...svg.querySelectorAll('text')].map(n=>{
                  const b=n.getBBox(),q=n.getBoundingClientRect();
                  return {text:n.textContent,inside:b.x>=v.x-.25&&b.y>=v.y-.25&&b.x+b.width<=v.x+v.width+.25&&b.y+b.height<=v.y+v.height+.25&&q.left>=r.left-.5&&q.right<=r.right+.5};
                });
                const after=base*(1+(type==='up'?1:-1)*rate/100);
                const fmt=n=>new Intl.NumberFormat('pt-BR',{maximumFractionDigits:0}).format(n);
                result.push({base,rate,type,labels,correct:labels.length===2&&labels[0].text==='Antes · '+fmt(base)&&labels[1].text==='Depois · '+fmt(after)});
              }
            }finally{original.forEach((v,i)=>controls[i].value=v);render();}
            return result;
          });
          for(const c of cases)check(c.correct&&c.labels.every(n=>n.inside),'RLM: rótulos do gráfico percentual incorretos/cortados em '+width+'px '+JSON.stringify(c));
        }
      }
      if(file==='aulas/rlm.html'&&width>=1280){
        const geometry=await page.evaluate(()=>{
          const head=document.querySelector('.topbar'),sidebar=document.querySelector('#sidebar');
          const h=head.getBoundingClientRect(),a=sidebar.getBoundingClientRect();
          const controls=[...head.querySelectorAll('a,button,.pill')].filter(el=>el.getBoundingClientRect().width>0).map(el=>el.getBoundingClientRect());
          return {headerBottom:h.bottom,sidebarTop:a.top,controlsFit:controls.every(r=>r.top>=h.top-1&&r.bottom<=h.bottom+1)};
        });
        check(geometry.controlsFit&&geometry.sidebarTop>=geometry.headerBottom-1,'RLM: cabeçalho sobrepõe controles ou índice '+JSON.stringify(geometry));
      }
      if(file==='aulas/engenharia-qualidade.html'){
        const diagrams=await page.evaluate(()=>[...document.querySelectorAll('.uml-symbol-card')].map(c=>{
          const a=c.querySelector('.ce-uml-wide'),b=c.querySelector('.ce-uml-narrow');
          return {wide:!!a&&getComputedStyle(a).display!=='none',narrow:!!b&&getComputedStyle(b).display!=='none',same:!!a&&!!b&&a.getAttribute('aria-label')===b.getAttribute('aria-label')};
        }));
        check(diagrams.length===10&&diagrams.every(x=>x.same&&x.wide===(width>650)&&x.narrow===(width<=650)),file+' variantes dos 10 símbolos UML incorretas');
      }
      // Fixture sintética: cabeçalhos compostos e rowspan conservam a relação célula/coluna.
      if(filename==='aulas/ima-2026-11-24.html'&&width===320){
        await page.evaluate(()=>{const host=document.createElement('div');host.className='ce-audit-fixture';host.innerHTML='<table><thead><tr><th rowspan="2">Pessoa</th><th colspan="2">Dados</th></tr><tr><th>Nome</th><th>Idade</th></tr></thead><tbody><tr><td rowspan="2">A</td><td>Ana</td><td>20</td></tr><tr><td>Bia</td><td>30</td></tr></tbody></table>';document.querySelector('main').append(host)});
        const cards=page.locator('.ce-audit-fixture .ce-mobile-table-cards');
        await cards.waitFor({state:'visible'});
        check(await cards.getAttribute('role')==='group','Tabela mobile sem semântica de grupo');
        const texts=await cards.locator('section').allTextContents();
        check(texts.length===2&&texts[0].includes('PessoaA')&&texts[1].includes('PessoaA')&&texts[0].includes('Dados / NomeAna')&&texts[1].includes('Dados / Idade30'),'Tabela com rowspan/colspan perdeu associação entre dados e cabeçalhos');
        await page.locator('.ce-audit-fixture').evaluate(n=>n.remove());
      }
      // Exercitar o índice recolhível em todas as páginas que o utilizam.
      const index=page.locator('.ce-mobile-index-toggle');
      if(await index.count()){
        const nav=page.locator('.nl-sidebar .nl-sticky nav');
        if(width<=768){
          check(await index.isVisible()&&await index.getAttribute('aria-expanded')==='false'&&!(await nav.isVisible()),file+' índice mobile não recolheu em '+width);
          await index.click();
          check(await index.getAttribute('aria-expanded')==='true'&&await nav.isVisible(),file+' índice mobile não abriu em '+width);
          const expanded=await inspectOverflow(page);
          for(const bad of [...expanded.internals,...expanded.outside])errors.push(file+' '+width+'px: índice aberto '+JSON.stringify(bad));
          await index.click();
          check(await index.getAttribute('aria-expanded')==='false'&&!(await nav.isVisible()),file+' índice mobile não fechou em '+width);
          await page.evaluate(()=>scrollTo(0,0));
        }else{
          check(!(await index.isVisible())&&await nav.isVisible(),file+' índice desktop indisponível');
        }
      }
      const dims = await inspectOverflow(page);
      let accessibility=null;
      if(axePath&&(width===320||width===1280)){
        await page.addScriptTag({path:axePath});
        accessibility=await page.evaluate(async()=>{
          const report=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
          return {violations:report.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:report.incomplete.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length,details:v.nodes.map(n=>({target:n.target,summary:n.failureSummary,checks:[...n.any,...n.all,...n.none].map(c=>({id:c.id,message:c.message,data:c.data}))}))}))};
        });
      }
      if(accessibility){
        for(const v of accessibility.violations)errors.push(file+' '+width+'px: acessibilidade '+v.id+' ('+v.nodes.length+' ocorrências) '+JSON.stringify(v.nodes.slice(0,3)));
        console.log('AXE '+width+'px '+file+' · violações='+accessibility.violations.length+' · análise manual='+accessibility.incomplete.length);
      }
      const evidence={file,width,htmlSha:blobSha(filename),dependencies:null,...dims,accessibility,captures:[],captureExpected:0};results.push(evidence);

      // Capturas de página nas seis larguras; componentes em 320/390/1280.
      // Não equivalem à inspeção manual. A navegação e axe são testados antes destas mudanças temporárias.
      trace.state('capture');
      const slug=file.replace(/[^a-z0-9-]+/gi,'_');
      if(capture){
        const file='mobile/'+width+'-'+slug+'.png';
        evidence.captureExpected++;
        const png=await page.screenshot({path:'artifacts/'+file,animations:'disabled'});
        evidence.captures.push({file,width:png.readUInt32BE(16),height:png.readUInt32BE(20)});
      }
      if(capture&&(width===320 || width===390 || width===1280)){
        const visual=page.locator('.ce-visual-example,.ce-visual,.ce-vd-mobile,.ce-mobile-table-cards,.diagram,.table-scroll,.tablewrap,.table-wrap,.nl-table-wrap,pre,.formula,.ce-formula-card,.ce-fraction-formula,.teaching-figure,.uml-symbol-card,main svg[role="img"],main img,main table');
        const handles=await visual.elementHandles();
        const session=await page.context().newCDPSession(page);
        const captureStyle=await page.addStyleTag({content:'html{scroll-behavior:auto!important}*,*::before,*::after{animation-duration:0s!important;transition-duration:0s!important}'});
        try{
          for(let i=0;i<handles.length;i++){
            const el=handles[i];
            if(!(await el.isVisible()))continue;
            evidence.captureExpected++;
            try{
              const output='artifacts/mobile/'+width+'-'+slug+'-conteudo-'+(i+1)+'.png';
              evidence.captures.push(width!==1280&&filename==='aulas/rlm.html'
                ?{...await captureViewportTiles(page,el,output),overlaysIsolated:true}
                :await captureIsolated(page,el,()=>width===1280?captureDesktop(page,session,el,output):captureComponent(page,session,el,output)));
            }catch(e){
              errors.push(file+' '+width+'px: falha ao capturar elemento '+(i+1)+': '+String(e));
            }
          }
        }finally{
          await captureStyle.evaluate(n=>n.remove());
          await session.detach();
          await Promise.all(handles.map(el=>el.dispose()));
        }
      }

      for(const bad of dims.internals)errors.push(file+' '+width+'px: overflow interno '+JSON.stringify(bad));
      for(const bad of dims.outside)errors.push(file+' '+width+'px: conteúdo fora da viewport '+JSON.stringify(bad));
      if(capture)check(evidence.captures.length===evidence.captureExpected,file+' '+width+'px: evidência visual incompleta');
      check(dims.viewport === width, file + ' viewport inesperado: ' + JSON.stringify(dims));
      check(dims.htmlWidth <= width + 2, file + ' possui rolagem horizontal geral em ' + width + 'px: ' + JSON.stringify(dims));
      check(dims.bodyWidth <= width + 2, file + ' body ultrapassa ' + width + 'px: ' + JSON.stringify(dims));
      trace.state('navigation');
      if (width<=430 && file === 'aulas/rlm.html') {
        check(await page.locator('[data-lesson-step]').count() === 71, 'RLM perdeu 71 subseções');
        const menu = page.locator('#mobileMenu');
        check(await menu.isVisible(), 'RLM menu não visível em '+width);
        await menu.click();
        check(await menu.getAttribute('aria-expanded') === 'true', 'RLM índice não abriu');
        await page.evaluate(() => document.dispatchEvent(new MouseEvent('click', {bubbles:true})));
        check(await menu.getAttribute('aria-expanded') === 'false', 'RLM índice não fechou ao tocar fora');
      } else if (width<=430 && file === 'aulas/engenharia-qualidade.html') {
        check(await page.locator('.step-marker').count() === 37, 'Engenharia perdeu 37 subseções');
        const select = page.locator('#mobileStepSelect');
        check(await select.isVisible(), 'Índice móvel por etapa não visível');
        check(await select.locator('option').count() === 38, 'Índice móvel por etapa incompleto');
        await select.selectOption('#etapa-1-1');
        check((await page.evaluate(()=>location.hash)) === '#etapa-1-1', 'Índice móvel não navegou');
      } else if (width<=430 && file === 'aulas/portugues-casan-19-11.html') {
        check(await page.locator('.subsection').count() === 21, 'Português perdeu 21 subseções');
        const menu = page.locator('#menu-toggle');
        check(await menu.isVisible(), 'Português índice não visível');
        await menu.click();
        check(await menu.getAttribute('aria-expanded') === 'true', 'Português índice não abriu');
        await page.evaluate(() => document.dispatchEvent(new MouseEvent('click', {bubbles:true})));
        check(await menu.getAttribute('aria-expanded') === 'false', 'Português índice não fechou ao tocar fora');
      } else if (width<=430 && ['aulas/banco-dados.html','aulas/seguranca.html','aulas/algoritmos-oo.html','aulas/administracao-publica-ima.html','aulas/legislacao-ambiental-ima.html'].includes(file)) {
        const expected = 9;
        check(await page.locator('article.nl-section').count() === expected, file+' perdeu subseções');
        check(await page.locator('input[data-ce-read]').count() === expected, file+' perdeu controles Lido');
        check(await page.locator('article.nl-section .nl-end-read input[data-ce-read]').count() === expected, file+' Lido saiu do final');
        check(await page.locator('[data-ce-module-count]').count() === expected/3, file+' contadores por módulo ausentes');
        check(await page.locator('form[data-ce-quiz]').count() === 0,file+' a teoria deve ficar sem quizzes');
        const first=page.locator('input[data-ce-read]').first();
        await first.check();
        check(await first.isChecked(), file+' Lido não marcou');
        await first.uncheck();
        check(!(await first.isChecked()), file+' Lido não desmarcou');
      } else if (width<=430 && (file === 'index.html' || file === 'aulas.html')) {
        const first = page.locator('.primary-nav a').first();
        const height = await first.evaluate(el => el.getBoundingClientRect().height);
        check(height >= 43, 'Navegação principal com alvo de toque insuficiente');
      }
      if(/^aulas\/questoes-complementar-/.test(filename)){
        const title=await page.locator('.nl-hero h1').evaluate(el=>{
          const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
          let node;while(node=walker.nextNode()){
            const start=node.textContent.indexOf('complementares');
            if(start<0)continue;
            const rows=[];for(let i=0;i<'complementares'.length;i++){
              const range=document.createRange();range.setStart(node,start+i);range.setEnd(node,start+i+1);
              rows.push(Math.round(range.getBoundingClientRect().top));
            }
            return {whole:new Set(rows).size===1,overflow:el.scrollWidth>el.clientWidth+1};
          }return {whole:false,overflow:true};
        });
        check(title.whole&&!title.overflow,file+' palavra complementares quebrada em '+width+'px');
      }
      evidence.dependencies=evidenceFor(root,filename,publicManifest,trace.stop());
      check(evidence.dependencies.missing.length===0,file+' dependências locais ausentes do manifesto: '+evidence.dependencies.missing.join(', '));
      console.log((dims.internals.length||dims.outside.length?'FALHA ':'AUDITADO ')+width+'px '+file+' · internos='+dims.internals.length+' · fora='+dims.outside.length);
    }
    await page.close();
  }
  writeFileSync('artifacts/auditoria-mobile.json',JSON.stringify({generatedAt:new Date().toISOString(),revision,widths,pages:pages.length,assertions,errors,dependencyVersion,publicManifest,accessibilityMode:'violações automatizadas bloqueiam; revisão manual obrigatória',results},null,2));
  if(errors.length)throw new Error(errors.length+' problemas de responsividade/funcionais; veja artifacts/auditoria-mobile.json. Primeiros: '+errors.slice(0,10).join(' | '));
  console.log('SUCESSO: '+assertions+' verificações e '+results.length+' análises internas em '+pages.length+' páginas/variantes.');
} finally { await browser.close(); }

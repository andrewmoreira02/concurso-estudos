/* Estrutura comum de aulas: apenas leitura na área principal.
 * Configurações e backup permanecem acessíveis ao fim da aula; IDs e eventos preservados.
 */
(() => {
'use strict';
const $=selector=>document.querySelector(selector);
function isLesson(){return document.body.classList.contains('ce-lesson-page');}
function createTools(main){
 const d=document.createElement('details');d.className='ce-lesson-tools';d.id='ferramentas-da-aula';
 const summary=document.createElement('summary');summary.textContent='Configurações e backup da aula';
 const box=document.createElement('div');box.className='ce-lesson-tools-content';
 d.append(summary,box);
 const footer=main.querySelector(':scope > footer');
 if(footer)main.insertBefore(d,footer);else main.append(d);
 return box;
}
function removeOnlyMeta(root,selectors,words){
 for(const selector of selectors){
   for(const node of root.querySelectorAll(selector)){
     if(words.some(word=>node.textContent?.toLocaleLowerCase('pt-BR').includes(word)))node.remove();
   }
 }
}
function compactRlm(main,tools){
 // Retira explicações administrativas que podem estar defasadas após a sincronização.
 removeOnlyMeta(main,[':scope > .notice',':scope > .foundation-note','.chapter > .foundation-note'],['como usar a aula','estado real do estudo','lido começa vazia','marcaçao de leitura desta pagina começa vazia','marcação de leitura desta página começa vazia']);
 const opts=$('#markOnNext')?.closest('fieldset.reading-options');
 if(opts)tools.append(opts);
 for(const id of ['copyProgress','exportProgress','importProgress','importProgressFile','printBtn']){
   const el=document.getElementById(id);if(el)tools.append(el);
 }
 const existing=document.getElementById('backup');
 if(existing)tools.append(existing);
 const indicator=$('#sidebar .progressbox .save-help');
 if(indicator)indicator.textContent='Acompanhe a leitura pelo índice; cada subseção pode ser desmarcada.';
}
function compactEngineering(main,tools){
 removeOnlyMeta(main,[':scope > .notice',':scope > .notice.before-sections'],['como usar esta aula','prioridade atual de estudos']);
 const bar=main.querySelector(':scope > .study-tools');
 if(bar){
   const intro=bar.firstElementChild;
   if(intro?.textContent?.includes('Registro de leitura (não é avaliação)'))intro.remove();
   tools.append(bar);
 }
 const side=$('#sidebar .side-footer');
 if(side){
   const p=[...side.querySelectorAll('p')].find(p=>p.textContent?.includes('Marque “Lido”'));
   if(p)p.textContent='Subseções lidas e progresso por módulo.';
 }
}
function compactPortuguese(main,tools){
 main.querySelector('.hero .intro')?.remove();
 const settings=main.querySelector('.hero .toolbelt');
 if(settings)tools.append(settings);
 const data=main.querySelector(':scope > .data-panel');
 if(data){
   const lead=[...data.children].find(n=>n.tagName==='P'&&n.textContent?.includes('A marcação'));
   if(lead)lead.remove();
   tools.append(data);
 }
 const sidebar=$('#sidebar');
 if(sidebar){
   const p=[...sidebar.querySelectorAll('p')].find(p=>p.textContent?.includes('Índice clicável e estado real'));
   if(p)p.remove();
 }
}
function compactNew(main,tools){
 const own=main.querySelector('.nl-tools');
 if(own){
   const parent=own.parentElement;
   tools.append(own);
   const status=document.getElementById('nl-status');
   if(status)tools.append(status);
   if(parent?.classList.contains('nl-chapter')&&!parent.querySelector('.nl-section,.nl-quiz'))parent.remove();
 }
}
function portugueseHeader(){
 if($('.ce-standard-header'))return;
 const header=document.createElement('header');header.className='ce-standard-header';
 const brand=document.createElement('strong');brand.textContent='CE · CONCURSOS / PORTUGUÊS';
 const nav=document.createElement('nav');nav.setAttribute('aria-label','Navegação do site');
 for(const [label,url] of [['Painel','../index.html'],['Aulas','../aulas.html'],['Planejamento','../planejamento.html']]){
   const a=document.createElement('a');a.href=url;a.textContent=label;nav.append(a);
 }
 header.append(brand,nav);
 document.body.insertBefore(header,document.body.querySelector('.layout'));
}

/* Compatibilidade mobile: tabelas extensas viram cartões completos e os rótulos
 * de SVGs continuam legíveis. Não altera o HTML-fonte nem os IDs de leitura.
 * Os elementos originais seguem disponíveis fora do breakpoint mobile. */
/* Destaque lexical local, sem execução nem HTML injetado. Linguagem desconhecida fica neutra. */
function codeLanguage(source, hint=""){
 const aliases={py:"python",python:"python",js:"javascript",jsx:"javascript",javascript:"javascript",ts:"javascript",typescript:"javascript",java:"java",c:"c",cpp:"c",csharp:"c",cs:"c",sql:"sql",postgresql:"sql",mysql:"sql",sh:"shell",bash:"shell",shell:"shell",json:"json"};
 if(hint)return aliases[hint.toLowerCase()]||"plain";
 if(/^\s*(?:def\s+\w+\s*\(|class\s+\w+\s*[:(]|from\s+\S+\s+import\s+|import\s+\w+\s*$|(?:elif|except)\b|del\s+\w+)|\b(?:None|True|False)\b|^\s*(?:for|while|if)\s+[^;\n]+:\s*$/m.test(source) ||
    /\b(?:set|dict|list|tuple|deque|sorted|enumerate|range|len|print|isinstance)\s*\(/.test(source) ||
    /^\s*[A-Za-z_]\w*\s*=\s*(?:\[[^\n]*\]|\{[^{}\n]*\})/m.test(source))return "python";
 if(/\b(?:SELECT\b[\s\S]+\bFROM|INSERT\s+INTO|UPDATE\s+\S+\s+SET|CREATE\s+TABLE|DELETE\s+FROM|ALTER\s+TABLE|WITH\s+\w+\s+AS\s*\()/i.test(source))return "sql";
 if(/\b(?:public\s+(?:class|static|interface)|System\.out|private\s+\w+\s+\w+|import\s+java\.)/.test(source))return "java";
 if(/^\s*#include\b|\b(?:printf|scanf|malloc)\s*\(|\b(?:int|void|char)\s+\w+\s*\([^)]*\)\s*\{/m.test(source))return "c";
 if(/\b(?:const|let|var)\s+\w+|\bfunction\s+\w*\s*\(|=>|\bconsole\.log\s*\(/.test(source))return "javascript";
 if(/^\s*(?:#!.*(?:bash|sh)|(?:sudo\s+)?(?:git|docker|kubectl|chmod|curl|grep|systemctl|ip|ls|cd|npm|pip|apt|ssh)\s+)/m.test(source))return "shell";
 if(/^\s*[\[{]/.test(source)){try{JSON.parse(source);return "json"}catch{}}
 return "plain";
}
function syntaxTokens(source,lang){
 const keywords={
  python:"False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield",
  javascript:"break case catch class const continue debugger default delete do else export extends finally for function if import in instanceof let new return super switch this throw try typeof var void while with yield async await of",
  java:"abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while record sealed permits var",
  c:"_Alignas _Alignof _Atomic _Bool _Complex _Generic _Imaginary _Noreturn _Static_assert _Thread_local auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while",
  sql:"SELECT FROM WHERE JOIN INNER LEFT RIGHT FULL OUTER CROSS ON AS GROUP BY HAVING ORDER ASC DESC LIMIT OFFSET DISTINCT UNION ALL INTERSECT EXCEPT INSERT INTO VALUES UPDATE SET DELETE CREATE ALTER DROP TABLE VIEW INDEX PRIMARY KEY FOREIGN REFERENCES NOT NULL IS IN BETWEEN LIKE AND OR EXISTS CASE WHEN THEN ELSE END WITH RECURSIVE OVER PARTITION ROWS RANGE BEGIN COMMIT ROLLBACK GRANT REVOKE",
  shell:"if then elif else fi for while until do done case esac function in export local readonly return exit",json:""
 };
 if(lang==="plain"||!Object.hasOwn(keywords,lang))return [{kind:"",value:source}];
 const key=new Set(keywords[lang].split(" "));
 const constants=new Set(["True","False","None","true","false","null","NULL","TRUE","FALSE","undefined","NaN","Infinity"]);
 const pythonTypes=new Set(["list","tuple","dict","set","str","int","float","bool","bytes","bytearray","complex","object","type","deque","ValueError","TypeError","IndexError","KeyError","OverflowError","NotImplementedError","Exception","RuntimeError","StopIteration"]);
 const pythonBuiltins=new Set(["print","len","range","enumerate","sorted","sum","min","max","abs","all","any","zip","map","filter","reversed","iter","next","isinstance","issubclass","super","open","input","round","divmod","hash","id","repr","ord","chr","getattr","setattr","hasattr","delattr","callable","property","classmethod","staticmethod"]);
 const javaTypes=new Set(["String","Object","Integer","Long","Double","Float","Boolean","Character","List","Set","Map","ArrayList","HashMap","HashSet","Deque","Queue","Stack","System","Math","BigDecimal","BigInteger","LocalDate","LocalDateTime","Optional","StringBuilder","Collections","Override","ArrayDeque","Collection","Iterable","Iterator","Stream","Thread","Runnable","Exception","RuntimeException","IllegalArgumentException","boolean","byte","char","double","float","int","long","short","void"]);
 const comment=lang==="python"||lang==="shell"?"#[^\\r\\n]*":lang==="sql"?"--[^\\r\\n]*|\\/\\*[\\s\\S]*?(?:\\*\\/|$)":lang==="json"?"(?!)":"\\/\\/[^\\r\\n]*|\\/\\*[\\s\\S]*?(?:\\*\\/|$)";
 const quotes=lang==="python"?"\\x22\\x22\\x22[\\s\\S]*?(?:\\x22\\x22\\x22|$)|\\x27{3}[\\s\\S]*?(?:\\x27{3}|$)|":lang==="javascript"?"\\x60(?:\\\\[\\s\\S]|[^\\x60\\\\])*\\x60|":"";
 const strings=quotes+(lang==="sql"?"'(?:''|[^'])*'|\"(?:\"\"|[^\"])*\"":"\"(?:\\\\[\\s\\S]|[^\"\\\\\\r\\n])*\"|'(?:\\\\[\\s\\S]|[^'\\\\\\r\\n])*'");
 const baseOperators=["==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>=","<<",">>","=","+","-","*","/","%","<",">","!","&","|","^","~","?",":"];
 const extraOperators={
  python:["//=","**=","@=","//","**",":=","@"],
  javascript:["===","!==",">>>=",">>>","**=","**","&&=","||=","??=","&&","||","++","--","=>","??","?."],
  java:[">>>=",">>>","&&","||","++","--","->","::"],
  c:["&&","||","++","--","->","::"],
  sql:["<>","||","::","->>","->","!~","~*","!~*"],
  shell:["&&","||",";;",";&",";;&","++","--","**"],
  json:[]
 };
 const operatorPattern=[...new Set([...baseOperators,...(extraOperators[lang]||[])])].sort((a,b)=>b.length-a.length).map(op=>op.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,"\\$&")).join("|");
 const re=new RegExp("(?<comment>"+comment+")|(?<string>"+strings+")|(?<number>\\b(?:0[xX][0-9a-fA-F]+|0[bB][01]+|0[oO][0-7]+|\\d[\\d_]*(?:\\.[\\d_]*)?(?:[eE][+-]?[\\d_]+)?)\\b)|(?<operator>"+operatorPattern+")|(?<name>[\\p{L}_$][\\p{L}\\p{N}_$]*)","gu");
 const matches=[...source.matchAll(re)];
 const declaredTypes=new Set();
 for(let i=1;i<matches.length;i++){
   const a=matches[i-1],b=matches[i];
   if(a.groups.name!==undefined&&b.groups.name!==undefined&&/^(?:class|interface|enum|record|struct)$/.test(a[0])&&/^\s+$/.test(source.slice(a.index+a[0].length,b.index)))declaredTypes.add(b[0]);
 }
  const tokens=[];let last=0;
 for(const m of matches){
  if(m.index>last)tokens.push({kind:"",value:source.slice(last,m.index)});
  let kind=m.groups.comment!==undefined?"comment":m.groups.string!==undefined?"string":m.groups.number!==undefined?"number":m.groups.operator!==undefined?"operator":"variable";
  if(m.groups.name!==undefined){
   const name=m[0],normalized=lang==="sql"?name.toUpperCase():name;
   const before=source.slice(0,m.index),after=source.slice(m.index+name.length),call=/^\s*\(/.test(after),method=call&&/\.\s*$/.test(before);
   if(constants.has(name)||lang==="sql"&&constants.has(normalized))kind="literal";
   else if(lang==="python"&&pythonTypes.has(name)||lang==="java"&&javaTypes.has(name)||declaredTypes.has(name))kind="type";
   else if(key.has(normalized))kind="keyword";
   else if(lang==="python"&&pythonBuiltins.has(name)&&call)kind="builtin";
   else if(method||lang==="java"&&call)kind="method";
   else if(call)kind="function";
   else if(/^[A-Z][A-Z0-9_]{1,}$/.test(name))kind="constant";
  }
  tokens.push({kind,value:m[0]});last=m.index+m[0].length;
 }
 if(last<source.length)tokens.push({kind:"",value:source.slice(last)});
 return tokens;
}

function highlightLessonCode(root){
 for(const code of root.querySelectorAll("pre > code:not([data-ce-syntax])")){
   if(code.children.length||code.closest("[contenteditable],textarea"))continue;
   const pre=code.parentElement, source=code.textContent;
   const hint=code.getAttribute("data-language")||pre.getAttribute("data-language")||[...code.classList,...pre.classList].find(v=>v.startsWith("language-"))?.slice(9)||"";
   const lang=codeLanguage(source,hint);
   code.dataset.ceSyntax=lang;pre.classList.add("ce-code-block");
   if(lang==="plain")continue;
   const fragment=document.createDocumentFragment();
   for(const token of syntaxTokens(source,lang)){
     if(!token.kind){fragment.append(document.createTextNode(token.value));continue}
     const span=document.createElement("span");span.className="ce-syntax-"+token.kind;span.textContent=token.value;fragment.append(span);
   }
   code.replaceChildren(fragment);
 }
}
window.CEHighlightLessonCode=root=>highlightLessonCode(root||document);
 function responsiveLessonContent(root){
 highlightLessonCode(root);
 // Expand header/body cell spans into a column matrix before generating labeled cards.
 function grid(rows){
   const out=[];
   rows.forEach((tr,r)=>{
     const row=out[r]??(out[r]=[]);let col=0;
     for(const cell of tr.cells){
       while(row[col])col++;
       const width=Math.max(1,cell.colSpan),height=cell.rowSpan===0?rows.length-r:Math.max(1,cell.rowSpan);
       for(let y=r;y<Math.min(rows.length,r+height);y++){
         const target=out[y]??(out[y]=[]);
         for(let x=col;x<col+width;x++)target[x]=cell;
       }
       col+=width;
     }
   });
   return out;
 }
 for(const table of root.querySelectorAll('table:not([data-ce-mobile-table])')){
   // Preserve interactive tables and local anchors instead of cloning their state/IDs.
   if(table.querySelector('input,select,button,textarea,[contenteditable],[id]'))continue;
   const head=grid(Array.from(table.tHead?.rows||[]));
   const bodies=[...Array.from(table.tBodies),...(table.tFoot?[table.tFoot]:[])];
   const trs=bodies.flatMap(body=>grid(Array.from(body.rows)));
   if(!trs.length||!head.length)continue;
   const n=Math.max(0,...head.map(row=>row.length),...trs.map(row=>row.length));
   const headings=Array.from({length:n},(_,i)=>[...new Set(head.map(row=>row[i]?.textContent.trim()).filter(Boolean))].join(' / ')||'Coluna '+(i+1));
   const cards=document.createElement('div');
   cards.className='ce-mobile-table-cards';cards.setAttribute('role','group');
   const caption=table.querySelector('caption')?.textContent.trim()||table.getAttribute('aria-label')||'Tabela comparativa';
   cards.setAttribute('aria-label','Leitura vertical: '+caption);
   for(const row of trs){
     const item=document.createElement('section');item.className='ce-mobile-table-card';
     const dl=document.createElement('dl');
     for(let i=0;i<row.length;){
       const cell=row[i];if(!cell){i++;continue;}
       let end=i+1;while(row[end]===cell)end++;
       const dt=document.createElement('dt');dt.textContent=[...new Set(headings.slice(i,end))].join(' · ');
       const dd=document.createElement('dd');for(const child of cell.childNodes)dd.appendChild(child.cloneNode(true));
       dl.append(dt,dd);i=end;
     }
     if(dl.children.length){item.append(dl);cards.append(item);}
   }
   if(!cards.children.length)continue;
   table.dataset.ceMobileTable='ready';table.insertAdjacentElement('afterend',cards);
 }
 for(const svg of root.querySelectorAll('.ce-visual-example svg, .diagram svg')){
   if(svg.dataset.ceMobileLegend)continue;
   const vb=svg.viewBox?.baseVal;
   if(!vb || vb.width<440)continue;
   const labels=[...new Set([...svg.querySelectorAll('text')].map(el=>el.textContent.trim().replace(/\s+/g,' ')).filter(Boolean))];
   const description=svg.getAttribute('aria-label')||'Diagrama vetorial';
   if(!labels.length && !description)continue;
   const legend=document.createElement('div');legend.className='ce-mobile-diagram-legend';
   const title=document.createElement('strong');title.textContent='Leitura legível do diagrama';
   const note=document.createElement('p');note.textContent=description;
   legend.append(title,note);
   if(labels.length){
     const ul=document.createElement('ul');
     labels.forEach(label=>{const li=document.createElement('li');li.textContent=label;ul.append(li)});
     legend.append(ul);
   }
   svg.dataset.ceMobileLegend='ready';
   svg.insertAdjacentElement('afterend',legend);
 }
}
function initResponsiveContent(main){
 responsiveLessonContent(main);
 let queued=false;
 const observer=new MutationObserver(()=>{
   if(queued)return;
   queued=true;
   requestAnimationFrame(()=>{queued=false;responsiveLessonContent(main)});
 });
 observer.observe(main,{childList:true,subtree:true});
}

// No celular, o índice deve estar disponível sem ocupar toda a primeira tela.
function installMobileIndex(){
 const nav=document.querySelector('.nl-sidebar .nl-sticky nav');
 if(!nav||nav.previousElementSibling?.classList.contains('ce-mobile-index-toggle'))return;
 if(!nav.id)nav.id='ce-mobile-lesson-index';
 const toggle=document.createElement('button');
 toggle.type='button';toggle.className='ce-mobile-index-toggle';
 toggle.setAttribute('aria-controls',nav.id);
 nav.before(toggle);
 const mobile=matchMedia('(max-width:950px)');
 function draw(open){
  nav.hidden=!open;
  toggle.setAttribute('aria-expanded',String(open));
  toggle.textContent=open?'Recolher índice':'Abrir índice';
 }
 function resize(){draw(!mobile.matches);}
 toggle.addEventListener('click',()=>draw(nav.hidden));
 // O índice é independente das marcações de leitura e de sua navegação.
 mobile.addEventListener('change',resize);resize();
}
function init(){
 if(!isLesson())return;
 installMobileIndex();
 const main=document.querySelector('main');if(!main)return;
 initResponsiveContent(main);
 if(main.querySelector('#ferramentas-da-aula'))return;
 const tools=createTools(main);
 const kind=document.body.classList;
 if(kind.contains('ce-rlm'))compactRlm(main,tools);
 else if(kind.contains('ce-eng'))compactEngineering(main,tools);
 else if(kind.contains('ce-pt')){compactPortuguese(main,tools);portugueseHeader();}
 else compactNew(main,tools);
 if(!tools.children.length)tools.closest('details')?.remove();
 const summary=main.querySelector('#ferramentas-da-aula summary');
 // O nome acessível do summary é seu texto visível; o elemento nativo informa o estado aberto/fechado.
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Exemplos de prova agora usam assets/cobranca-na-pratica.js para manter
   padrão único, fontes verificáveis e respostas independentes nas oito aulas. */

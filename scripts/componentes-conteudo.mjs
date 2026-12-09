import {VISUAL_TYPES,renderVisual} from "./componentes-visuais.mjs";
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const fail=m=>{throw Error(m)};
 const str=(v,k)=>typeof v==="string"&&v.trim()?esc(v):fail("Campo obrigatório: "+k);
 const list=(v,k)=>Array.isArray(v)&&v.length?v:fail("Lista vazia: "+k);
 const paragraphs=v=>list(v,"parágrafos").map(x=>typeof x==="string"?`<p>${str(x,"parágrafo")}</p>`:x&&typeof x==="object"&&!Array.isArray(x)?`<p><strong>${str(x.term,"termo")}:</strong> ${str(x.text,"explicação")}</p>`:fail("Parágrafo inválido")).join("");
 const items=(v,ordered=false)=>`<${ordered?"ol":"ul"}>${list(v,"itens").map(x=>`<li>${str(x,"item")}</li>`).join("")}</${ordered?"ol":"ul"}>`;
// Visualizações declaradas por etapa; compartilham o roteiro e o CSS do depurador.
export function renderDemoVisuals(groups){
 if(groups===undefined)return "";
 if(!Array.isArray(groups)||groups.length<1||groups.length>8)fail("Grupos visuais inválidos");
 const kinds=new Set(["frames","references","dependencies","collection","interval","variables","metrics","output"]);
 return `<div class="ce-debug-visual ce-demo-declared-visual">${groups.map(group=>{
  if(!group||!kinds.has(group.kind)||!Array.isArray(group.cells)||group.cells.length>24)fail("Grupo visual inválido");
  const title=str(group.title,"título visual");
  const collections=new Set(["lista","pilha","fila","conjunto","mapa","hash","vetor","fila-circular"]);
  if(group.collection!==undefined&&(group.kind!=="collection"||!collections.has(group.collection)))fail("Coleção visual inválida");
  const collectionAttr=group.collection?` data-debug-collection="${group.collection}"`:"";
  if(group.cells.length===0&&(!group.empty||typeof group.empty!=="string"))fail("Grupo visual vazio exige mensagem");
  if(group.cells.some(cell=>!cell||cell.label!==undefined&&(typeof cell.label!=="string"||!cell.label.trim())||typeof cell.value!=="string"||!cell.value.trim()||(cell.active!==undefined&&typeof cell.active!=="boolean")))fail("Célula visual inválida");
  const cells=group.cells.map(cell=>`<span class="ce-debug-cell${cell.active?" ce-debug-selected":""}">${cell.label?`<small>${str(cell.label,"rótulo visual")}</small>`:""}<span>${str(cell.value,"valor visual")}</span></span>`).join("");
  return `<div class="ce-debug-collection" data-demo-visual-kind="${group.kind}"${collectionAttr} role="group" aria-label="${title}"><div class="ce-debug-collection-label">${title}</div><div class="${group.kind==="frames"?"ce-debug-visual":"ce-debug-cells"}">${cells||`<span>${str(group.empty,"estado vazio")}</span>`}</div></div>`;
 }).join("")}</div>`;
}

function renderDemo(b,code){
 const safe=value=>{if(typeof value!=="string"||!value.trim())throw Error("Texto de demonstração obrigatório");return esc(value)};
 if(!Array.isArray(b.steps)||b.steps.length<2||b.steps.length>30)throw Error("Demonstração exige 2–30 etapas");
 if(code&&b.steps.some(step=>!Number.isInteger(step.line)||!code.code.split("\n")[step.line-1]?.trim()))throw Error("Linha de depuração inválida");
 return `<section class="ce-demo" data-ce-demo${code?' data-ce-debugger':''} aria-label="${safe(b.title)}"><h4>${safe(b.title)}</h4><p>${safe(b.description)}</p><p class="ce-demo-progress" data-demo-progress hidden></p>${code?renderBlock(code).replace("<pre ",`<pre tabindex="0" role="region" aria-label="Código do exemplo: ${safe(b.title)}" `):""}<div class="ce-demo-controls" hidden><button type="button" data-demo-action="previous">Anterior</button><button type="button" data-demo-action="pause">Reproduzir</button><button type="button" data-demo-action="next">Próxima</button><button type="button" data-demo-action="restart">Reiniciar</button>${code?'<button type="button" data-demo-action="finish">Resultado final</button><label>Velocidade <select data-demo-speed><option value="0.75">Lenta</option><option value="1" selected>Normal</option><option value="2">Rápida</option></select></label>':''}</div>${b.steps.some(step=>step.tip!==undefined)?`<button class="ce-demo-tip-toggle" type="button" data-demo-tip-toggle aria-pressed="true" hidden>Ocultar dicas</button>`:""}<ol class="ce-demo-steps">${b.steps.map(step=>`<li${code?` data-demo-line="${step.line}"`:''}><strong>${safe(step.title)}</strong>${code?`<span class="ce-debug-line-label">Linha ${step.line}</span>`:''}<pre class="ce-demo-state">${safe(step.state)}</pre>${renderDemoVisuals(step.visuals)}<p class="ce-demo-explanation">${safe(step.explanation)}</p>${step.tip===undefined?"":`<p class="ce-demo-tip" data-demo-tip><strong>Dica de estudo:</strong> ${safe(step.tip)}</p>`}</li>`).join("")}</ol><p class="ce-demo-status" data-demo-status role="status" hidden></p></section>`;
}
export function renderBlock(b,n="",{compactTables=false}={}){
 if(VISUAL_TYPES.has(b.type))return renderVisual(b);
 switch(b.type){
 case "text":return paragraphs(b.paragraphs);
 case "list":return items(b.items);
 case "concept":return `<div class="nl-notice"><strong>${str(b.title,"conceito")}</strong>${paragraphs(b.paragraphs)}</div>`;
 case "example":return `<div class="nl-example"><h4>Exemplo resolvido · ${n}</h4><p><strong>Situação:</strong> ${str(b.situation,"situação")}</p>${items(b.steps,true)}<p><strong>Conclusão:</strong> ${str(b.conclusion,"conclusão")}</p></div>`;
 case "tip":case "warning":return `<div class="${b.type==="tip"?"nl-tip":"nl-trap"}"><strong>${b.type==="tip"?"Para lembrar":"Armadilha de prova"}:</strong> ${str(b.text,b.type)}</div>`;
 case "formula":return `<div class="nl-formula"><h4>${str(b.title,"fórmula")}</h4><span class="nl-equation">${str(b.expression,"expressão")}</span><dl class="nl-legend">${list(b.legend,"legenda").map(x=>`<div><dt>${str(x.symbol,"símbolo")}</dt><dd>${str(x.meaning,"significado")}</dd></div>`).join("")}</dl><p>${str(b.explanation,"justificativa")}</p></div>`;
 case "fraction-formula":return `<div class="nl-formula"><h4>${str(b.title,"título da fração")}</h4><div class="ce-fraction-formula" role="math" aria-label="${str(b.aria,"expressão acessível")}"><span class="ce-fraction-left">${str(b.left,"lado esquerdo")}</span><span class="ce-stacked-fraction"><span class="ce-fraction-num">${str(b.numerator,"numerador")}</span><span class="ce-fraction-den">${str(b.denominator,"denominador")}</span></span></div><dl class="nl-legend">${list(b.legend,"legenda").map(x=>`<div><dt>${str(x.symbol,"símbolo")}</dt><dd>${str(x.meaning,"significado")}</dd></div>`).join("")}</dl><p>${str(b.explanation,"condições")}</p></div>`;
 case "table":{const headers=list(b.headers,"cabeçalhos");return `<table class="nl-compare"${compactTables&&headers.length>=2&&headers.length<=3?' data-ce-mobile-table="compact"':''} aria-label="${str(b.title,"título tabela")}"><caption>${str(b.title,"título tabela")}</caption><thead><tr>${headers.map(h=>`<th scope="col">${str(h,"cabeçalho")}</th>`).join("")}</tr></thead><tbody>${list(b.rows,"linhas").map(row=>{if(!Array.isArray(row)||row.length!==headers.length)fail("Tabela irregular");return `<tr>${row.map(x=>`<td>${str(x,"célula")}</td>`).join("")}</tr>`}).join("")}</tbody></table>`;}
 case "demo":return renderDemo(b);
 case "code":{
  const languages=new Set(["python","java","javascript","c","sql","shell","json"]);
  if(b.language!==undefined&&!languages.has(b.language))fail("Linguagem de código inválida: "+b.language);
  const language=b.language?` data-language="${b.language}"`:"";
  return `<pre style="white-space:pre-wrap;overflow-wrap:anywhere;overflow:visible"><code${language}>${str(b.code,"código")}</code></pre>`;
 }

 default:fail("Tipo de bloco desconhecido: "+b.type);
 }
}

export function renderBlocks(blocks,n=""){
 return blocks.map((block,index)=>{
  if(block.type==="code"&&blocks[index+1]?.type==="demo"&&blocks[index+1].integrate_code===true)return "";
  if(block.type==="demo"&&block.integrate_code===true){const code=blocks[index-1];if(code?.type!=="code")throw Error("Depurador exige código imediatamente anterior");return renderDemo(block,code);}
  return renderBlock(block,n,{compactTables:true});
 }).join("");
}

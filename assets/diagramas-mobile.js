/* Reflow visual explícito para diagramas legados. A figura original permanece no desktop.
   Cada alternativa é mapeada pelo título acessível exato; não inferir semântica de uma lista de rótulos. */
(()=>{'use strict';
const ns='http://www.w3.org/2000/svg';
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function group(...items){const n=el('div','ce-vd-group');n.append(...items);return n;}
function box(text,kind=''){return el('div','ce-vd-node '+kind,text);}
function title(text){return el('p','ce-vd-title',text);}
function note(text){return el('p','ce-vd-note',text);}
function symbol(tag,attrs){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;}
function conn(label='',kind='arrow'){
 const n=el('div','ce-vd-connector');n.dataset.ceConnector=kind;
 const s=symbol('svg',{viewBox:'0 0 32 42',width:32,height:42,'aria-hidden':'true',focusable:'false'});
 const attrs={stroke:'#9ee7e3','stroke-width':2.2,fill:'none'};
 const dashed=kind==='dependency'||kind==='realization';
 if(kind==='diamond'||kind==='aggregation'){
  s.append(symbol('polygon',{points:'16,1 25,10 16,19 7,10',stroke:'#9ee7e3','stroke-width':2,fill:kind==='diamond'?'#9ee7e3':'#163344'}),symbol('path',{d:'M16 19 V41',...attrs}));
 }else{
  const end=kind==='triangle'||kind==='realization'?27:kind==='line'?41:36;
  s.append(symbol('path',{d:'M16 1 V'+end,...attrs,...(dashed?{'stroke-dasharray':'4 3'}:{})}));
  if(kind==='triangle'||kind==='realization')s.append(symbol('polygon',{points:'7,27 25,27 16,41',...attrs,fill:'#163344'}));
  else if(kind!=='line')s.append(symbol('path',{d:'M9 32 L16 41 L23 32',...attrs}));
 }
 n.append(s);if(label)n.append(el('span','ce-vd-edge-label',label));return n;
}
function flow(...parts){return group(...parts.map(x=>typeof x==='string'?box(x):x));}
function steps(items){return flow(...items.flatMap((x,i)=>i?[conn(),x]:[x]));}
function pair(a,b,label,kind='arrow'){return flow(a,conn(label,kind),b);}
function branch(label,items){return group(title(label),...items);}
function msg(from,to,label){return group(box(from),conn(label),box(to));}
function numberRow(items){const row=el('div','ce-vd-number-row');row.style.gridTemplateColumns='repeat('+items.length+',minmax(0,1fr))';items.forEach(([s,on])=>row.append(box(s,on?'ce-vd-on':'')));return row;}
function chartBars(values,max){const g=group();values.forEach(([label,value])=>{const row=el('div','ce-vd-bar-row');row.append(note(label));const track=el('div','ce-vd-track'),bar=el('div','ce-vd-bar');bar.style.width=(value/max*100)+'%';track.append(bar);row.append(track);g.append(row)});return g;}
function relDiamond(label){const g=el('div','ce-vd-diamond');const s=symbol('svg',{viewBox:'0 0 120 64',width:120,height:64,role:'img','aria-label':label});s.append(symbol('polygon',{points:'60,2 118,32 60,62 2,32',fill:'#20495b',stroke:'#9ee7e3','stroke-width':2}));const t=symbol('text',{x:60,y:37,'font-size':15,'text-anchor':'middle',fill:'#f0fbff'});t.textContent=label;s.append(t);g.append(s);return g;}
const maps=[
 ['Desconcentração dentro do órgão',()=>group(title('Desconcentração · mesma pessoa'),flow('Estado · pessoa política',conn('mesma pessoa','line'),'Secretaria estadual',conn('órgãos internos','line'),numberRow([['Diretoria A',false],['Diretoria B',false]])),title('Descentralização · entidade distinta'),pair('Estado · pessoa política','Autarquia · pessoa jurídica própria','descentralização'))],
 ['Ato administrativo: ilegalidade',()=>group(box('Analisar ato'),conn(),relDiamond('Ilegalidade?'),branch('Sim',[conn('sim'),box('Anulação')]),branch('Não',[conn('não'),box('Revogação: mérito de ato válido, quando cabível')]))],
 ['Pilha LIFO versus fila FIFO',()=>group(title('Pilha (LIFO)'),note('Topo · sai C primeiro'),box('C','ce-vd-on'),box('B'),box('A'),title('Fila (FIFO)'),note('Saída ← A · entrada pelo lado de C'),numberRow([['A',true],['B',false],['C',false]]),note('Sai A primeiro.'))],
 ['Herança e composição: símbolos UML',()=>group(title('Herança'),pair('Técnico','Funcionário','triângulo vazio aponta para a superclasse','triangle'),title('Composição'),pair('Ordem','ItemOrdem','losango preenchido junto ao todo','diamond'),title('Dependência'),pair('ItemOrdem','Notificador','usa · linha tracejada','dependency'))],
 ['Fluxo MVC e responsabilidades',()=>group(flow('Cliente',conn('entrada HTTP'),'Controller',conn('regra de negócio'),'Serviço',conn('persistência'),'Repo'),note('View exibe informações; Model representa estado e regras.'))],
 ['DER: entidades e cardinalidade',()=>flow('Cliente',conn('1','line'),relDiamond('abre'),conn('0..N','line'),'OrdemServico',note('Relacionamento conceitual: Cliente abre OrdemServico.'))],
 ['INNER JOIN elimina clientes',()=>group(title('Clientes → Ordens'),pair('Ana','OS 10: Ana · OS 11: Ana','duas correspondências'),pair('Beto','Sem OS','nenhuma correspondência'),pair('Carla','OS 12: Carla','uma correspondência'),note('Beto: aparece no LEFT JOIN com campos da OS = NULL; é eliminado no INNER JOIN.'))],
 ['Competência ambiental: agir',()=>group(title('Art. 23 · competência comum'),box('Ações materiais de proteção'),box('União · Estados · DF · Municípios'),title('Art. 24 · concorrente'),box('Normas gerais + suplementação'),box('União · Estados · DF'),note('Municípios também legislam por interesse local e suplementação (art. 30).'))],
 ['SISNAMA: funções',()=>group(box('CONAMA · colegiado'),note('Consultar e deliberar'),box('Órgãos federais executores'),note('IBAMA e ICMBio: competências próprias'),box('Órgãos estaduais · ex.: IMA'),box('Órgãos locais · municipais'),note('Integração no SISNAMA ≠ subordinação hierárquica de todos a um órgão.'))],
 ['OAuth 2.0 Authorization Code com PKCE',()=>group(msg('Aplicação cliente','Servidor de autorização','1. code_challenge'),msg('Servidor de autorização','Aplicação cliente','2. authorization code'),msg('Aplicação cliente','Servidor de autorização','3. code + code_verifier'),msg('Servidor de autorização','Aplicação cliente','4. tokens, após validação'),note('O código temporário NÃO é o access token.'))],
 ['Preflight CORS:',()=>group(msg('Navegador · Site A','API · Origem B','OPTIONS (preflight)'),msg('API · Origem B','Navegador · Site A','Allow-Origin / headers'),msg('Navegador · Site A','API · Origem B','GET/POST autorizado'),msg('API · Origem B','Navegador · Site A','resposta HTTP'),note('Preflight depende do método e dos cabeçalhos solicitados.'))],
 ['Forte chuva, seta',()=>flow('CAUSA · Choveu intensamente',conn(),'CONSEQUÊNCIA · O nível do reservatório aumentou')],
 ['Concessão: obstáculo',()=>group(title('Concessão'),pair('Obstáculo existe','Ação acontece mesmo assim','apesar disso'),title('Condição'),pair('Se a hipótese ocorrer','O resultado poderá ocorrer','depende da hipótese'))],
 ['RF-01 abertura de ordem',()=>steps(['RF-01 · Abrir chamado','UC-01 · Caso de uso','API / código · POST /ordens','T-01 · Teste de integração'])],
 ['Duas classes, OrdemServico e Usuario',()=>flow(group(title('Usuário'),box('- id: int'),box('- nome: String'),box('+ registrarOS(): OrdemServico')),note('1'),conn('registra','line'),note('0..*'),group(title('OrdemServico'),box('- protocolo: String'),box('- status: Status'),box('+ encerrar(): void')),note('- privado / + público; 0..* = zero ou muitos.'))],
 ['Sequência: cidadão envia',()=>group(msg('Cidadão','API','1: abrirChamado(dados)'),msg('API','Banco','2: INSERT'),msg('Banco','API','3: confirmação'),msg('API','Cidadão','4: protocolo'))],
 ['Estado inicial representado',()=>flow(box('● início'),conn(),'Aberta',conn('atribuir'),'Atribuída',conn('iniciar'),'Em execução',conn('finalizar'),'Encerrada',conn(),box('◎ fim'))],
 ['Régua com seis entradas',()=>group(title('Valores inválidos'),numberRow([['0',false],['21',false]]),title('Intervalo permitido: 1 a 20'),numberRow([['1',true],['2',true],['19',true],['20',true]]))],
 ['Uma barra dividida em cinco partes',()=>group(title('Três quintos do reservatório'),numberRow([['1',true],['2',true],['3',true],['4',false],['5',false]]),note('3 partes ocupadas de 5 partes = 3/5 = 60%.'))],
 ['Diagrama de Venn: 40 apenas Java',()=>{const g=group();const s=symbol('svg',{viewBox:'0 0 220 165',role:'img','aria-label':'Java: 40 exclusivos; interseção: 20; Python: 30 exclusivos; 10 fora dos conjuntos'});s.append(symbol('rect',{x:2,y:2,width:216,height:161,rx:8,fill:'#132d40',stroke:'#9ee7e3'}),symbol('circle',{cx:76,cy:74,r:54,fill:'#2d6580','fill-opacity':.8,stroke:'#a6e6ff'}),symbol('circle',{cx:144,cy:74,r:54,fill:'#2b8066','fill-opacity':.65,stroke:'#9ee7e3'}));for(const [x,y,v] of [[59,42,'Java'],[159,42,'Python'],[49,81,'40'],[110,81,'20'],[171,81,'30'],[110,145,'Fora: 10']]){const t=symbol('text',{x,y,fill:'#f4fbff','font-size':13,'font-weight':700,'text-anchor':'middle'});t.textContent=v;s.append(t)}g.append(s,note('Universo = 100 funcionários.'));return g;}],
 ['Comparação do mesmo grupo de quatro',()=>group(box('Ana · Bruno · Carlos · Daniela'),title('6.1 · Cargos diferentes'),flow('Presidente: 4 opções',conn('×'),'Vice: 3 opções',conn(),'4 × 3 = 12'),title('6.2 · Equipe sem cargos'),box('{Ana, Bruno} = {Bruno, Ana}'),note('Cada dupla foi contada 2 vezes.'),box('12 ÷ 2 = 6'))],
 ['Três cargos distintos com 5',()=>flow('Presidência · 5 opções',conn('×'),'Vice · 4 opções',conn('×'),'Secretaria · 3 opções',conn(),'5 × 4 × 3 = 60 distribuições')],
 ['Sessenta distribuições com cargos',()=>flow('60 distribuições',conn('÷ 6'),'10 comissões distintas',note('Cada trio foi contado 3! = 6 vezes.'))],
 ['Seis resultados de um dado',()=>group(numberRow([['1',false],['2',true],['3',false]]),numberRow([['4',true],['5',false],['6',true]]),note('Faces 2, 4 e 6 destacadas.'))],
 ['Árvore de probabilidade mostrando retirada',()=>group(box('Urna · 3A + 2V'),branch('Primeira retirada: azul',[conn('3/5'),box('Azul','ce-vd-on'),pair('Segunda retirada','Azul','2/4'),pair('Segunda retirada','Vermelha','2/4')]),branch('Primeira retirada: vermelha',[conn('2/5'),box('Vermelha'),note('Segunda retirada: azul ou vermelha (ramo tracejado no original).')]))],
 ['Gráfico de barras mostrando quatro salários',()=>group(chartBars([['R$ 2.000',2000],['R$ 2.200',2200],['R$ 2.400',2400],['R$ 2.600',2600],['R$ 10.800',10800]],12000),note('Escala: R$ 0 a R$ 12 mil · média R$ 4.000.'))],
 ['Valores dois quatro e seis',()=>group(numberRow([['2',false],['4 (média)',true],['6',false]]),note('2 − 4 = −2; 6 − 4 = +2.'))],
 ['Fluxo de interpretação: identificar',()=>steps(['O que pede? · número / taxa','Que regras? · ordem / base','Qual método? · fórmula / ideia','Faz sentido? · unidade / sinal'])]
];
function apply(){
 for(const s of document.querySelectorAll('main svg[aria-label]:not([data-ce-reflow])')){
  const label=s.getAttribute('aria-label'),match=maps.find(([key])=>label.includes(key));if(!match)continue;
  const alternative=el('div','ce-vd-mobile');alternative.dataset.ceMobileDiagram='true';
  alternative.append(match[1]());s.dataset.ceReflow='ready';s.classList.add('ce-mobile-reflow-source');s.insertAdjacentElement('afterend',alternative);
 }
}
function init(){apply();const main=document.querySelector('main');if(main){let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;apply()})}).observe(main,{childList:true,subtree:true});}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

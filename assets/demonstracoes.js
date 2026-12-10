/* Demonstrações didáticas: reprodução iniciada exclusivamente pelo estudante, somente enquanto visíveis.
 * Não executa código do estudante nem altera progresso. */
(() => {
  "use strict";
  const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)");

  // A navegação fixa continua disponível fora do exemplo. Durante uma colisão
  // geométrica com um depurador, ocultar apenas a barra que o encobre, sem
  // alterar o fluxo da página nem retirar foco de um controle de navegação.
  const depuradores = [...document.querySelectorAll("[data-ce-debugger]")];
  if (depuradores.length) {
    let quadroPendente = false;
    function atualizarNavegacao() {
      quadroPendente = false;
      const areas = depuradores.map(depurador => depurador.getBoundingClientRect());
      for (const barra of document.querySelectorAll(".ce-lesson-page :is(.nl-header,.ce-standard-header,.topbar,.masthead,.ce-reader-bottom)")) {
        const caixa = barra.getBoundingClientRect();
        const fixa = ["fixed", "sticky"].includes(getComputedStyle(barra).position);
        const colide = fixa && caixa.width > 0 && caixa.height > 0 && areas.some(area =>
          area.width > 0 && area.height > 0 && caixa.left < area.right && caixa.right > area.left && caixa.top < area.bottom && caixa.bottom > area.top);
        barra.classList.toggle("ce-demo-navigation-obscuring", colide);
      }
    }
    function agendarNavegacao() {
      if (!quadroPendente) { quadroPendente = true; window.requestAnimationFrame(atualizarNavegacao); }
    }
    window.addEventListener("scroll", agendarNavegacao, {passive: true});
    window.addEventListener("resize", agendarNavegacao, {passive: true});
    window.addEventListener("load", agendarNavegacao, {once: true});
    if ("ResizeObserver" in window) {
      const observadorTamanho = new ResizeObserver(agendarNavegacao);
      depuradores.forEach(depurador => observadorTamanho.observe(depurador));
    }
    agendarNavegacao();
  }

  for (const demonstracao of document.querySelectorAll("[data-ce-demo]")) {
    const etapas = [...demonstracao.querySelectorAll(".ce-demo-steps > li")];
    if (etapas.length < 2) continue;

    // Os dados vêm exclusivamente dos estados declarados, sem executar código no navegador.
    const estados = etapas.map(etapa=>etapa.querySelector(".ce-demo-state").textContent);
    function campos(texto){
      const dados=new Map();
      for(const segmento of texto.split(/\n|\s+\|\s+/)){
        const campo=segmento.match(/^([a-zA-ZÀ-ÿ_][a-zA-ZÀ-ÿ_0-9]*)\s*=\s*(.+)$/);
        if(campo)dados.set(campo[1],campo[2]);
      }
      return dados;
    }
    // Estados podem registrar expressão e resultado juntos: "meio = (...) // 2 = 3".
    // A visualização usa o valor final sem executar ou avaliar a expressão.
    function numeroEstado(valor){
      const texto=String(valor??"").trim();
      const resultado=texto.match(/=\s*(-?\d+(?:\.\d+)?)\s*$/);
      return Number(resultado?resultado[1]:texto);
    }
    let vetorFixo=null,limites=null,conjuntoFixo=null,mapaFixo=null,baldesFixos=null,baldeSelecionado=null;
    const colecoesFixas=new Map();
    for(const [indice,etapa] of etapas.entries()){
      const estado=estados[indice], anterior=indice?campos(estados[indice-1]):new Map();
      const atual=campos(estado);
      const quadro=etapa.querySelector(".ce-demo-state");
      quadro.replaceChildren();
      estado.split("\n").forEach((linha,posicao)=>{
        if(posicao)quadro.append("\n");
        const trecho=document.createElement("span");
        trecho.textContent=linha;
        if([...campos(linha)].some(([chave,valor])=>anterior.has(chave)&&anterior.get(chave)!==valor)){
          trecho.className="ce-debug-changed";
          trecho.title="Valor alterado em relação à etapa anterior";
        }
        if(/→\s*(verdadeiro|verdadeira)\s*$/.test(linha))trecho.classList.add("ce-debug-true");
        if(/→\s*(falso|falsa)\s*$/.test(linha))trecho.classList.add("ce-debug-false");
        quadro.append(trecho);
      });
      const visual=document.createElement("div");
      visual.className="ce-debug-visual";
      const colecoes=[];
      const vetor=estado.match(/^vetor\s*=\s*\[([^\[\]]*)\]/m);
      if(vetor)vetorFixo=vetor[1].split(",").map(valor=>valor.trim()).filter(Boolean);
      if(vetorFixo){
        if(atual.has("esquerda")&&atual.has("direita"))limites=[numeroEstado(atual.get("esquerda")),numeroEstado(atual.get("direita"))];
        const centro=atual.has("meio")?numeroEstado(atual.get("meio")):atual.has("indice")?numeroEstado(atual.get("indice")):null;
        colecoes.push(["Vetor — índices",vetorFixo,centro,limites,null,"vetor"]);
      }
      for(const [chave,rotulo,tipo] of [["lista","Lista","lista"],["pilha","Pilha — base → topo","pilha"],["fila","Fila — frente → fim","fila"]]){
        const padrao=new RegExp("^"+chave+"\\s*(?:=|:)\\s*\\[([^\\[\\]]*)\\]","m");
        const match=estado.match(padrao);
        if(match)colecoesFixas.set(chave,match[1].split(",").map(valor=>valor.trim()).filter(Boolean));
        if(colecoesFixas.has(chave))colecoes.push([rotulo,colecoesFixas.get(chave),null,null,null,tipo]);
      }
      // Conjuntos não têm posições; mapas exibem chaves; o modelo hash tem baldes indexados.
      // São projeções dos estados declarados, sem executar ou avaliar código.
      const conjunto=estado.match(/^conjunto contém ([^\n]+)$/m);
      if(conjunto)conjuntoFixo=conjunto[1].split(/,\s*|\s+e\s+/).map(valor=>valor.trim()).filter(Boolean);
      if(conjuntoFixo)colecoes.push(["Conjunto — sem ordem garantida",conjuntoFixo,null,null,conjuntoFixo.map(()=>null),"conjunto"]);
      const mapa=estado.match(/^mapa\s*=\s*\{([^\n]*)\}$/m);
      if(mapa){
        const pares=mapa[1].trim()?mapa[1].split(/,\s*/).map(par=>par.match(/^'([^']+)':\s*(-?\d+(?:\.\d+)?)$/)):[];
        if(pares.every(Boolean))mapaFixo=pares.map(par=>[par[1],par[2]]);
      }
      if(mapaFixo)colecoes.push(["Mapa — chave → valor",mapaFixo.map(par=>par[1]),null,null,mapaFixo.map(par=>"Chave: "+par[0]),"mapa"]);
      const baldes=estado.match(/^baldes\s*=\s*(\[[^\n]+\])$/m);
      if(baldes){
        try{
          const tabela=JSON.parse(baldes[1]);
          if(Array.isArray(tabela)&&tabela.every(balde=>Array.isArray(balde)&&balde.every(chave=>Number.isFinite(chave))))baldesFixos=tabela;
        }catch{/* O estado textual continua disponível se a forma não for suportada. */}
      }
      if(baldesFixos){
        if(/^chave\s*=|^alvo\s*=/m.test(estado))baldeSelecionado=null;
        const indice=estado.match(/%\s*\d+\s*=\s*(\d+)/);
        if(indice)baldeSelecionado=Number(indice[1]);
        colecoes.push(["Tabela hash — encadeamento por balde",baldesFixos.map(balde=>balde.length?balde.join(" → "):"Vazio"),baldeSelecionado,null,baldesFixos.map((_,posicao)=>"Balde "+posicao),"hash"]);
      }
      for(const [rotulo,valores,centro,intervalo,rotulos,tipo] of colecoes){
        const grupo=document.createElement("div");grupo.className="ce-debug-collection";if(tipo)grupo.dataset.debugCollection=tipo;
        const titulo=document.createElement("div");titulo.className="ce-debug-collection-label";titulo.textContent=rotulo;grupo.append(titulo);
        const celulas=document.createElement("div");celulas.className="ce-debug-cells";
        if(!valores.length){const vazio=document.createElement("span");vazio.textContent="Vazia";celulas.append(vazio);}
        valores.forEach((valor,posicao)=>{
          const celula=document.createElement("span");celula.className="ce-debug-cell";celula.setAttribute("role","group");
          const descartado=intervalo&&(posicao<intervalo[0]||posicao>intervalo[1]);
          const selecionado=posicao===centro;
          celula.classList.toggle("ce-debug-discarded",Boolean(descartado));
          celula.classList.toggle("ce-debug-selected",selecionado);
          const rotuloCelula=rotulos?rotulos[posicao]:"Índice "+posicao;
          celula.setAttribute("aria-label",(rotuloCelula?rotuloCelula+", ":"")+"valor "+valor+(descartado?", fora do intervalo":"")+(selecionado?", posição selecionada":""));
          if(rotuloCelula!==null){const numero=document.createElement("small");numero.textContent=rotulos?rotuloCelula:String(posicao);celula.append(numero);}
          const conteudo=document.createElement("span");conteudo.textContent=valor;
          celula.append(conteudo);celulas.append(celula);
        });
        grupo.append(celulas);visual.append(grupo);
      }
      if(colecoes.length&&!etapa.querySelector('[data-demo-visual-kind="collection"]'))quadro.before(visual);
    }

    const controles = demonstracao.querySelector(".ce-demo-controls");
    const progresso = demonstracao.querySelector("[data-demo-progress]");
    const status = demonstracao.querySelector("[data-demo-status]");
    const botaoPausa = controles.querySelector('[data-demo-action="pause"]');
    let etapaAtual = 0, visivel = false, pausado = true, temporizador = null, velocidade = 1;
    const alternarDicas = demonstracao.querySelector("[data-demo-tip-toggle]");
    if (alternarDicas) {
      alternarDicas.hidden = false;
      const dicas = [...demonstracao.querySelectorAll("[data-demo-tip]")];
      const indice = [...document.querySelectorAll("[data-ce-demo]")].indexOf(demonstracao) + 1;
      const baseId = demonstracao.id || "ce-demo-" + indice;
      if (!demonstracao.id) demonstracao.id = baseId;
      dicas.forEach((dica, index) => {
        if (!dica.id) dica.id = baseId + "-tip-" + (index + 1);
        dica.setAttribute("role", "note");
      });
      const ids = dicas.map(dica => dica.id).filter(Boolean);
      if (ids.length) alternarDicas.setAttribute("aria-controls", ids.join(" "));
      const inicialExpandido = alternarDicas.getAttribute("aria-pressed") === "true";
      alternarDicas.setAttribute("aria-expanded", String(inicialExpandido));
      alternarDicas.addEventListener("click", () => {
        const mostrar = alternarDicas.getAttribute("aria-expanded") !== "true";
        alternarDicas.setAttribute("aria-pressed", String(mostrar));
        alternarDicas.setAttribute("aria-expanded", String(mostrar));
        alternarDicas.textContent = mostrar ? "Ocultar dicas" : "Mostrar dicas";
        dicas.forEach(dica => { dica.hidden = !mostrar; });
      });
    }
    const codigo = demonstracao.querySelector(":scope > pre > code");
    let linhas = [];
    function prepararLinhas(){
      if(!codigo||linhas.length)return;
      const fragmento=document.createDocumentFragment();
      function novaLinha(){const linha=document.createElement("span");linha.className="ce-debug-code-line";linha.dataset.line=String(linhas.length+1);linhas.push(linha);fragmento.append(linha);return linha;}
      let linha=novaLinha();
      for(const no of [...codigo.childNodes]){
        const partes=no.textContent.split("\n");
        partes.forEach((parte,indice)=>{if(indice){fragmento.append(document.createTextNode("\n"));linha=novaLinha();}if(!parte)return;const pedaco=no.cloneNode(false);pedaco.textContent=parte;linha.append(pedaco);});
      }
      codigo.replaceChildren(fragmento);renderizar();
    }
    if(codigo)window.addEventListener("DOMContentLoaded",()=>window.requestAnimationFrame(prepararLinhas),{once:true});
    function limparTemporizador() {
      if (temporizador !== null) window.clearTimeout(temporizador);
      temporizador = null;
    }
    function renderizar() {
      etapas.forEach((etapa, indice) => { etapa.hidden = indice !== etapaAtual; });
      progresso.textContent = "Etapa " + (etapaAtual + 1) + " de " + etapas.length;
      const linhaAtual = etapas[etapaAtual].dataset.demoLine;
      for(const linha of linhas){const ativa=linha.dataset.line===linhaAtual;linha.classList.toggle("ce-debug-active",ativa);if(ativa)linha.setAttribute("aria-current","step");else linha.removeAttribute("aria-current");}
      controles.querySelector('[data-demo-action="previous"]').disabled = etapaAtual === 0;
      controles.querySelector('[data-demo-action="next"]').disabled = etapaAtual === etapas.length - 1;
      botaoPausa.disabled = etapaAtual === etapas.length - 1;
      botaoPausa.textContent = pausado ? "Reproduzir" : "Pausar";
    }
    function programar() {
      limparTemporizador();
      if (!visivel || pausado || document.hidden || etapaAtual >= etapas.length - 1) return;
      const duracao = Math.max(3400, Math.min(9000, etapas[etapaAtual].textContent.length * 33));
      temporizador = window.setTimeout(() => {
        temporizador = null;
        if (!visivel || pausado || document.hidden) return;
        etapaAtual++;
        if (etapaAtual === etapas.length - 1) pausado = true;
        renderizar(); programar();
      }, duracao / velocidade);
    }
    function anunciar() {
      status.textContent = progresso.textContent + ": " + etapas[etapaAtual].querySelector("strong").textContent;
    }
    controles.addEventListener("click", evento => {
      const acao = evento.target.closest("button")?.dataset.demoAction;
      if (!acao) return;
      if (acao === "previous" || acao === "next") {
        pausado = true;
        etapaAtual = Math.max(0, Math.min(etapas.length - 1, etapaAtual + (acao === "next" ? 1 : -1)));
      } else if (acao === "pause") pausado = !pausado;
      else if (acao === "restart") { etapaAtual = 0; pausado = true; }
      else if (acao === "finish") { etapaAtual = etapas.length - 1; pausado = true; }
      renderizar(); anunciar(); programar();
    });
    controles.querySelector("[data-demo-speed]")?.addEventListener("change",evento=>{velocidade=Number(evento.target.value)||1;programar();});
    controles.hidden = progresso.hidden = status.hidden = false;
    renderizar();
    if ("IntersectionObserver" in window) {
      const alvos = [codigo?.parentElement, controles, demonstracao.querySelector(".ce-demo-steps")].filter(Boolean);
      const visibilidade = new Map(alvos.map(alvo => [alvo, false]));
      const observador = new IntersectionObserver(entradas => {
        const estavaVisivel = visivel;
        for (const entrada of entradas) visibilidade.set(entrada.target, entrada.isIntersecting && entrada.intersectionRatio >= .1);
        visivel = [...visibilidade.values()].some(Boolean);
        if (estavaVisivel && !visivel) { pausado = true; renderizar(); }
        demonstracao.dataset.demoInView = String(visivel);
        // Não reiniciar o relógio por notificações que mantêm o mesmo estado.
        if (visivel !== estavaVisivel) programar();
      }, {threshold: [0, .1]});
      // Com altura natural, a região útil inclui código, controles e explicação ativa.
      // Não reproduzir apenas porque o título ou um cartão vizinho está visível.
      alvos.forEach(alvo => observador.observe(alvo));
    } else {
      pausado = true; visivel = true; renderizar();
    }
    document.addEventListener("visibilitychange", () => { if (document.hidden) { pausado = true; renderizar(); } programar(); });
    movimentoReduzido.addEventListener?.("change", evento => {
      if (evento.matches) { pausado = true; renderizar(); programar(); }
    });
  }
})();

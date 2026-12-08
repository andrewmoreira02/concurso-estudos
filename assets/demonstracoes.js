/* Demonstrações didáticas: reprodução automática somente enquanto visíveis.
 * Não executa código do estudante nem altera progresso. */
(() => {
  "use strict";
  const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
  for (const demonstracao of document.querySelectorAll("[data-ce-demo]")) {
    const etapas = [...demonstracao.querySelectorAll(".ce-demo-steps > li")];
    if (etapas.length < 2) continue;
    const controles = demonstracao.querySelector(".ce-demo-controls");
    const progresso = demonstracao.querySelector("[data-demo-progress]");
    const status = demonstracao.querySelector("[data-demo-status]");
    const botaoPausa = controles.querySelector('[data-demo-action="pause"]');
    let etapaAtual = 0, visivel = false, pausado = movimentoReduzido.matches, temporizador = null;
    function limparTemporizador() {
      if (temporizador !== null) window.clearTimeout(temporizador);
      temporizador = null;
    }
    function renderizar() {
      etapas.forEach((etapa, indice) => { etapa.hidden = indice !== etapaAtual; });
      progresso.textContent = "Etapa " + (etapaAtual + 1) + " de " + etapas.length;
      controles.querySelector('[data-demo-action="previous"]').disabled = etapaAtual === 0;
      controles.querySelector('[data-demo-action="next"]').disabled = etapaAtual === etapas.length - 1;
      botaoPausa.disabled = etapaAtual === etapas.length - 1;
      botaoPausa.textContent = pausado ? "Reproduzir" : "Pausar";
    }
    function programar() {
      limparTemporizador();
      if (!visivel || pausado || document.hidden || etapaAtual >= etapas.length - 1) return;
      const duracao = Math.max(3400, Math.min(9000, etapas[etapaAtual].textContent.length * 33));
      temporizador = window.setTimeout(() => { etapaAtual++; renderizar(); programar(); }, duracao);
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
      else if (acao === "restart") { etapaAtual = 0; pausado = movimentoReduzido.matches; }
      renderizar(); anunciar(); programar();
    });
    controles.hidden = progresso.hidden = status.hidden = false;
    renderizar();
    if ("IntersectionObserver" in window) {
      const observador = new IntersectionObserver(entradas => {
        visivel = entradas.some(entrada => entrada.isIntersecting);
        programar();
      }, {threshold: 0.15});
      observador.observe(demonstracao);
    } else {
      pausado = true; visivel = true; renderizar();
    }
    document.addEventListener("visibilitychange", programar);
    movimentoReduzido.addEventListener?.("change", evento => {
      if (evento.matches) { pausado = true; renderizar(); programar(); }
    });
  }
})();

import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { verificarSaidas, verificarSaidasDOM } from './verificar-saidas-depuradores.mjs';

const roteirosSaida=verificarSaidas();
console.log('Saídas reais: programas executados e prefixos cumulativos verificados.');

const chrome = process.env.CHROME_BIN || ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
if (!chrome) throw Error('Chromium/Chrome não encontrado');
const browser = await chromium.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage'] });
const url = pathToFileURL(resolve('aulas/ima-2026-11-24.html')).href;
try {
  const pagina = await browser.newPage({ viewport: { width: 390, height: 780 }, reducedMotion: 'no-preference' });
  await pagina.goto(url);
  await verificarSaidasDOM(pagina,roteirosSaida);
  assert.equal(await pagina.locator('[data-ce-demo]').count(), 16);
  assert.equal(await pagina.locator('[data-ce-debugger]').count(), 16);
  await pagina.locator('.ce-debug-code-line.ce-debug-active').first().waitFor();
  assert.equal(await pagina.locator('[data-ce-debugger]').first().locator('.ce-debug-code-line.ce-debug-active').getAttribute('data-line'), '14');
  const demonstracao = pagina.locator('[data-ce-demo]').first();
  const progresso = demonstracao.locator('[data-demo-progress]');
  const etapas = demonstracao.locator('.ce-demo-steps > li');
  const total = await etapas.count();
  await demonstracao.locator(':scope > pre').evaluate(elemento=>elemento.scrollIntoView({block:'center',behavior:'instant'}));
  await demonstracao.locator(':scope[data-demo-in-view="true"]').waitFor({state:'attached'});
  assert.equal(await demonstracao.locator('[data-demo-action="pause"]').textContent(),'Reproduzir');
  await pagina.waitForTimeout(9500);
  assert.match(await progresso.textContent(),/^Etapa 1 /,'Não iniciar ao entrar na área visível');
  const vetor=demonstracao.locator('.ce-demo-steps > li:not([hidden]) .ce-debug-collection[data-debug-collection="vetor"]');
  assert.equal(await vetor.count(),1,'Uma única representação do vetor na etapa visível');
  assert.ok(await vetor.isVisible());
  assert.equal(await vetor.locator('.ce-debug-cell').count(),8,'Vetor deve expor todos os índices');
  for(let passo=0;passo<3;passo++)await demonstracao.locator('[data-demo-action="next"]').click();
  assert.equal(await vetor.locator('.ce-debug-cell').count(),8,'Preservar índices na seleção');
  const meioSelecionado=vetor.locator('.ce-debug-cell.ce-debug-selected');
  assert.equal(await meioSelecionado.count(),1,'Resultado numérico de meio deve selecionar a célula central');
  assert.equal((await meioSelecionado.locator('small').textContent()).trim(),'3');
  assert.equal((await meioSelecionado.locator('span').textContent()).trim(),'15');
  for(let passo=0;passo<2;passo++)await demonstracao.locator('[data-demo-action="next"]').click();
  assert.equal(await vetor.locator('.ce-debug-cell').count(),8,'Preservar índices no descarte');
  const descartados=vetor.locator('.ce-debug-cell.ce-debug-discarded');
  assert.equal(await descartados.count(),4,'esquerda = meio + 1 deve descartar os quatro primeiros candidatos');
  assert.deepEqual((await descartados.locator('small').allTextContents()).map(x=>x.trim()),['0','1','2','3']);
  assert.deepEqual((await descartados.locator('span').allTextContents()).map(x=>x.trim()),['3','7','11','15']);
  for(let passo=0;passo<5;passo++)await demonstracao.locator('[data-demo-action="previous"]').click();
  assert.match(await progresso.textContent(),/^Etapa 1 /,'O teste do vetor deve restaurar o estado inicial');
  const dica=demonstracao.locator('.ce-demo-steps > li:not([hidden]) [data-demo-tip]');
  const alternarDicas=demonstracao.locator('[data-demo-tip-toggle]');
  const idsDicas=(await alternarDicas.getAttribute('aria-controls')||'').split(/\s+/).filter(Boolean);
  assert.ok(idsDicas.length>0,'O controle deve referenciar suas dicas');
  assert.equal(await alternarDicas.getAttribute('aria-expanded'),'true');
  for(const id of idsDicas)assert.equal(await pagina.locator('#'+id).count(),1,'ID de dica deve ser único e resolvível');
  assert.ok(await dica.isVisible());
  await alternarDicas.click();
  assert.equal(await alternarDicas.getAttribute('aria-expanded'),'false');
  assert.equal(await dica.isVisible(),false);
  assert.ok(await demonstracao.locator('.ce-demo-steps > li:not([hidden]) .ce-demo-explanation').isVisible());
  await alternarDicas.click();
  assert.ok(await dica.isVisible());
  await alternarDicas.focus();
  await alternarDicas.press('Space');
  assert.equal(await alternarDicas.getAttribute('aria-expanded'),'false','Space deve recolher a dica');
  await alternarDicas.press('Enter');
  assert.equal(await alternarDicas.getAttribute('aria-expanded'),'true','Enter deve expandir a dica');
  assert.ok(await dica.isVisible());
  await demonstracao.locator(':scope > pre').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  await demonstracao.locator(':scope[data-demo-in-view="true"]').waitFor({state:'attached'});
  await demonstracao.locator('[data-demo-action="pause"]').evaluate(b=>b.click());
  await pagina.waitForFunction(elemento => elemento.textContent.startsWith('Etapa 2 '), await progresso.elementHandle(), {timeout: 12000});
  await demonstracao.locator('[data-demo-action="pause"]').evaluate(b=>{if(b.textContent==='Pausar')b.click();});
  const estado = await progresso.textContent();
  await pagina.waitForTimeout(9500);
  assert.equal(await progresso.textContent(), estado, 'Pausa deve impedir avanço');
  await demonstracao.locator('[data-demo-action="previous"]').click();
  assert.match(await progresso.textContent(), /^Etapa 1 /);
  await demonstracao.locator('[data-demo-action="finish"]').click();
  assert.equal(await demonstracao.locator('.ce-debug-code-line.ce-debug-active').getAttribute('data-line'), '18');
  assert.match(await progresso.textContent(), new RegExp('^Etapa ' + total + ' '));
  await demonstracao.locator('[data-demo-speed]').selectOption('2');
  await demonstracao.locator('[data-demo-action="restart"]').click();
  assert.match(await progresso.textContent(),/^Etapa 1 /);
  assert.equal(await demonstracao.locator('[data-demo-action="pause"]').textContent(),'Reproduzir');
  await demonstracao.locator(':scope > pre').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  await demonstracao.locator(':scope[data-demo-in-view="true"]').waitFor({state:'attached'});
  await demonstracao.locator('[data-demo-action="pause"]').evaluate(b=>b.click());
  await pagina.waitForFunction(({elemento, total}) => elemento.textContent === 'Etapa ' + total + ' de ' + total, {elemento: await progresso.elementHandle(), total}, {timeout: total * 10000});
  const saidaReal = await etapas.last().locator('[data-demo-visual-kind="output"]').textContent();
  assert.match(saidaReal, /primeira linha\s*5/);
  assert.match(saidaReal, /segunda linha\s*-1/);
  assert.ok(await demonstracao.locator('.ce-debug-cell').count() > 0);
  assert.ok(await demonstracao.locator('.ce-debug-discarded').count() > 0);
  assert.ok(await demonstracao.locator('.ce-debug-changed').count() > 0);
  assert.equal(await demonstracao.locator('.ce-demo-steps > li:not([hidden])').count(), 1);
  assert.equal(await demonstracao.locator('[data-demo-action="next"]').isDisabled(), true);
  assert.equal(await demonstracao.evaluate(elemento => elemento.scrollWidth <= elemento.clientWidth + 2), true);

  // Os estados de conjuntos, mapas e hash têm representação visual com semântica distinta.
  const lista=pagina.locator('[data-debug-collection="lista"]').first();
  assert.ok(await lista.count()>0,'Lista deve receber identidade semântica própria');
  const conjunto = pagina.locator('[data-debug-collection="conjunto"]').first();
  assert.equal(await conjunto.locator('.ce-debug-cell').count(), 3);
  const corLista=await lista.locator('.ce-debug-cell').first().evaluate(el=>getComputedStyle(el).borderTopColor);
  const corConjunto=await conjunto.locator('.ce-debug-cell').first().evaluate(el=>getComputedStyle(el).borderTopColor);
  assert.notEqual(corLista,corConjunto,'Lista e conjunto devem ter cores distintas');
  const fundoLista=await lista.locator('.ce-debug-cell').first().evaluate(el=>getComputedStyle(el).backgroundColor);
  const fundoConjunto=await conjunto.locator('.ce-debug-cell').first().evaluate(el=>getComputedStyle(el).backgroundColor);
  assert.notEqual(fundoLista,fundoConjunto,'A distinção não pode depender apenas da borda');
  const codigoColecoes=pagina.locator('pre code').filter({hasText:'conjunto = set(lista)'}).first();
  assert.equal(await codigoColecoes.locator('.ce-syntax-type').filter({hasText:/^set$/}).count(),1,'set deve ser classificado como tipo Python');
  assert.equal(await conjunto.locator('.ce-debug-cell small').count(), 0);
  const mapas = pagina.locator('[data-debug-collection="mapa"]');
  assert.ok(await mapas.filter({hasText:'Chave: Bia'}).count()>0);
  assert.ok(await mapas.filter({hasText:'Chave: Ana'}).count()>0);
  const hash = pagina.locator('[data-debug-collection="hash"]').filter({hasText:'2 → 5 → 8'}).first();
  assert.equal(await hash.locator('.ce-debug-cell').count(),3);
  assert.match(await hash.locator('.ce-debug-cell').nth(2).textContent(),/Balde 2.*2 → 5 → 8/s);
  const filaCircular=pagina.locator('[data-ce-debugger][aria-label="Fila circular: índices, retorno e estados cheio/vazio"]');
  assert.equal(await filaCircular.count(),1);
  assert.ok(await filaCircular.locator('[data-debug-collection="fila-circular"]').count()>=10);
  assert.ok(await filaCircular.locator('.ce-demo-steps > li').count()>=10);
  // Verificar o mapeamento de todas as etapas de todos os depuradores.
  const depuradores=pagina.locator('[data-ce-debugger]');
  for(let numero=0;numero<await depuradores.count();numero++){
    const depurador=depuradores.nth(numero);
    const itens=depurador.locator('.ce-demo-steps > li');
    const totalEtapas=await itens.count();
    const codigo=depurador.locator(':scope > pre > code');
    const linhas=(await codigo.textContent()).split('\n');
    await depurador.locator('[data-demo-action="finish"]').click();
    for(let posicao=totalEtapas-1;posicao>=0;posicao--){
      const item=itens.nth(posicao);
      assert.equal(await item.isVisible(),true);
      assert.ok(await item.locator('.ce-demo-explanation').isVisible(),'Explicação obrigatória preservada');
      const dicas=item.locator('[data-demo-tip]');
      if(await dicas.count()){
        const alternar=depurador.locator('[data-demo-tip-toggle]');
        assert.equal(await alternar.getAttribute('aria-pressed'),'true');
        assert.equal(await alternar.getAttribute('aria-expanded'),'true');
        assert.ok((await alternar.getAttribute('aria-controls')||'').trim().length>0);
        assert.ok(await dicas.isVisible(),'Dica da etapa atual deve estar visível');
        await alternar.evaluate(botao=>botao.click());
        assert.equal(await dicas.isVisible(),false);
        assert.ok(await item.locator('.ce-demo-explanation').isVisible(),'Ocultar dica não pode ocultar explicação');
        await alternar.evaluate(botao=>botao.click());
        assert.ok(await dicas.isVisible());
      }
      const linha=await item.getAttribute('data-demo-line');
      assert.ok(linhas[Number(linha)-1]?.trim());
      assert.equal(await depurador.locator('.ce-debug-active').getAttribute('data-line'),linha);
      assert.ok(await depurador.locator(':scope > pre').evaluate(painel=>{
        const ativa=painel.querySelector('.ce-debug-active');
        const caixa=painel.getBoundingClientRect(),alvo=ativa.getBoundingClientRect();
        return alvo.top>=caixa.top-3&&alvo.bottom<=caixa.bottom+3;
      }), 'Linha ativa fora do painel: depurador '+numero+' etapa '+posicao);
      if(posicao)await depurador.locator('[data-demo-action="previous"]').evaluate(botao=>{if(botao.disabled)throw Error('Anterior indisponível');botao.click();});
    }
    assert.equal(await depurador.locator('[data-demo-action="previous"]').isDisabled(),true);
  }

  await pagina.close();

  // Reprodução sob comando das dezesseis sequências com relógio controlado, sem esperar
  // minutos reais de animação. A pausa por aba oculta é testada com evento simulado.
  const auto = await browser.newPage({viewport:{width:385,height:780},deviceScaleFactor:3,isMobile:true,hasTouch:true,reducedMotion:'no-preference'});
  const inicioRelogio = new Date('2026-12-08T00:00:00Z');
  await auto.clock.install({time:inicioRelogio});
  // Congelar o relógio para que chamadas de automação e carga do runner não avancem etapas.
  await auto.clock.pauseAt(new Date(+inicioRelogio+1000));
  await auto.goto(url);
  await auto.clock.runFor(100);
  await auto.locator('.ce-debug-active').first().waitFor();
  const todas=auto.locator('[data-ce-debugger]');
  const primeira=todas.first();
  const estadoAuto=primeira.locator('[data-demo-progress]');
  async function mostrarCodigo(exemplo){
    await exemplo.locator(':scope > pre').evaluate(elemento=>elemento.scrollIntoView({block:'center',behavior:'instant'}));
    // IntersectionObserver é assíncrono; drenar quadros com o relógio congelado.
    await auto.clock.runFor(100);
    await exemplo.locator(':scope[data-demo-in-view="true"]').waitFor({state:'attached',timeout:10000});
  }
  await mostrarCodigo(primeira);
  await auto.clock.fastForward(10000);
  assert.match(await estadoAuto.textContent(), /^Etapa 1 /);
  await primeira.locator('[data-demo-action="pause"]').evaluate(b=>b.click());
  await auto.clock.fastForward(10000);
  assert.doesNotMatch(await estadoAuto.textContent(), /^Etapa 1 /);
  await auto.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  await auto.clock.runFor(100);
  await primeira.locator(':scope[data-demo-in-view="false"]').waitFor({state:'attached',timeout:10000});
  const fora=await estadoAuto.textContent();
  await auto.clock.fastForward(10000);
  assert.equal(await estadoAuto.textContent(),fora,'Reprodução deve pausar fora da área visível');
  await mostrarCodigo(primeira);
  await auto.clock.fastForward(10000);
  assert.equal(await estadoAuto.textContent(),fora,'Retorno à tela não reinicia');
  await primeira.locator('[data-demo-action="pause"]').evaluate(b=>b.click());
  await auto.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));});
  const oculta=await estadoAuto.textContent();
  await auto.clock.fastForward(10000);
  assert.equal(await estadoAuto.textContent(),oculta,'Reprodução deve pausar na aba oculta');
  await auto.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});
  for(const exemplo of await todas.all()){
    await exemplo.locator('[data-demo-speed]').selectOption('2');
    // No painel alto, iniciar pelos próprios controles, mesmo com parte do código fora do viewport.
    await exemplo.locator('.ce-demo-controls').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    await auto.clock.runFor(100);
    await exemplo.locator('[data-demo-action="restart"]').evaluate(botao=>botao.click());
    assert.equal(await exemplo.locator('[data-demo-action="pause"]').textContent(),'Reproduzir');
    // Drenar quadros e notificações assíncronas de geometria antes de iniciar o relógio.
    await auto.clock.runFor(100);
    await exemplo.locator(':scope[data-demo-in-view="true"]').waitFor({state:'attached',timeout:10000});
    await exemplo.locator('[data-demo-action="pause"]').evaluate(botao=>botao.click());
    const etapas=await exemplo.locator('.ce-demo-steps > li').count();
    const titulo=await exemplo.locator('h4').textContent();
    for(let passo=1;passo<etapas;passo++){
      // Executar todos os callbacks (não fastForward, que pode descartar timers).
      // Cada etapa precisa avançar em até 5 s a 2x, sem saltar etapas.
      for(let bloco=0;bloco<10;bloco++){
        await auto.clock.runFor(500);
        if(await exemplo.locator('[data-demo-progress]').textContent()!=='Etapa '+passo+' de '+etapas)break;
      }
      assert.equal(await exemplo.locator('.ce-debug-cell[aria-label]:not([role="group"])').count(),0,'Células rotuladas precisam de role=group: '+titulo+'; etapa '+(passo+1));
      assert.equal(await exemplo.locator('[data-demo-progress]').textContent(),'Etapa '+(passo+1)+' de '+etapas,
        'Reprodução sob comando: '+titulo+'; etapa '+(passo+1)+'; código visível='+await exemplo.getAttribute('data-demo-in-view')+'; botão='+await exemplo.locator('[data-demo-action="pause"]').textContent());
    }
    assert.equal(await exemplo.locator('[data-demo-action="pause"]').textContent(),'Reproduzir','Conclusão natural deve permanecer pausada');
  }
  await auto.close();

  const reduzida = await browser.newPage({ viewport: { width: 320, height: 720 }, reducedMotion: 'reduce' });
  await reduzida.goto(url);
  const exemplo = reduzida.locator('[data-ce-demo]').first();
  await exemplo.scrollIntoViewIfNeeded();
  assert.equal(await exemplo.locator('[data-demo-action="pause"]').textContent(), 'Reproduzir');
  // O painel de altura natural permanece alcançável pelo teclado em 320 px.
  // Largura útil, todas as linhas disponíveis e sem rolagem interna.
  await reduzida.locator('.ce-debug-active').first().waitFor();
  for (const depurador of await reduzida.locator('[data-ce-debugger]').all()) {
    const codigo = depurador.locator(':scope > pre > code');
    assert.ok(await codigo.locator('.ce-debug-code-line').evaluateAll(linhas=>linhas.length>1&&linhas.every(linha=>getComputedStyle(linha).display!=='none')));
    assert.equal(await depurador.locator('[data-demo-code-toggle]').count(),0);
    const geometria=await codigo.evaluate(el=>({viewport:document.documentElement.clientWidth,code:el.clientWidth,painel:el.parentElement.getBoundingClientRect().width,overflow:el.scrollWidth-el.clientWidth}));
    assert.ok(geometria.painel>=geometria.viewport*.92,JSON.stringify(geometria));
    assert.ok(geometria.code>=geometria.viewport*.85,JSON.stringify(geometria));
    assert.ok(geometria.overflow<=3,JSON.stringify(geometria));
  }
  const paineis = reduzida.locator('[data-ce-debugger] > pre');
  assert.equal(await paineis.count(), 16);
  for (const painel of await paineis.all()) {
    assert.equal(await painel.getAttribute('tabindex'), '0');
    assert.match(await painel.getAttribute('aria-label'), /^Código do exemplo: /);
    await painel.focus();
    assert.equal(await painel.evaluate(elemento => document.activeElement === elemento), true);
    const rolavel = await painel.evaluate(elemento => elemento.scrollHeight > elemento.clientHeight + 2);
    assert.equal(rolavel,false,'Painel mobile não pode ter rolagem vertical interna');
    assert.equal(await painel.evaluate(el=>getComputedStyle(el).maxHeight),'none');
  }
  await exemplo.scrollIntoViewIfNeeded();
  await reduzida.waitForTimeout(9500);
  assert.match(await exemplo.locator('[data-demo-progress]').textContent(), /^Etapa 1 /);
  await exemplo.locator('[data-demo-action="next"]').click();
  assert.match(await exemplo.locator('[data-demo-progress]').textContent(), /^Etapa 2 /);
  await reduzida.close();

  const estatico = await browser.newPage({ javaScriptEnabled: false });
  await estatico.goto(url);
  const fallback = estatico.locator('[data-ce-demo]').first();
  assert.equal(await fallback.locator('.ce-demo-steps > li:not([hidden])').count(), total);
  assert.equal(await fallback.locator('.ce-demo-controls').isVisible(), false);
  await estatico.close();
  console.log('Demonstrações: início pausado, reprodução sob comando, dicas, saída, pausa, reinício, acessibilidade e fallback aprovados.');
} finally {
  await browser.close();
}

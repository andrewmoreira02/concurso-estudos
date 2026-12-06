/* Contadores editoriais públicos; não acessa progresso pessoal. */
(async function () {
  const cards = document.querySelectorAll('#lessonCatalog [data-lesson-id]');
  if (!cards.length) return;
  try {
    const res = await fetch('dados/auditoria-aulas.json', {cache:'no-cache'});
    if (!res.ok) throw new Error('HTTP '+res.status);
    const data = await res.json();
    if (data.schema_version !== 1 || !data.lessons) throw new Error('Registro inválido');
    for (const card of cards) {
      if(card.querySelector('[data-ce-editorial-audit]')) continue;
      const entry=data.lessons[card.dataset.lessonId];
      const n=entry?.count ?? 0;
      const label=document.createElement('p');
      label.className='muted';
      label.dataset.ceEditorialAudit='';
      label.textContent=Number.isSafeInteger(n)&&n>=0 ? 'Verificações de qualidade: '+n : 'Verificações de qualidade: indisponível';
      if(entry?.last_audit) label.title='Última auditoria completa: '+entry.last_audit;
      const actions=card.querySelector('.btnline');
      if(actions) actions.before(label); else card.append(label);
    }
  } catch {
    for(const card of cards) {
      const label=document.createElement('p');
      label.className='muted';
      label.textContent='Verificações de qualidade: indisponível';
      card.append(label);
    }
  }
})();

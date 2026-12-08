/* Auditoria: teoria sem quizzes, banco de no mínimo cinco páginas CASAN,
 * cada faixa de questões isolada e sem acesso a dados pessoais. */
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
const casanLessons=['rlm.html','engenharia-qualidade.html','portugues-casan-19-11.html',
 'banco-dados.html','seguranca.html','algoritmos-oo.html'];
const imaLessons=['administracao-publica-ima.html','legislacao-ambiental-ima.html'];
for(const name of [...casanLessons,...imaLessons]){
 const html=read('aulas/'+name);
 assert(!html.includes('data-ce-quiz'),'Questão avaliativa dentro da aula: '+name);
 assert(!html.includes('cobranca-na-pratica.js'),'Injeção de questões dentro da teoria: '+name);
 assert(!/href=["'][^"']*(?:cadernos\/|arquivo_prova\/)[^"']*\.pdf/i.test(html),
  'Prova histórica completa na aula: '+name);
 if(casanLessons.includes(name)){
  // O acervo teórico compartilhado pode apontar para aulas IMA separadas.
  // O que não pode ocorrer é incorporar prova FURB ou registrar avaliação IMA
  // em uma página CASAN. A origem dos itens e exam são testados abaixo.
  assert(!/\bFURB\b/i.test(html),'Questão/fonte FURB inserida na aula histórica CASAN: '+name);
  assert(!/data-exam\s*=\s*["']ima["']/i.test(html),'Metadado avaliativo IMA na aula CASAN: '+name);
  for(const link of html.matchAll(/href=["']((?:questoes-)?ima-\d{4}-\d{2}-\d{2}\.html|(?:legislacao-ambiental|administracao-publica)-ima\.html)(?:#[^"']*)?["']/gi))
   assert(existsSync('aulas/'+link[1]),'Referência de continuidade IMA inexistente: '+link[1]+' em '+name);
  assert(!/value=["']ima["']/.test(html),'Alternância de concurso indevida: '+name);
 }
}
const data=JSON.parse(read('dados/blocos-questoes-casan.json'));
const ao=JSON.parse(read('dados/questoes-casan-aocp.json'));
const au=JSON.parse(read('dados/questoes.json'));
const extra=JSON.parse(read('dados/questoes-casan-extra.json'));
const bank=new Map([...ao.questions,...au.questions,...extra.questions].map(q=>[q.id,q]));
assert.equal(data.exam,'casan');
assert(data.min_ready_pages>=5&&data.sets.length>=data.min_ready_pages,'Reserva mínima de cinco páginas indisponível');
const used=new Set();
for(const s of data.sets){
 assert(s.question_ids.length>=3&&s.href.startsWith('aulas/questoes-')&&s.href.endsWith('-casan.html'),'Conjunto de questões não íntegro: '+s.id);
 if(s.id.startsWith('extra-')){
  assert(Object.keys(s.module_by_question||{}).length===0,
   'Baterias pós-conteúdo CASAN não devem ser liberadas por módulo isolado: '+s.id);
  assert(/após|depois|pós/i.test(s.selection_policy||s.description||''),
   'Bateria extra deve declarar política pós-conteúdo: '+s.id);
 }else{
  assert(Object.keys(s.module_by_question||{}).length===s.question_ids.length,
   'Cada questão temática precisa indicar o módulo teórico correspondente: '+s.id);
  const modules=s.question_ids.map(id=>s.module_by_question[id]);
  assert(modules.every(n=>Number.isInteger(n)&&n>=1&&n<=11),'Módulo curricular inválido: '+s.id);
  assert(modules.every((n,i)=>i===0||n>=modules[i-1]),
   'As questões devem respeitar a sequência do conteúdo em '+s.id);
 }
 assert(existsSync(s.href),'Página ainda não publicada no repositório: '+s.href);
 const html=read(s.href);
 assert(html.includes('data-ce-practice="topic"')&&html.includes('data-ce-topic-set="'+s.id+'"'),
  'Página deve carregar somente o conjunto nomeado: '+s.id);
 assert(html.includes('assets/practice-auto.js')&&html.includes('assets/quiz.js'),
  'Correção e registro ausentes no bloco: '+s.id);
 assert(!html.includes('data-ce-lesson=')&&!html.includes('data-ce-read'),
  'Página de questões não pode declarar leitura como aula: '+s.id);
 for(const id of s.question_ids){
  const q=bank.get(id);
  assert(q&&q.exams.includes('casan'),'Questão não elegível para CASAN: '+id);
  assert(q.kind!=='adaptada'||q.source.bank==='Instituto AOCP',
   'Adaptação de banca diferente da AOCP no bloco CASAN: '+id);
  assert(!used.has(id),'Questão duplicada em mais de um conjunto de assuntos: '+id);
  used.add(id);
 }
}
const script=read('assets/practice-auto.js');
assert(script.includes("type==='topic'")&&script.includes("items=items.slice(from-1,to)"),
 'Conjunto não limita o formulário à faixa de questões solicitada');
assert(script.includes("if(!Number.isSafeInteger(from)")&&script.includes("to>items.length"),
 'Faixa inválida deve ser recusada, não expandida ao banco todo');
const adaptive=read('assets/adaptive.js');
assert(adaptive.includes('daysRemaining')&&adaptive.includes("set.href+'?de='"),
 'Recomendação precisa usar prazo da prova e links de intervalos exatos');
const catalog=read('aulas.html');
for(const set of data.sets)assert(!catalog.includes('href="'+set.href+'"'),
 'Conjunto exclusivo arquivado voltou ao catálogo ativo: '+set.href);
assert(!catalog.includes('data-filter="casan"'),'Filtro CASAN voltou ao catálogo');
for(const id of ['rlm','portugues','engenharia','banco-dados','seguranca','algoritmos-oo'])assert(catalog.includes('data-lesson-id="'+id+'" data-exam="ima"'),'Material compartilhado fora do catálogo IMA: '+id);
for(const path of ['cadernos/casan-404-13-questoes-selecionadas-aocp-2025.pdf','cadernos/engenharia-furb-2023-4-questoes-selecionadas.pdf'])
 assert(!existsSync(path),'PDF de questões antigo ainda presente');
console.log('SUCESSO: '+data.sets.length+' páginas separadas CASAN, '+used.size+' questões únicas, faixas exatas e teoria sem quizzes.');

// A matriz de um concurso encerrado permanece recuperável pelo histórico Git, não no site ativo.
for(const p of ['assets/cobertura-casan.js','dados/cobertura-casan.json','scripts/verificar-cobertura-casan.mjs'])assert(!existsSync(p),'Matriz exclusiva CASAN ainda publicada: '+p);
const activeCfg=JSON.parse(read('dados/concursos.json'));
for(const date of ['2026-11-18','2026-11-19','2026-11-20','2026-11-21'])assert(!activeCfg.calendar.special[date],'Agenda encerrada ainda presente: '+date);

assert(!existsSync('aulas/legislacao-casan-20-11.html'),'Aula exclusiva CASAN ainda presente');
assert(!activeCfg.adaptive_study.lessons.some(l=>l.id==='legislacao-casan'),'Aula retirada reapareceu no plano');
const ledger=JSON.parse(read('dados/auditoria-aulas.json'));assert.equal(ledger.lessons['legislacao-casan'].status,'arquivado');

 // A teoria compartilhada oferece somente a prática ativa do IMA.
 const sharedPractice=[
  ['engenharia-qualidade.html','questoes-complementar-engenharia.html'],
  ['portugues-casan-19-11.html','questoes-complementar-portugues.html'],
  ['banco-dados.html','questoes-complementar-banco-dados.html'],
  ['seguranca.html','questoes-complementar-seguranca.html'],
  ['algoritmos-oo.html','questoes-complementar-algoritmos-oo.html']
 ];
 for(const [lesson,target] of sharedPractice){
  const html=read('aulas/'+lesson);
  assert(!/href=["'][^"']*questoes-[^"']*-casan\.html/i.test(html),'Atalho exclusivo CASAN na teoria compartilhada: '+lesson);
  assert.equal(html.split('href="'+target+'"').length-1,1,'Prática IMA ausente ou duplicada: '+lesson);
  assert(read('aulas/'+target).includes('data-exam="ima"'),'Questionário não pertence ao IMA: '+target);
 }
 assert(!/href=["'][^"']*questoes-[^"']*-casan\.html/i.test(read('aulas/rlm.html')),'Atalho CASAN retornou ao RLM');
 if(process.argv.includes('--published')){
  const root='https://andrewmoreira02.github.io/concurso-estudos/';
  const paths=[...sharedPractice.flatMap(pair=>pair.map(file=>'aulas/'+file)),'aulas/rlm.html',...['2026-12-08','2026-12-19','2026-12-30'].flatMap(date=>['aulas/ima-'+date+'.html','aulas/questoes-ima-'+date+'.html']),'dados/concursos.json','aulas.html','planejamento.html'];
  let failures=[];
  for(let attempt=0;attempt<12;attempt++){
   failures=(await Promise.all(paths.map(async path=>{
    try{
     const url=new URL(path,root);url.searchParams.set('qa',Date.now()+'-'+attempt);
     const res=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(15000)});
     if(!res.ok)return path+' HTTP '+res.status;
     if(!Buffer.from(await res.arrayBuffer()).equals(readFileSync(path)))return path+' diverge do checkout';
     return null;
    }catch(error){return path+': '+error.message;}
   }))).filter(Boolean);
   if(!failures.length)break;
   if(attempt<11)await new Promise(r=>setTimeout(r,10000));
  }
  assert.equal(failures.length,0,'Atalhos publicados divergentes: '+failures.join('; '));
  console.log('Atalhos e complementos públicos IMA verificados byte a byte: '+paths.length+' arquivos.');
 }
 console.log('SUCESSO: cinco materiais compartilhados com prática complementar exclusiva IMA, RLM sem atalhos CASAN.');

// Curadoria editorial: 38 decisões, gabaritos próprios e cinco complementos IMA rastreáveis.
const curadoria=read('docs/CURADORIA_CASAN_IMA.md').split('## Decisão individual dos 38 itens')[1];
assert(curadoria,'Decisão final de curadoria ausente');
const decisions=[...curadoria.matchAll(/^\| ([a-z0-9-]+) \| ([a-e]) \| (?:Substituir[^|]*|Somente legado|Complemento IMA) \|/gm)];
const historic=[...ao.questions,...extra.questions];
assert.equal(decisions.length,38);assert.equal(new Set(decisions.map(x=>x[1])).size,38);
for(const q of historic)assert(decisions.some(x=>x[1]===q.id&&x[2]===q.correct),'Decisão/gabarito próprio ausente: '+q.id);
for(const [lesson,quizId,questionId,section] of [
 ['ima-2026-12-08','questoes-ima-2026-12-08','ima-d08-ti-guiding-principles-v1','d08-1-2'],
 ['ima-2026-12-19','questoes-ima-2026-12-19','ima-d18-ti-html-table-v1','d18-1-1'],
 ['ima-2026-12-30','questoes-ima-2026-12-30','ima-d26-lgpd-protecao-vida-v1','d26-2-1'],
 ['portugues','questoes-complementar-portugues','ima-comp-pt-33-v1','pt19-4-3'],
 ['algoritmos-oo','questoes-complementar-algoritmos-oo','ima-comp-alg-19-v1','alg-1-1']
]){
 const quiz=JSON.parse(read('dados/questionarios/'+quizId+'.json'));
 const q=quiz.questions.find(q=>q.id===questionId),l=activeCfg.adaptive_study.lessons.find(x=>x.id===lesson);
 assert(q&&q.kind==='autoral'&&q.annulled!==true&&quiz.exam==='ima'&&q.section_ids.includes(section), 'Complemento inválido: '+questionId);
 assert(l.question_ids.includes(questionId)&&read(l.url).includes('id="'+section+'"')&&read(l.question_href).includes('data-ce-question="'+questionId+'"'),'Vínculo ausente: '+questionId);
 assert(curadoria.includes(questionId),'Complemento sem decisão: '+questionId);
}
console.log('SUCESSO: 38 decisões históricas e cinco complementos IMA conferidos, sem importar resultados.');

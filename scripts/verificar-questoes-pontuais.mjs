/* Auditoria: teoria sem quizzes, banco IMA e ausência de materiais exclusivos arquivados,
 * cada faixa de questões isolada e sem acesso a dados pessoais. */
import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync,statSync} from 'node:fs';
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
// Arquivos exclusivos retirados, mas recuperáveis no histórico Git.
const removed=[
  "dados/questoes-casan-aocp.json",
  "dados/questoes-casan-extra.json",
  "dados/blocos-questoes-casan.json",
  "dados/fontes-aocp-joinville-2025.json",
  "aulas/questoes-casan-21-11.html",
  "aulas/questoes-algoritmos-casan.html",
  "aulas/questoes-banco-dados-casan.html",
  "aulas/questoes-engenharia-casan.html",
  "aulas/questoes-extra-fundamentos-casan.html",
  "aulas/questoes-extra-lacunas-casan.html",
  "aulas/questoes-extra-processos-casan.html",
  "aulas/questoes-extra-revisao-casan.html",
  "aulas/questoes-extra-web-legado-casan.html",
  "aulas/questoes-legislacao-atualidades-casan.html",
  "aulas/questoes-portugues-casan.html",
  "aulas/questoes-rlm-casan.html",
  "aulas/questoes-seguranca-casan.html"
];
for(const path of removed)assert(!existsSync(path),'Arquivo exclusivo ainda existe: '+path);
const units=JSON.parse(read('dados/microaulas-ima.json')).units;
assert(units.length>=5,'Reserva de pelo menos cinco conjuntos ativos');
const used=new Set();
for(const u of units){
 assert(u.question_ids.length>=3&&new Set(u.question_ids).size===u.question_ids.length,'Conjunto IMA inválido: '+u.id);
 assert(u.questions_href==='aulas/questoes-micro-ima.html?u='+u.id,'URL de microaula incorreta');
 assert(existsSync(u.source.href),'Aula de origem ausente');
 assert(read(u.source.href).includes('id="'+u.source.section+'"'),'Subseção de origem ausente');
 for(const id of u.question_ids){assert(!used.has(id),'Questão repetida entre microaulas: '+id);used.add(id);}
}
const micro=read('aulas/questoes-micro-ima.html');
assert(micro.includes('data-ce-practice="ima-micro"')&&micro.includes('assets/practice-auto.js')&&micro.includes('assets/quiz.js'),'Motor IMA ausente');
assert(!micro.includes('data-ce-lesson=')&&!micro.includes('data-ce-read'),'Quiz não deve conceder leitura');
const reserve=JSON.parse(read('dados/questoes.json'));
assert(reserve.questions.every(q=>q.exams.includes('ima')),'Questão exclusivamente arquivada no banco compartilhado');
const contextual=JSON.parse(read('assets/cobranca-dados.js').split('window.ConcursoCobrancaData=')[1].trim().replace(/;$/,''));
assert(!contextual.sources.AOCP&&Object.values(contextual.cases).flat().every(q=>q.src!=='AOCP'),'Cartões exclusivos AOCP ainda presentes');
function walk(dir){return readdirSync(dir).flatMap(name=>{const p=dir+'/'+name;return statSync(p).isDirectory()?walk(p):[p];});}
const runtime=[...readdirSync('.').filter(p=>p.endsWith('.html')),...walk('aulas'),...walk('assets'),...walk('dados').filter(p=>p!=='dados/auditoria-aulas.json')].filter(p=>/\.(?:html|js|json|css)$/.test(p));
for(const path of runtime){const body=read(path);for(const retired of removed)assert(!body.includes(retired.split('/').at(-1)),path+' referencia arquivo excluído: '+retired);}
const script=read('assets/practice-auto.js');
assert(script.includes("type==='ima-micro'")&&script.includes("items=items.slice(from-1,to)"),
 'Conjunto não limita o formulário à faixa de questões solicitada');
assert(script.includes("if(!Number.isSafeInteger(from)")&&script.includes("to>items.length"),
 'Faixa inválida deve ser recusada, não expandida ao banco todo');
const adaptive=read('assets/adaptive.js');
assert(adaptive.includes('daysRemaining')&&adaptive.includes("set.href+'?de='"),
 'Recomendação precisa usar prazo da prova e links de intervalos exatos');
const catalog=read('aulas.html');
for(const path of removed.filter(p=>p.endsWith('.html')))assert(!catalog.includes('href="'+path+'"'),'Atalho exclusivo no catálogo: '+path);
assert(!catalog.includes('data-filter="casan"'),'Filtro CASAN voltou ao catálogo');
for(const id of ['rlm','portugues','engenharia','banco-dados','seguranca','algoritmos-oo'])assert(catalog.includes('data-lesson-id="'+id+'" data-exam="ima"'),'Material compartilhado fora do catálogo IMA: '+id);
for(const path of ['cadernos/casan-404-13-questoes-selecionadas-aocp-2025.pdf','cadernos/engenharia-furb-2023-4-questoes-selecionadas.pdf'])
 assert(!existsSync(path),'PDF de questões antigo ainda presente');
console.log('SUCESSO: '+units.length+' conjuntos IMA, '+used.size+' questões únicas, faixas exatas, teoria sem quizzes e ausência de dependências exclusivas.');

// A matriz de um concurso encerrado permanece recuperável pelo histórico Git, não no site ativo.
for(const p of ['assets/cobertura-casan.js','dados/cobertura-casan.json','scripts/verificar-cobertura-casan.mjs'])assert(!existsSync(p),'Matriz exclusiva CASAN ainda publicada: '+p);
const activeCfg=JSON.parse(read('dados/concursos.json'));
assert.equal(activeCfg.exams.casan.status,'arquivado');assert(!activeCfg.priority_windows.some(w=>w.exam==='casan'));assert(!activeCfg.practice_policy?.question_blocks_path);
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
  const paths=[...sharedPractice.flatMap(pair=>pair.map(file=>'aulas/'+file)),'aulas/rlm.html',...['2026-12-08','2026-12-19','2026-12-30'].flatMap(date=>['aulas/ima-'+date+'.html','aulas/questoes-ima-'+date+'.html']),'dados/concursos.json','aulas.html','planejamento.html','aulas/questoes-ima-2026-12-24.html','assets/quiz.js'];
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
  let stillPublic=[];
  for(let attempt=0;attempt<12;attempt++){
   stillPublic=(await Promise.all(removed.map(async path=>{
    try{const url=new URL(path,root);url.searchParams.set('qa',Date.now()+'-'+attempt);const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(15000)});return [404,410].includes(r.status)?null:path+' HTTP '+r.status;}
    catch(error){return path+': '+error.message;}
   }))).filter(Boolean);
   if(!stillPublic.length)break;
   if(attempt<11)await new Promise(r=>setTimeout(r,10000));
  }
  assert.equal(stillPublic.length,0,'Arquivos exclusivos ainda publicados: '+stillPublic.join('; '));
  console.log('SUCESSO: '+removed.length+' URLs exclusivas retornam HTTP 404/410.');
  console.log('Atalhos e complementos públicos IMA verificados byte a byte: '+paths.length+' arquivos.');
 }
 console.log('SUCESSO: cinco materiais compartilhados com prática complementar exclusiva IMA, RLM sem atalhos CASAN.');

// Curadoria editorial: 38 decisões, gabaritos próprios e cinco complementos IMA rastreáveis.
const curadoria=read('docs/CURADORIA_CASAN_IMA.md').split('## Decisão individual dos 38 itens')[1];
assert(curadoria,'Decisão final de curadoria ausente');
const decisions=[...curadoria.matchAll(/^\| ([a-z0-9-]+) \| ([a-e]) \| (?:Substituir[^|]*|Somente legado|Complemento IMA) \|/gm)];
// Lista de IDs e gabaritos do inventário documental já aceito; não contém enunciados nem banco executável.
const historic=Object.entries({"aocp2025-joinville-q32-ad-v1":"c","aocp2025-joinville-q33-ad-v1":"e","aocp2025-joinville-q31-ad-v1":"c","aocp2025-joinville-q40-ad-v1":"b","aocp2025-joinville-q20-ad-v1":"a","aocp2025-joinville-q48-ad-v1":"c","aocp2025-joinville-q34-ad-v1":"d","aocp2025-joinville-q42-ad-v1":"a","aocp2025-joinville-q2-ad-v1":"a","aocp2025-joinville-q4-ad-v1":"c","aocp2025-joinville-q3-ad-v1":"b","aocp2025-joinville-q6-ad-v1":"b","aocp2025-joinville-q8-ad-v1":"d","aocp2025-joinville-q35-extra-v1":"c","aocp2025-joinville-q36-extra-v1":"c","aocp2025-joinville-q37-extra-v1":"b","aocp2025-joinville-q38-extra-v1":"d","aocp2025-joinville-q39-extra-v1":"a","aocp2025-joinville-q41-extra-v1":"b","aocp2025-joinville-q43-extra-v1":"b","aocp2025-joinville-q44-extra-v1":"a","aocp2025-joinville-q45-extra-v1":"c","aocp2025-joinville-q46-extra-v1":"c","aocp2025-joinville-q47-extra-v1":"d","aocp2025-joinville-q49-extra-v1":"b","aocp2025-joinville-q50-extra-v1":"c","casan-extra-delphi-eventos-v1":"a","casan-extra-delphi-dataset-v1":"b","casan-extra-apf-ali-aie-v1":"b","casan-extra-so-paginacao-v1":"a","casan-extra-soap-wsdl-v1":"b","casan-extra-graphql-campos-v1":"a","casan-extra-plsql-trigger-v1":"b","casan-extra-orm-nmais1-v1":"b","casan-extra-k8s-deployment-v1":"b","casan-extra-rlm-arranjo-v1":"c","casan-extra-pt-concessiva-v1":"b","casan-extra-atu-clima-v1":"c"}).map(([id,correct])=>({id,correct}));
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
const furb26=JSON.parse(read('dados/questionarios/questoes-ima-2026-11-24.json'));
for(const [id,question,correct,section] of [
 ['ima-alg-furb26-q36-modulo-adapt-v1','Questão 36','a','d24-1-2'],
 ['ima-alg-furb26-q38-recursion-adapt-v1','Questão 38','c','d24-1-3']
]){
 const q=furb26.questions.find(x=>x.id===id);
 assert(q&&q.kind==='adaptada'&&q.correct===correct&&q.section_ids.includes(section),'Adaptação FURB ausente/inválida: '+id);
 assert(q.source?.bank==='FURB'&&q.source.year===2026&&q.source.question===question,'Procedência FURB incorreta: '+id);
 assert(/^https:\/\/arquivos\.qconcursos\.com\/prova\/arquivo_prova\/151047\//.test(q.source.url),'Caderno de prova não verificável: '+id);
 assert(/^https:\/\/arquivos\.qconcursos\.com\/prova\/arquivo_gabarito\/151047\//.test(q.source.answer_key_url),'Gabarito de referência não verificável: '+id);
 assert(q.source.url!==q.source.answer_key_url,'Caderno e gabarito devem ser referências distintas: '+id);
 assert(q.source.official_url==='https://concursos.furb.br/informacoes/511/'&&/^https:\/\/anexos\.cdn\.selecao\.net\.br\/uploads\/342\/concursos\/511\/anexos\/[a-f0-9-]+\.zip$/.test(q.source.official_document_url||''),'Referência oficial do concurso não verificável: '+id);
}
console.log('SUCESSO: 38 decisões históricas e cinco complementos IMA conferidos, sem importar resultados.');

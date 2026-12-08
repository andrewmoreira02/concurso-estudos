// Teste sintético da recomendação automática, sem acessar Supabase real ou dados pessoais.
import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { resolve,sep,extname } from 'node:path';

const chrome=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
if(!chrome||!existsSync(chrome))throw Error('Chromium não encontrado');
const root=resolve('.');
const server=createServer(async(req,res)=>{
 try{
   const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
   const file=resolve(root,'.'+path);
   if(!file.startsWith(root+sep)){res.writeHead(403);res.end();return;}
   let data=await readFile(file);
   // Concurso fictício, apenas nesta resposta de teste. O concurso arquivado
   // nunca é reativado; os pesos e os módulos reproduzem o cenário sintético.
   if(path==='/dados/concursos.json'){
     const cfg=JSON.parse(data.toString('utf8'));
     cfg.exams.qa={name:'Concurso sintético',status:'ativo',deadline:'2026-11-22',deadlineLabel:'22/11/2026',total:50,subjects:[['Conhecimentos Específicos (TI)',25],['Português',10],['Raciocínio Lógico-Matemático',7],['Legislação',5],['Atualidades',3]]};
     for(const l of cfg.adaptive_study.lessons)if(l.subjects?.casan)l.subjects.qa=l.subjects.casan;
     cfg.priority_windows.unshift({from:'2026-11-20',through:'2026-11-21',exam:'qa',contest:'Concurso sintético',title:'Fixture sintética',desc:'Teste de recomendações antes da prova.',href:'aulas.html',link:'Abrir aulas',origin:'Fixture local'});
     cfg.practice_policy={exam:'qa',sets:[{id:'engenharia',title:'Requisitos sintéticos',href:'aulas/questoes-fixture.html',question_ids:['qa-req-1','qa-req-2','qa-req-3'],module_by_question:{'qa-req-1':1,'qa-req-2':1,'qa-req-3':2}}]};
     data=Buffer.from(JSON.stringify(cfg),'utf8');
   }
   res.writeHead(200,{'Content-Type':extname(file)==='.js'?'text/javascript':extname(file)==='.css'?'text/css':extname(file)==='.json'?'application/json':'text/html'});
   res.end(data);
 }catch{res.writeHead(404);res.end();}
});
server.listen(0,'127.0.0.1');await once(server,'listening');
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:chrome,headless:true,args:['--no-sandbox']});
const context=await browser.newContext({viewport:{width:390,height:780},isMobile:true,hasTouch:true});
const page=await context.newPage();
let failed=false;
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
await context.addInitScript(()=>{
  const NativeDate=window.Date;
  class TestDate extends NativeDate{
    constructor(...args){if(args.length)super(...args);else super('2026-11-20T14:00:00.000Z');}
    static now(){return new NativeDate('2026-11-20T14:00:00.000Z').getTime();}
  }
  window.Date=TestDate;
  const original=window.setInterval.bind(window);
  window.__adaptiveIntervals=[];
  window.setInterval=(fn,ms,...args)=>{window.__adaptiveIntervals.push(ms);return original(fn,ms,...args);};
  if(localStorage.getItem('__adaptive_seeded__')!=='1'){
    const rlm=[];
    for(const [module,count] of [4,7,9,6,3,7,5].entries()){
       const num=module+1;
       for(let n=1;n<=count;n++)rlm.push('m'+num+'-s'+n);
    }
    localStorage.setItem('concursos_rlm_sections_read_v3',JSON.stringify({format:'concursos-rlm-leitura',version:3,readSections:rlm}));
    localStorage.setItem('__adaptive_seeded__','1');
  }
});
function assert(ok,msg){if(!ok)throw Error(msg);}
async function loaded(expectPanel=false){
 if(expectPanel)await page.locator('#adaptiveRecommendations').waitFor({timeout:16000});
 await page.waitForFunction(()=>window.ConcursoAdaptive?.model()?.lessons?.length>=9,null,{timeout:15000});
}
try{
 await page.goto(base+'/index.html',{waitUntil:'domcontentloaded'});
 await loaded();
 let data=await page.evaluate(()=>window.ConcursoAdaptive.model());
 assert(data.exam==='qa','A prioridade sintética de 20/11 não foi aplicada');
 assert(Math.abs(data.unreadEquivalents-data.lessons.filter(l=>l.weight>0&&l.total>0).reduce((n,l)=>n+1-l.read/l.total,0))<0.01,'Aulas equivalentes não lidas incorretas');
 assert(data.minEquivalents===5,'Meta de 5 aulas equivalentes ausente');
 assert(data.lessons.find(l=>l.id==='administracao-publica-ima')?.total===9,'Administração IMA não está no modelo adaptativo');
 assert(data.lessons.find(l=>l.id==='legislacao-ambiental-ima')?.total===9,'Legislação IMA não foi incluída na fila');
 assert(data.lessons.find(l=>l.id==='administracao-publica-ima')?.weight===0,'Administração IMA não deve competir na prioridade sintética');
 assert(data.lessons.find(l=>l.id==='legislacao-ambiental-ima')?.weight===0,'Legislação IMA não deve competir na prioridade sintética');
 assert(data.lessons.find(l=>l.id==='rlm').read===41,'Progresso 41/71 incorreto');
 assert(data.lessons.find(l=>l.id==='rlm').first.id==='m8-s1','Próxima seção de RLM deveria ser 8.1');
 assert(data.picks[0].title.startsWith('Engenharia'),'Edital TI 25/50 deveria priorizar Engenharia');
 assert(data.subjects[0].weight===25&&data.subjects[0].name==='Conhecimentos Específicos (TI)',
   'Peso TI 25/50 não foi considerado como disciplina única');
 assert(data.lessons.find(l=>l.id==='rlm').studiedCount===7,
   '41 etapas Lido devem completar sete módulos de leitura');
 assert(data.subjects.find(x=>x.name==='Raciocínio Lógico-Matemático').confirmed===7,
   'Sete módulos lidos devem constar na prioridade');
 assert(data.picks[0].description.includes('25/50'),'Justificativa deve usar peso oficial do edital');
 assert(!JSON.stringify(data).includes('"studied":true'),'Não inferir Estudado de Lido');
 assert(await page.locator('#adaptiveRecommendations').count()===0,'Página inicial não deve mostrar caixa redundante Sugestões locais');
 assert((await page.locator('#dynamicFocus').innerText()).includes('Engenharia'),'Próximo foco do painel não foi atualizado');
 assert((await page.locator('#dynamicFocusLink').getAttribute('href')).includes('engenharia-qualidade.html'),'Link do foco no painel não foi atualizado');
 assert(!(await page.evaluate(()=>window.__adaptiveIntervals.includes(3600000))),'A manutenção editorial horária pertence à tarefa do GPT, não ao navegador');
 assert(await page.locator('#adaptiveRecommendations').count()===0,'Bloco redundante continua na página inicial');
 const width=await page.evaluate(()=>document.documentElement.scrollWidth);
 assert(width<=390+2,'Painel adaptativo não é responsivo');
 console.log('OK: painel, pesos do edital, atualização local e 41/71 RLM.');
 
 await page.goto(base+'/planejamento.html',{waitUntil:'domcontentloaded'});
 await loaded();
 assert(await page.locator('#adaptiveRecommendations').count()===0,'Planejamento não deve exibir sugestões locais redundantes');
 await page.waitForFunction(()=>document.getElementById('nextLessonLink')?.href.includes('engenharia-qualidade'),null,{timeout:15000});
 assert((await page.locator('#nextLessonLink').getAttribute('href')).includes('engenharia-qualidade.html'),'Plano não mudou link para sugestão adaptativa');
 const planned=await page.evaluate(()=>localStorage.getItem('ce_plan_done_v1'));
 assert(planned===null,'Recomendação marcou atividade como executada');
 assert(await page.locator('#ceStudyPriority').count()===1,'Falta painel de ordem por peso e estudo');
 assert(await page.locator('#cePrioritySubjects table tbody tr').count()===5,'Matriz de cinco disciplinas não exibida');
 await page.locator('.ce-study-confirm > summary').click();
 assert(await page.locator('#ceStudyModules input[type=checkbox]').count()===0,'Planejamento não deve exigir Estudei');
 await page.evaluate(()=>{
  localStorage.setItem('ce_study_confirmed_v1',JSON.stringify({version:1,confirmed:{'casan:engenharia:1':true}}));
  dispatchEvent(new CustomEvent('concurso:progress-change'));
 });
 let studyState=await page.evaluate(()=>window.ConcursoAdaptive.model());
 assert(studyState.lessons.find(l=>l.id==='engenharia').read===0,'Histórico Estudei não pode criar Lido');
 assert(studyState.lessons.find(l=>l.id==='engenharia').studiedCount===0,'Histórico Estudei não libera questões');
 await page.evaluate(()=>{
  localStorage.setItem('concurso_eng_qualidade_steps_v1',JSON.stringify(['1.1','1.2','1.3','1.4','1.5']));
  dispatchEvent(new CustomEvent('concurso:read-change'));
 });
 await page.waitForFunction(()=>window.ConcursoAdaptive.model()?.lessons.find(l=>l.id==='engenharia')?.studiedCount===1,null,{timeout:15000});
 studyState=await page.evaluate(()=>window.ConcursoAdaptive.model());
 const moduleQuiz=studyState.picks.find(x=>x.type==='quiz'&&x.href.includes('questoes-fixture.html?'));
 assert(moduleQuiz?.href.includes('?de=1&ate=2'),'Após ler só módulo 1, sugerir apenas questões 1–2 de Requisitos');
 assert(await page.evaluate(()=>JSON.parse(localStorage.getItem('ce_study_confirmed_v1')).confirmed['casan:engenharia:1']===true),'Histórico Estudei foi perdido');
 await page.evaluate(()=>{localStorage.removeItem('concurso_eng_qualidade_steps_v1');dispatchEvent(new CustomEvent('concurso:read-change'));});
 console.log('OK: ausência de Estudei, leitura libera questões e histórico permanece intacto.');

 // Regressão: começar Engenharia não deve trocar automaticamente para Banco de Dados zerado.
 await page.evaluate(()=>{
   localStorage.setItem('concurso_eng_qualidade_steps_v1',JSON.stringify(['1.1','1.2','1.3']));
   dispatchEvent(new CustomEvent('concurso:progress-change'));
 });
 await page.waitForFunction(()=>window.ConcursoAdaptive.model()?.lessons.find(l=>l.id==='engenharia')?.read===3 && document.getElementById('nextLessonLink')?.href.includes('#etapa-1-4'),null,{timeout:15000});
 data=await page.evaluate(()=>window.ConcursoAdaptive.model());
 assert(data.picks[0].href.includes('engenharia-qualidade.html#etapa-1-4'),'Engenharia parcialmente lida perdeu prioridade para aula zerada');
 assert(data.lessons.find(l=>l.id==='engenharia').inProgress===true,'Aula iniciada não foi identificada');
 assert(data.picks.find(p=>p.href.includes('banco-dados.html'))?.href !== data.picks[0].href,'Banco de Dados zerado não deve substituir Engenharia em curso');
 await page.goto(base+'/aulas.html',{waitUntil:'domcontentloaded'});
 await loaded();
 assert((await page.locator('#lessonCatalog .catalog-card').first().getAttribute('data-lesson-id'))==='engenharia','Catálogo não preservou Engenharia como aula prioritária');
 assert((await page.locator('#catalogEngContinue').getAttribute('href')).includes('#etapa-1-4'),'Link de retomada perdeu etapa 1.4');
 // A aula inteiramente Lido sai da fila de teoria; avaliação permanece separada.
 await page.evaluate(()=>{
   const counts=[5,6,4,5,3,3,2,3,3,3],full=[];
   counts.forEach((n,m)=>{for(let step=1;step<=n;step++)full.push((m+1)+'.'+step);});
   localStorage.setItem('concurso_eng_qualidade_steps_v1',JSON.stringify(full));
   dispatchEvent(new CustomEvent('concurso:progress-change'));
 });
 await page.waitForFunction(()=>window.ConcursoAdaptive.model()?.lessons.find(l=>l.id==='engenharia')?.read===37,null,{timeout:15000});
 data=await page.evaluate(()=>window.ConcursoAdaptive.model());
 assert(data.lessons.find(l=>l.id==='engenharia').studiedCount===10,'37/37 Lido deve completar dez módulos de leitura');
 assert(data.lessons.find(l=>l.id==='engenharia').first===null,'37/37 Lido não deve recomendar leitura repetida');
 assert(!data.picks.some(p=>p.type==='lesson'&&p.href.includes('engenharia-qualidade.html')),'Aula lida ainda na fila de teoria');
 assert(data.lessons.find(l=>l.id==='engenharia').read===37,'Marcações anteriores foram perdidas');
 await page.evaluate(()=>{
   const data=window.ConcursoAdaptive.model();
   for(const l of data.lessons.filter(l=>l.subject==='Conhecimentos Específicos (TI)'&&l.id!=='engenharia')){
    const read=l.sections_per_module.flatMap((n,m)=>Array.from({length:n},(_,j)=>l.section_prefix+'-'+(m+1)+'-'+(j+1)));
    localStorage.setItem('ce_lesson_read_v1:'+l.id,JSON.stringify({version:1,lesson:l.id,read}));
   }
   dispatchEvent(new CustomEvent('concurso:read-change'));
 });
 await page.waitForFunction(()=>window.ConcursoAdaptive.model()?.subjects.find(x=>x.name==='Conhecimentos Específicos (TI)')?.priority===0,null,{timeout:15000});
 data=await page.evaluate(()=>window.ConcursoAdaptive.model());
 assert(data.subjects[0].name==='Português'&&data.subjects[0].weight===10,'Português deve subir após leitura completa de TI');
 await page.evaluate(()=>{
   for(const id of ['banco-dados','seguranca','algoritmos-oo'])localStorage.removeItem('ce_lesson_read_v1:'+id);
   localStorage.setItem('concurso_eng_qualidade_steps_v1',JSON.stringify(['1.1','1.2','1.3']));
   dispatchEvent(new CustomEvent('concurso:read-change'));
 });
 await page.waitForFunction(()=>window.ConcursoAdaptive.model()?.lessons.find(l=>l.id==='engenharia')?.read===3&&document.getElementById('catalogEngContinue')?.href.includes('#etapa-1-4'),null,{timeout:15000});
 assert(data.lessons.find(l=>l.id==='engenharia').subject==='Conhecimentos Específicos (TI)','Aula foi movida indevidamente entre concursos');
 console.log('OK: leitura completa remove teoria da fila, desmarcar retoma e avaliação continua separada.');
 // O conteúdo da aula não apresenta o painel de sugestões: ele pertence ao painel e ao plano.
 await page.goto(base+'/aulas/rlm.html',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>!!document.querySelector('#ferramentas-da-aula'),null,{timeout:15000});
 assert(await page.locator('#adaptiveRecommendations').count()===0,'Painel local indevido dentro da aula RLM');
 const mark=page.locator('[data-step-read="m8-s1"]');
 await mark.click({force:true});
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('concursos_rlm_sections_read_v3')||'{}').readSections?.includes('m8-s1'),null,{timeout:15000});
 await page.goto(base+'/index.html',{waitUntil:'domcontentloaded'});
 await loaded();
 data=await page.evaluate(()=>window.ConcursoAdaptive.model());
 assert(data.lessons.find(l=>l.id==='rlm').first.id==='m8-s2','Painel não atualizou próxima seção RLM para 8.2 após o Lido');
 console.log('OK: RLM mantém foco só na aula; painel recalcula para 8.2.');

 // Revisão vencida do concurso fictício deve prevalecer sem atribuir pontuação ao IMA.
 await page.evaluate(()=>{
  localStorage.setItem('ce_question_logs_v1',JSON.stringify([{id:'session-123456-abc123',exam:'qa',subject:'ti',topic:'Revisar autenticação de APIs',date:'2026-11-18',valid:5,correct:3,annulled:0,kind:'nao-classificado',source:'autoral'}]));
  dispatchEvent(new CustomEvent('concurso:progress-change'));
 });
 await page.waitForFunction(()=>window.ConcursoAdaptive.model().picks.some(p=>p.type==='review'),null,{timeout:15000});
 data=await page.evaluate(()=>window.ConcursoAdaptive.model());
 assert(data.picks[0].type==='lesson','Faltando dois dias, conteúdo essencial não estudado vem primeiro');
 assert(data.picks.some(p=>p.type==='review'&&p.title.includes('autenticação de APIs')),'Revisão por erro permanece acessível após a teoria');
 assert(data.due.length===1,'A revisão +1 gerada deveria estar vencida em 20/11, não +3 e +7');
 console.log('OK: revisão vencida baseada em erro registrado.');

 for(const lesson of ['engenharia-qualidade.html','portugues-casan-19-11.html']){
  await page.goto(base+'/aulas/'+lesson,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>!!document.querySelector('#ferramentas-da-aula'),null,{timeout:15000});
  assert(await page.locator('#adaptiveRecommendations').count()===0,lesson+' não deve exibir sugestões locais');
 }
 await page.goto(base+'/index.html',{waitUntil:'domcontentloaded'});
 await loaded();
 data=await page.evaluate(()=>window.ConcursoAdaptive.model());
 assert(data.lessons.find(l=>l.id==='engenharia').first.module===1,'Painel perdeu próxima seção de Engenharia');
 assert(data.lessons.find(l=>l.id==='portugues').first.module===1,'Painel perdeu próxima seção de Português');
 // A aba Progresso foi removida sem apagar evidências: URLs antigas redirecionam.
 await page.goto(base+'/progresso.html',{waitUntil:'domcontentloaded'});
 await page.waitForURL('**/aulas.html',{timeout:15000});
 assert((await page.url()).endsWith('/aulas.html'),'O endereço antigo de Progresso não redirecionou para Aulas');
 for(const name of ['index.html','aulas.html','planejamento.html','revisoes.html','conta.html']){
   await page.goto(base+'/'+name,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>document.readyState==='complete',null,{timeout:15000});
   assert(await page.locator('.primary-nav a[href="progresso.html"]').count()===0,name+': menu ainda mostra Progresso');
   assert(await page.locator('#adaptiveRecommendations').count()===0,name+': caixa de Sugestões locais ainda está presente');
 }
 await page.goto(base+'/conta.html',{waitUntil:'domcontentloaded'});
 await page.locator('#backup summary').click();
 assert(await page.locator('#exportButton').count()===1,'Backup geral não foi preservado na Sincronização');
 assert(await page.locator('#importButton').count()===1,'Restauração geral não foi preservada na Sincronização');
 console.log('OK: páginas sem Sugestões locais/Progresso, URL antiga redirecionada, backups preservados.');
 // Estado registrado no site: 71/71 Lido RLM, 11/11 Estudado RLM,
 // 5/37 Lido Engenharia, zero módulos Eng. A sugestão deve iniciar no módulo 2.
 await page.goto(base+'/index.html',{waitUntil:'domcontentloaded'});
 await loaded();
 await page.evaluate(()=>{
  const counts=[4,7,9,6,3,7,5,8,5,7,10],steps=[];
  counts.forEach((n,m)=>{for(let k=1;k<=n;k++)steps.push('m'+(m+1)+'-s'+k);});
  localStorage.setItem('concursos_rlm_sections_read_v3',JSON.stringify({version:3,readSections:steps}));
  localStorage.setItem('concurso_eng_qualidade_steps_v1',JSON.stringify(['1.1','1.2','1.3','1.4','1.5']));
  localStorage.setItem('ce_study_confirmed_v1',JSON.stringify({version:1,confirmed:Object.fromEntries(Array.from({length:11},(_,i)=>['casan:rlm:'+(i+1),true]))}));
  localStorage.removeItem('ce_question_logs_v1');
  dispatchEvent(new CustomEvent('concurso:progress-change'));
 });
 await page.waitForFunction(()=>{
  const m=window.ConcursoAdaptive?.model();
  return m?.lessons.find(l=>l.id==='rlm')?.read===71 &&
   m?.lessons.find(l=>l.id==='engenharia')?.read===5 &&
   m?.picks?.[0]?.href==='aulas/engenharia-qualidade.html#sec2';
 },{timeout:16000});
 data=await page.evaluate(()=>window.ConcursoAdaptive.model());
 assert(data.lessons.find(l=>l.id==='rlm').studiedCount===11,'RLM integralmente lido não entrou no modelo');
 assert(data.lessons.find(l=>l.id==='engenharia').studiedCount===1,'Engenharia deve ter o primeiro módulo integralmente lido');
 assert(data.picks[0].title.includes('Engenharia')&&data.picks[0].href.endsWith('#sec2'),
  'Recomendação não abriu a apresentação de Engenharia 2 antes de 2.1');
 await page.goto(base+'/aulas.html',{waitUntil:'domcontentloaded'});
 await loaded();
 assert((await page.locator('#catalogEngContinue').getAttribute('href')).includes('#sec2'),
  'Catálogo pulou apresentação do módulo 2 de Engenharia');
 console.log('OK: 71 Lido RLM, 5 Lido Engenharia => Engenharia módulo 2 desde a introdução.');

 // Cenário IMA isolado: os bancos exclusivamente CASAN podem estar ausentes.
 const imaContext=await browser.newContext({viewport:{width:390,height:780}});
 try{
  await imaContext.addInitScript(()=>{
   const NativeDate=window.Date;
   class ImaDate extends NativeDate{constructor(...args){super(...(args.length?args:['2026-12-07T14:00:00Z']));}static now(){return new NativeDate('2026-12-07T14:00:00Z').getTime();}}
   window.Date=ImaDate;
  });
  const legacyRequests=[];
  await imaContext.route(/\/dados\/(?:questoes-casan-aocp|blocos-questoes-casan|questoes-casan-extra)\.json(?:\?.*)?$/,route=>{legacyRequests.push(route.request().url());return route.fulfill({status:404,body:'Banco histórico ausente'});});
  const imaPage=await imaContext.newPage();
  for(const path of ['index.html','aulas.html']){
   await imaPage.goto(base+'/'+path,{waitUntil:'domcontentloaded'});
   await imaPage.waitForFunction(()=>window.ConcursoAdaptive?.model()?.exam==='ima'&&window.ConcursoAdaptive.model().picks.length>0,{timeout:20000});
   assert(legacyRequests.length===0,path+': recomendação IMA requisitou banco CASAN');
  }
  console.log('OK: recomendações IMA independentes dos três bancos CASAN.');
 }finally{await imaContext.close();}
 assert(errors.length===0,'Erros JS: '+errors.join('; '));
 console.log('SUCESSO: recomendações apenas no painel e plano, aulas sem banner, revisão e mobile, sem dados privados.');
}catch(e){failed=true;console.error(e);}
finally{await context.close();await browser.close();await new Promise(done=>server.close(done));}
if(failed)process.exitCode=1;

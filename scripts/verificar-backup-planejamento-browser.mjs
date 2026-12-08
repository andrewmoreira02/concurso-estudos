// Teste de interface com storage sintético, sem conexão externa ou conta real.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {existsSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {resolve,sep,extname} from 'node:path';
const root=resolve('.'),chrome=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);assert(chrome);
const server=createServer((req,res)=>{try{const u=new URL(req.url,'http://127.0.0.1'),file=resolve(root,'.'+decodeURIComponent(u.pathname));assert(file.startsWith(root+sep));const bytes=readFileSync(file);res.writeHead(200,{'Content-Type':({'.js':'text/javascript','.json':'application/json','.css':'text/css','.html':'text/html','.svg':'image/svg+xml'}[extname(file)]||'application/octet-stream')+'; charset=utf-8','Cache-Control':'no-store'});res.end(bytes);}catch{res.writeHead(404);res.end();}});
server.listen(0,'127.0.0.1');await once(server,'listening');const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:chrome,args:['--no-sandbox']});
const context=await browser.newContext({viewport:{width:390,height:800},acceptDownloads:true});
await context.route('**/*',route=>route.request().url().startsWith(base+'/')?route.continue():route.abort());
await context.addInitScript(()=>{const Original=Date,fixed='2026-12-07T14:00:00Z';window.Date=class extends Original{constructor(...args){super(...(args.length?args:[fixed]));}static now(){return new Original(fixed).valueOf();}};});
const page=await context.newPage(),errors=[],results=[];page.on('pageerror',e=>errors.push(e.message));
const id='session-12345-abcdef',annId='session-12346-abcdef',lesson='ima-2026-11-24';
const log={id,exam:'ima',subject:'ti',topic:'Sessão sintética',date:'2026-12-02',valid:2,correct:1,annulled:0,kind:'nao-classificado',source:'Teste',questionIds:['ima-d1-q1','ima-d1-q2'],wrongQuestionIds:['ima-d1-q1'],errorKinds:{'ima-d1-q1':'conceitual'}};
const ann={...log,id:annId,subject:'rlm',valid:0,correct:0,annulled:1,questionIds:['synthetic-annulled'],wrongQuestionIds:[],errorKinds:{}};
const series={signature:'synthetic',observations:[{date:'2026-12-02',count:15}]};
const fixture={'concurso_rlm_steps_v1':['1.1'],'rlm_shared_done_v1':['m2'],'ce_available_days_v1':[0,2],'ce_available_minutes_v1':60,'ce_question_logs_v1':[log,ann],'ce_review_done_v1':{[id+'-5']:true},'ce_plan_done_v1':{'2026-12-07::synthetic':true},['ce_lesson_read_v1:'+lesson]:{version:1,lesson,read:['d1-1-1']},'ce_curriculum_pace_reading_observations_v2:ima':series};
const open=async path=>{await page.goto(base+'/'+path,{waitUntil:'domcontentloaded'});};
const storage=async key=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)||'null'),key);
async function importBackup(data,accept=true){
 await page.locator('#backup').evaluate(d=>d.open=true);
 const dialog=page.waitForEvent('dialog');
 const action=page.locator('#importFile').setInputFiles({name:'synthetic.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
 const d=await dialog;if(accept){const nav=page.waitForEvent('framenavigated');await d.accept();await action;await nav;await page.waitForLoadState('domcontentloaded');}else{await d.dismiss();await action;}
}
mkdirSync('artifacts/backup-planning',{recursive:true});
try{
 await open('conta.html');
 await page.evaluate(data=>{for(const [k,v] of Object.entries(data))localStorage.setItem(k,JSON.stringify(v));localStorage.setItem('ce_next_read_v1:ima-2026-11-24','false');},fixture);
 await page.locator('#backup').evaluate(d=>d.open=true);
 const downloaded=page.waitForEvent('download');await page.locator('#exportButton').click();const dl=await downloaded;const backup=JSON.parse(readFileSync(await dl.path(),'utf8'));
 assert.equal(backup.version,8);assert.equal(backup.extraLocal['ce_available_minutes_v1'],60);assert.equal(backup.extraLocal['ce_next_read_v1:'+lesson],'false');assert.deepEqual(backup.extraLocal['ce_curriculum_pace_reading_observations_v2:ima'],series);assert.deepEqual(backup.site.questionLogs,[log,ann]);assert(!Object.keys(backup.extraLocal).some(k=>/pair|token|secret/i.test(k)));results.push('Exportação v8 com registros sintéticos e sem credenciais');
 await page.evaluate(()=>localStorage.clear());await importBackup(backup);
 assert.deepEqual(await storage('ce_question_logs_v1'),[log,ann]);assert.equal((await storage('ce_review_done_v1'))[id+'-5'],true);assert.equal(await storage('ce_available_minutes_v1'),60);assert.equal(await page.evaluate(k=>localStorage.getItem(k),'ce_next_read_v1:'+lesson),'false');assert.deepEqual((await storage('ce_lesson_read_v1:'+lesson)).read,['d1-1-1']);results.push('Restauração v8 e intervalos personalizados');
 for(let version=1;version<=7;version++){
  const old={...backup,version,rlm:{readSubsections:['1.2'],readModules:['m3']}};delete old.extraLocal;
  await importBackup(old);const r=await storage('concursos_rlm_sections_read_v3');assert.deepEqual(r.readSections,['m1-s2']);assert(r.legacyModules.includes('m3'));assert(!r.readSections.includes('m3-s1'));assert.equal(await storage('ce_available_minutes_v1'),60);
 }
 results.push('Importações v1–v7 preservam preferências ausentes e não convertem módulos legados em Lido');
 const before=await storage('ce_question_logs_v1');await importBackup({...backup,site:{...backup.site,questionLogs:[],reviewDone:{}}},false);assert.deepEqual(await storage('ce_question_logs_v1'),before);
 await page.locator('#importFile').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"format":"invalido"}')});await page.locator('#saveState').filter({hasText:'Não foi possível restaurar'}).waitFor();assert.deepEqual(await storage('ce_question_logs_v1'),before);results.push('Cancelamento e arquivo inválido não alteram sessões');
 await open('planejamento.html');const proposal=page.getByRole('region',{name:'Proposta adaptativa por capacidade'});await proposal.locator('article').first().waitFor({timeout:30000});assert.equal(await proposal.locator('article').count(),2);const headings=await proposal.locator('article h3').allTextContents();assert(headings.every(h=>/\/60 min/.test(h)));assert((await proposal.locator('article').first().innerText()).includes('Revisão'));assert((await page.getByRole('region',{name:'Revisões prioritárias na semana'}).innerText()).includes('Sessão sintética'));assert.deepEqual(await storage('ce_question_logs_v1'),before);await proposal.screenshot({path:'artifacts/backup-planning/agenda-390.png'});results.push('Agenda semanal respeita dois dias e 60 minutos; revisão antes de teoria; sem avaliação automática');
 await open('revisoes.html');const history=page.locator('#ce-error-history');await history.locator('details').first().waitFor({timeout:30000});await history.locator('summary').first().click();const select=history.locator('select').first();assert.equal(await select.inputValue(),'conceitual');await select.selectOption('atencao');assert.equal((await storage('ce_question_logs_v1')).find(s=>s.id===id).errorKinds['ima-d1-q1'],'atencao');await history.locator('select').first().selectOption('nao-classificado');assert.equal((await storage('ce_question_logs_v1')).find(s=>s.id===id).errorKinds['ima-d1-q1'],undefined);results.push('Classificação de erro histórico editável e reversível');
 // Registro de concurso encerrado permanece íntegro, mas não gera revisão ativa.
 const archived={...log,id:'session-12347-abcdef',exam:'casan',topic:'Histórico CASAN sintético',questionIds:['archived-test'],wrongQuestionIds:['archived-test'],errorKinds:{}};
 await page.evaluate(x=>{const k='ce_question_logs_v1',logs=JSON.parse(localStorage.getItem(k));logs.push(x);localStorage.setItem(k,JSON.stringify(logs));},archived);
 const archivedBefore=await storage('ce_question_logs_v1');
 await open('revisoes.html');await page.locator('#reviewAutoList .ce-auto-review-item').first().waitFor({timeout:30000});
 assert(!(await page.locator('#reviewAutoList').innerText()).includes(archived.topic),'Revisão automática de concurso arquivado');
 assert(!(await page.locator('#reviewQueue').count())||!(await page.locator('#reviewQueue').innerText()).includes(archived.topic));
 assert.equal(await page.locator('#practiceExam option[value="casan"]').count(),0);
 assert.deepEqual(await storage('ce_question_logs_v1'),archivedBefore,'Histórico arquivado alterado');
 // Chromium rejeita a navegação de documento 404 vazio; consultar a resposta HTTP diretamente.
 const gone=await context.request.get(base+'/aulas/questoes-casan-21-11.html',{failOnStatusCode:false});assert.equal(gone.status(),404,'Questionário exclusivo ainda existe');assert(!((await gone.text()).includes('data-ce-quiz')),'Resposta de recurso retirado ainda contém quiz');
 assert.deepEqual(await storage('ce_question_logs_v1'),archivedBefore);
 results.push('Sessões arquivadas preservadas sem novas revisões ou questionários CASAN ativos');
 // As aulas mistas aparecem uma vez por filtro aplicável; nenhuma leitura é concedida.
 await open('aulas.html');
 for(const [category,ids] of [['portugues',['ima-2026-11-29']],['rlm',['ima-2026-11-29','ima-2027-01-20']],['tecnologia',['ima-2027-01-20']],['legislacao',['ima-2027-01-20']],['administracao',['ima-2026-11-27','administracao-publica-ima']]]){
  await page.locator('[data-filter="'+category+'"]').click();
  for(const id of ids)assert(await page.locator('[data-lesson-id="'+id+'"]').isVisible(),category+' não mostra '+id);
 }
 results.push('Filtros multidisciplinares e Administração Pública conferidos no navegador');
 await open('planejamento.html');
 await page.waitForFunction(()=>window.ConcursoAdaptive?.model()?.subjects?.find(s=>s.name==='Português')?.topics?.includes('ima-2026-11-29'),null,{timeout:30000});
 const beforeMixed=await page.evaluate(()=>window.ConcursoAdaptive.model().subjects.map(s=>({name:s.name,read:s.totalRead,total:s.totalSections,topics:s.topics})));
 await page.evaluate(()=>localStorage.setItem('ce_lesson_read_v1:ima-2027-01-20',JSON.stringify({version:1,lesson:'ima-2027-01-20',read:['d43-1-2']})));
 const afterMixed=await page.evaluate(()=>window.ConcursoAdaptive.model().subjects.map(s=>({name:s.name,read:s.totalRead,total:s.totalSections,topics:s.topics})));
 for(const x of beforeMixed){const after=afterMixed.find(s=>s.name===x.name);assert.equal(after.read-x.read,x.name==='Raciocínio Lógico-Matemático'?1:0,'Crédito cruzado em '+x.name);assert.equal(after.total,x.total);}
 await page.evaluate(()=>localStorage.removeItem('ce_lesson_read_v1:ima-2027-01-20'));
 results.push('Subseção mista registrada apenas na disciplina do grupo curricular');
 // Novo concurso exclusivamente na resposta de rede deste teste. Não modificar dados oficiais.
 await context.route('**/dados/concursos.json',async route=>{const file=JSON.parse(readFileSync('dados/concursos.json','utf8'));file.exams.sintetico={name:'Concurso Sintético',deadline:'2027-05-01',deadlineLabel:'Teste',total:1,subjects:[['Tecnologia da Informação',1]]};file.adaptive_study.lessons.find(l=>l.id==='engenharia').subjects.sintetico='Tecnologia da Informação';file.priority_windows.unshift({exam:'sintetico',from:'2026-12-07',through:'2026-12-07',contest:'Sintético',title:'Teste',desc:'Teste',origin:'Fixture',href:'aulas.html',link:'Teste'});await route.fulfill({json:file});});
 await open('aulas.html');const synthetic=page.locator('[data-filter="sintetico"]');await synthetic.waitFor({timeout:15000});await synthetic.click();assert(await page.locator('[data-lesson-id="engenharia"]').isVisible());assert(!(await page.locator('[data-lesson-id="ima-2026-11-24"]').isVisible()));assert.equal(await page.locator('[data-filter="casan"]').count(),0,'Concurso arquivado recriado no filtro');await page.locator('[data-filter="ima"]').click();assert(await page.locator('[data-lesson-id="engenharia"]').isVisible());assert(await page.locator('[data-lesson-id="portugues"]').isVisible());results.push('Novo concurso via JSON, materiais compartilhados no IMA e filtro arquivado ausente');
 assert.deepEqual(errors,[],'Erros JS');console.log('SUCESSO '+JSON.stringify(results));writeFileSync('artifacts/backup-planning/results.json',JSON.stringify({results,errors},null,2));
}finally{await context.close();await browser.close();server.closeAllConnections?.();await new Promise(ok=>server.close(ok));}

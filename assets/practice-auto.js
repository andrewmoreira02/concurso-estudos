/* Questões completas diretamente no site, com procedência da banca e ano por item.
 * O banco autoral é reserva para lacunas; resultados ficam locais/privados.
 * Não presumir que ver a pergunta, clicar em Revisar ou abrir a página realizou a revisão.
 */
(() => {
'use strict';
const root=location.pathname.includes('/aulas/')?'../':'';
const BANK=root+'dados/questoes.json',REAL=root+'dados/questoes-reais.json',ADAPTED=root+'dados/questoes-adaptadas.json',AOCP=root+'dados/questoes-casan-aocp.json',CONFIG=root+'dados/concursos.json';
const TOPIC_SETS=root+'dados/blocos-questoes-casan.json',EXTRA=root+'dados/questoes-casan-extra.json';
const LOG_KEY='ce_question_logs_v1',DONE_KEY='ce_review_done_v1';
const subjects={ti:'Conhecimentos Específicos (TI)',portugues:'Português',rlm:'Raciocínio Lógico-Matemático',legislacao:'Legislação',atualidades:'Atualidades',adm:'Administração Pública'};
const addDays=(iso,n)=>{const date=new Date(iso+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+n);return date.toISOString().slice(0,10);};
const today=()=>{
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const p=k=>parts.find(x=>x.type===k)?.value;return p('year')+'-'+p('month')+'-'+p('day');
};
const parse=(key,fallback)=>{try{const x=JSON.parse(localStorage.getItem(key)||'null');return x??fallback;}catch{return fallback;}};
const el=(name,text,className)=>{const e=document.createElement(name);if(text!==undefined)e.textContent=text;if(className)e.className=className;return e;};
const norm=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let bank=null,config=null,casanLoad=null,reviewOpenSequence=0;
const activeExam=id=>!!config?.exams?.[id]&&!['arquivado','concluído','concluido'].includes(config.exams[id].status);
function validQuestion(q){
 return q&&typeof q.id==='string'&&/^[a-z0-9-]{3,60}$/.test(q.id)&&
 ['ti','portugues','rlm','legislacao','atualidades','adm'].includes(q.subject)&&
 q.options&&['a','b','c','d'].every(k=>typeof q.options[k]==='string'&&q.options[k].length>=1)&&
 ['a','b','c','d'].includes(q.correct)&&typeof q.prompt==='string'&&q.prompt.length>10&&
 typeof q.explanation==='string'&&q.explanation.length>10&&Array.isArray(q.exams);
}
function validReal(q){
 return q&&q.kind==='real-original-pdf'&&/^[a-z0-9-]{3,60}$/.test(q.id||'')&&
 ['ti','portugues','rlm','legislacao','atualidades','adm'].includes(q.subject)&&
 /^[a-e]$/.test(q.correct||'')&&typeof q.prompt==='string'&&q.prompt.length>10&&
 typeof q.explanation==='string'&&q.explanation.length>15&&Array.isArray(q.exams)&&
 q.source&&q.source.bank==='FURB'&&q.source.year===2023&&
 Number.isInteger(q.source.question_number)&&q.source.question_number>=1&&q.source.question_number<=40&&
 Number.isInteger(q.source.printed_page)&&q.source.printed_page>=1&&
 /^https:\/\/arquivos\.qconcursos\.com\/prova\//.test(q.source.paper_url||'')&&
 /^https:\/\/anexos\.cdn\.selecao\.net\.br\//.test(q.source.answer_key_url||'');
}
function validAdapted(q){
 return q&&q.kind==='adaptada'&&/^[a-z0-9-]{3,60}$/.test(q.id||'')&&
 typeof q.origin_id==='string'&&/^[a-z0-9-]{3,60}$/.test(q.origin_id)&&
 /^[a-e]$/.test(q.correct||'')&&
 q.options&&['a','b','c','d','e'].every(k=>typeof q.options[k]==='string'&&q.options[k].trim().length>=1)&&
 new Set(Object.values(q.options)).size===5&&
 typeof q.prompt==='string'&&q.prompt.length>=35&&typeof q.explanation==='string'&&q.explanation.length>15&&
 typeof q.whyWrong==='string'&&q.whyWrong.length>15;
}
function validAocp(q){
 return validAdapted(q)&&q.source?.bank==='Instituto AOCP'&&q.source?.year===2025&&
  /^[A-E]$/.test(q.source.original_correct||'')&&Array.isArray(q.exams)&&q.exams.includes('casan')&&
  Number.isInteger(q.source.question_number)&&q.source.question_number>=1&&q.source.question_number<=50&&
  typeof q.source.paper_url==='string'&&q.source.paper_url.startsWith('https://arquivos.qconcursos.com/prova/')&&
  typeof q.source.answer_key_url==='string'&&q.source.answer_key_url.startsWith('https://arquivos.qconcursos.com/prova/');
}
// A prática IMA não depende dos arquivos exclusivos de outros concursos.
async function load(){
 const [r1,r2,r3,r4]=await Promise.all([BANK,REAL,ADAPTED,CONFIG].map(url=>fetch(url,{cache:'no-store'})));
 if(!r1.ok||!r2.ok||!r3.ok||!r4.ok)throw Error('Banco de questões ou calendário indisponível.');
 const reserve=await r1.json(),original=await r2.json(),adapted=await r3.json(),calendar=await r4.json();
 if(reserve.schema_version!==1||!Array.isArray(reserve.questions)||!reserve.questions.every(validQuestion))throw Error('Banco de reserva inválido.');
 if(original.schema_version!==1||!Array.isArray(original.questions)||!original.questions.every(validReal))throw Error('Referências de provas reais inválidas.');
 if(adapted.schema_version!==1||!Array.isArray(adapted.questions)||!adapted.questions.every(validAdapted))throw Error('Questões adaptadas incompletas ou sem alternativas.');
 const origins=new Map(original.questions.map(q=>[q.id,q]));
 const adaptations=adapted.questions.map(q=>{
   const orig=origins.get(q.origin_id);
   if(!orig||orig.subject!==q.subject)throw Error('Questão adaptada sem fonte identificada: '+q.id);
   return {...q,source:orig.source,exams:orig.exams,saturday:orig.saturday};
 });
 const all=[...adaptations,...reserve.questions];
 let imaMicroUnits=[];
 if(document.querySelector('[data-ce-practice="ima-micro"]')){
   const [rUnits,rQuestions]=await Promise.all([
     fetch(root+'dados/microaulas-ima.json',{cache:'no-store'}),
     fetch(root+'dados/questoes-ima-micro.json',{cache:'no-store'})
   ]);
   if(!rUnits.ok||!rQuestions.ok)throw Error('Trilha IMA ou banco de microaulas indisponível');
   const microCatalog=await rUnits.json(),microReserve=await rQuestions.json();
   if(microCatalog.schema_version!==1||microCatalog.exam!=='ima'||!Array.isArray(microCatalog.units)||microCatalog.units.length!==25||
      microReserve.schema_version!==1||microReserve.exam!=='ima'||!Array.isArray(microReserve.questions)||
      microReserve.questions.length<50||!microReserve.questions.every(q=>q.kind==='autoral'&&validQuestion(q)&&q.exams.includes('ima')))
     throw Error('Reserva IMA de 25 microaulas ou questões incompleta');
   const specific=imaSpecificItems(all);
   // O primeiro item FURB específico já pertence à lista original de adaptações.
   // Somente acrescentar os demais itens novos, sem duplicar IDs nem perder a fonte.
   const existingIds=new Set(all.map(q=>q.id));
   for(const item of specific)if(!existingIds.has(item.id)){all.push(item);existingIds.add(item.id);}
   all.push(...microReserve.questions);
   const byId=new Map(all.map(q=>[q.id,q]));
   for(const u of microCatalog.units){
     if(!/^ima-[a-z0-9-]+$/.test(u.id)||!Array.isArray(u.question_ids)||
       u.question_ids.length<3||u.question_ids.length>5||
       new Set(u.question_ids).size!==u.question_ids.length||
       !u.question_ids.every(id=>byId.has(id)&&byId.get(id).annulled!==true&&byId.get(id).exams.includes('ima')&&
        (byId.get(id).subject===u.subject)))
       throw Error('Conjunto de microaula IMA com questão inválida: '+u.id);
   }
   imaMicroUnits=microCatalog.units;
 }
 const ids=all.map(q=>q.id);
 if(ids.length!==new Set(ids).size)throw Error('IDs repetidos nos exercícios.');
 bank={...reserve,questions:all,sets:[],imaMicroUnits};
 config=calendar;return bank;
}
// Compatibilidade transitória: somente acessos explícitos ao legado.
async function loadCasanBanks(){
 if(casanLoad)return casanLoad;
 casanLoad=(async()=>{
  const [rA,rS,rE]=await Promise.all([AOCP,TOPIC_SETS,EXTRA].map(url=>fetch(url,{cache:'no-store'})));
  if(!rA.ok||!rS.ok||!rE.ok)throw Error('Bancos históricos CASAN indisponíveis.');
  const aocp=await rA.json(),sets=await rS.json(),extra=await rE.json();
 if(aocp.schema_version!==1||!Array.isArray(aocp.questions)||aocp.questions.length!==13||!aocp.questions.every(validAocp))throw Error('Questões AOCP incompletas ou sem alternativas/fontes.');
 if(extra.schema_version!==1||!Array.isArray(extra.questions)||extra.questions.length!==25||
   extra.questions.filter(q=>q.kind==='adaptada').length!==13||
   !extra.questions.every(q=>q.kind==='adaptada'?validAocp(q):(q.kind==='autoral'&&validQuestion(q)&&q.exams.includes('casan'))))
  throw Error('Reserva extra CASAN incompleta ou sem fontes/alternativas.');
 const all=[...aocp.questions,...bank.questions,...extra.questions];
 const ids=all.map(q=>q.id);
 if(ids.length!==new Set(ids).size)throw Error('IDs repetidos nos exercícios.');
 if(sets.schema_version!==1||sets.exam!=='casan'||sets.min_ready_pages<5||
   !Array.isArray(sets.sets)||sets.sets.length<sets.min_ready_pages||
   new Set(sets.sets.map(s=>s.id)).size!==sets.sets.length)
  throw Error('Banco CASAN exige pelo menos cinco blocos distintos de questões prontos.');
 for(const set of sets.sets){
  if(!/^[a-z0-9-]+$/.test(set.id)||!Array.isArray(set.question_ids)||set.question_ids.length<3||
    new Set(set.question_ids).size!==set.question_ids.length)
   throw Error('Bloco de questões incompleto: '+set.id);
  for(const id of set.question_ids){
   const q=all.find(x=>x.id===id);
   if(!q||!q.exams.includes('casan')||(q.kind==='adaptada'&&q.source?.bank!=='Instituto AOCP'))
    throw Error('Questão do bloco CASAN sem origem AOCP ou conteúdo: '+id);
  }
 }
 bank={...bank,questions:all,sets:sets.sets};
 return bank;
 })().catch(error=>{casanLoad=null;throw error;});
 return casanLoad;
}
function questionElement(q,index){
 const f=el('fieldset');f.dataset.ceQuestion=q.id;f.dataset.correct=q.correct;f.dataset.ceSubject=q.subject;if(q.annulled===true)f.dataset.annulled='true';
 const adapted=q.kind==='adaptada';
 const legend=el('legend','Questão '+(index+1)+' · '+(subjects[q.subject]||q.subject)+' — '+q.prompt);
 f.append(legend);
 if(q.generated){
   const source=el('p',q.kind==='autoral'?'Questão autoral de reserva.':q.kind+' · '+q.source.bank+' · '+q.source.year+' · '+q.source.role+' · '+q.source.question);
   if(q.source?.url){const a=el('a',' Fonte');a.href=q.source.url;a.rel='noopener noreferrer';a.target='_blank';source.append(a);}
   if(q.source?.answer_key_url){const a=el('a',' Gabarito oficial');a.href=q.source.answer_key_url;a.rel='noopener noreferrer';a.target='_blank';source.append(a);}
   f.append(source);
 }else if(adapted){
   const source=el('div','','ce-original-source');
   source.append(el('strong','Adaptação de tema de prova '+q.source.bank+' '+q.source.year+' · '+(q.source.role||'Analista de Sistemas')+' · questão '+q.source.question_number));
   source.append(el('p','Questão adaptada, com enunciado e todas as alternativas nesta página. O gabarito desta versão foi conferido separadamente e não é a letra obrigatoriamente igual à prova histórica.'));
   // A fonte é opcional; ler o PDF original não é necessário para responder.
   const refs=el('p','','ce-source-links');
   for(const [label,url] of [['Caderno original',q.source?.paper_url],['Gabarito original',q.source?.answer_key_url]]){
    if(typeof url==='string'&&/^https:\/\/(arquivos\.qconcursos\.com|anexos\.cdn\.selecao\.net\.br)\//.test(url)){
     const link=el('a',label);link.href=url;link.target='_blank';link.rel='noopener noreferrer';
     if(refs.childNodes.length)refs.append(document.createTextNode(' · '));refs.append(link);
    }
   }
   if(refs.childNodes.length)source.append(refs);
   f.append(source);
 }else f.append(el('p','Questão autoral de reserva, com enunciado e alternativas completos.'));
 for(const k of q.generated?Object.keys(q.options).sort():adapted?['a','b','c','d','e']:['a','b','c','d']){
   const label=el('label');
   const input=document.createElement('input');input.type='radio';input.name=q.id;input.value=k;input.required=q.annulled!==true;input.disabled=q.annulled===true;
   label.append(input,el('span',k.toUpperCase()+'. '+q.options[k]));f.append(label);
 }
 const note=el('p',q.explanation);note.hidden=true;note.dataset.ceExplanation='';f.append(note);
 const wrong=el('p','Alternativas incorretas: '+(q.whyWrong||''));
 wrong.hidden=true;wrong.dataset.ceDistractors='';f.append(wrong);
 return f;
}
function buildForm(items,exam,topic,source,reviewId=null,startIndex=0){
 const form=el('form','', 'ce-practice-form');
 form.dataset.ceQuiz='';
 form.dataset.exam=exam;
 form.dataset.subject=new Set(items.map(x=>x.subject)).size>1?'mixed':items[0].subject;
 form.dataset.topic=topic.slice(0,100);
 form.dataset.source=source.slice(0,240);
 if(reviewId)form.dataset.reviewId=reviewId;
 for(const [i,q] of items.entries())form.append(questionElement(q,i+startIndex));
 const button=el('button',reviewId?'Enviar respostas da revisão':'Enviar todas as respostas e corrigir');
 button.type='submit';form.append(button);
 const feedback=el('div');feedback.dataset.ceFeedback='';feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');form.append(feedback);
 return form;
}
// Os itens específicos FURB ficam separados do simulado IMA compartilhado.
// Preservam a procedência original e têm gabaritos PRÓPRIOS de adaptação.
function imaSpecificItems(availableQuestions=bank?.questions||[]){
 const raw=window.ConcursoCobrancaData;
 if(!raw||!raw.sources||!raw.cases)throw Error('Questões FURB específicas indisponíveis.');
 const items=[];
 const uniqueTi=availableQuestions.find(q=>q.id==='furb2023-as-q31-ad-v1');
 if(!uniqueTi)throw Error('FURB 2023 questão 31 não catalogada.');
 items.push(uniqueTi);
 for(const [lesson,subject] of [['administracao-publica-ima','adm'],['legislacao-ambiental-ima','legislacao']]){
  for(const row of raw.cases[lesson]||[]){
   const source=raw.sources[row.src];
   if(!source||source.bank!=='FURB'||!row.origKey||row.options?.length!==5||!(row.answer>=0&&row.answer<5))
    throw Error('Referência FURB incompleta: '+row.src+' '+row.n);
   const id=('ima-esp-'+row.src+'-'+row.n+'-'+subject).toLowerCase();
   items.push({
    id,kind:'adaptada',subject,tag:subject,exams:['ima'],
    prompt:row.prompt,
    options:Object.fromEntries(row.options.map((t,i)=>['abcde'[i],t])),
    correct:'abcde'[row.answer],
    explanation:row.explain,
    whyWrong:row.whyWrong,
    source:{
      bank:'FURB',year:source.year,role:source.exam,question_number:row.n,
      paper_url:source.pdf,answer_key_url:source.key,
      original_final_answer:row.origKey
    }
   });
  }
 }
 if(items.length!==9||new Set(items.map(x=>x.id)).size!==9||
    items.filter(x=>x.subject==='ti').length!==1||
    items.filter(x=>x.subject==='adm').length!==5||
    items.filter(x=>x.subject==='legislacao').length!==3)
  throw Error('Banco IMA específico incompleto (esperado 1 TI, 5 Administração e 3 Ambiental).');
 return items;
}

async function renderPractice(){
 const stage=document.querySelector('[data-ce-practice]');
 if(!stage)return;
 const type=stage.dataset.cePractice;
 let items=[],topic='',label='',exam='casan',startIndex=0;
 if(type==='saturday'){
   exam='casan';
   // 13 adaptações de itens AOCP 2025 + 2 autorais em áreas não cobertas nesta prova de TI.
   items=bank.questions.filter(q=>q.kind==='adaptada'&&q.source?.bank==='Instituto AOCP'&&q.saturday===true&&q.exams.includes('casan'));
   for(const subject of ['legislacao','atualidades']){
     const reserve=bank.questions.find(q=>q.kind!=='adaptada'&&q.saturday===true&&q.subject===subject&&q.exams.includes('casan'));
     if(reserve)items.push(reserve);
   }
   if(items.length!==15||items.filter(q=>q.kind==='adaptada').length!==13)throw Error('Simulado CASAN: esperadas 13 adaptações AOCP e 2 questões autorais.');
   topic='Simulado CASAN 21/11';
 }else if(type==='topic'){
   exam='casan';
   const id=stage.dataset.ceTopicSet;
   const set=bank.sets.find(x=>x.id===id);
   if(!set)throw Error('Conjunto de questões CASAN não identificado.');
   const byId=new Map(bank.questions.map(q=>[q.id,q]));
   items=set.question_ids.map(id=>byId.get(id));
   if(items.some(q=>!q))throw Error('Bloco de questões incompleto: '+id);
   topic='CASAN · '+set.title;
 }else if(type==='ima-micro'){
   exam='ima';
   const id=new URLSearchParams(location.search).get('u');
   const unit=bank.imaMicroUnits?.find(x=>x.id===id);
   if(!unit)throw Error('Microaula IMA não identificada. Escolha uma das 25 unidades no catálogo.');
   const byId=new Map(bank.questions.map(q=>[q.id,q]));
   items=unit.question_ids.map(qid=>byId.get(qid));
   if(items.some(q=>!q))throw Error('Questões da microaula não disponíveis.');
   topic='IMA · '+unit.title;
 }else if(type==='ima'){
   exam='ima';
   const quotas={ti:8,portugues:2,rlm:2};
   for(const [subject,count] of Object.entries(quotas))
     items.push(...bank.questions.filter(q=>q.kind==='adaptada'&&q.exams.includes('ima')&&q.subject===subject).slice(0,count));
   topic='Treino IMA — conteúdos compartilhados';
 }else if(type==='ima-especificas'){
   exam='ima';items=imaSpecificItems();
   topic='Treino IMA — Administração Pública, Legislação Ambiental e TI';
 }else return;
 // Abrir ?de=1&ate=10 exibe SOMENTE os dez itens solicitados.
 // Não usar fallback para o banco inteiro quando a faixa for inválida.
 const query=new URLSearchParams(location.search);
 if(['topic','saturday','ima','ima-especificas','ima-micro'].includes(type)){
  const fromRaw=query.get('de'),toRaw=query.get('ate');
  if(fromRaw!==null||toRaw!==null){
   const from=fromRaw===null?1:Number(fromRaw);
   const to=toRaw===null?items.length:Number(toRaw);
   if(!Number.isSafeInteger(from)||!Number.isSafeInteger(to)||from<1||to<from||to>items.length)
    throw Error('Faixa de questões inválida. Este conjunto contém '+items.length+' itens.');
   startIndex=from-1;items=items.slice(from-1,to);
  }
 }
 if(items.length<1)throw Error('Questões insuficientes para montar o treino.');
 const nAdapted=items.filter(q=>q.kind==='adaptada').length;
 const nAuthor=items.length-nAdapted;
 label=exam==='casan'
  ?items.length+' questão(ões) CASAN: '+nAdapted+' adaptação(ões) de itens AOCP 2025 (Joinville, Analista de TI)'+(nAuthor?' e '+nAuthor+' autoral(is) complementar(es)':'')+'.'
  :items.length+' questões: '+nAdapted+' adaptação(ões) com referência FURB '+(['ima-especificas','ima-micro'].includes(type)?'2023/2024/2025':'2023')+(nAuthor?' e '+nAuthor+' autoral(is) de reserva':'')+'.';
 stage.replaceChildren(el('p',label+' Leia e responda todas as questões diretamente aqui. A banca, o ano e a questão histórica de referência aparecem em cada exercício; a correção utiliza o gabarito desta adaptação.'),
   buildForm(items,exam,topic,exam==='casan'?'Questões CASAN, adaptações AOCP verificadas ou autorais complementares, gabaritos próprios':['ima-especificas','ima-micro'].includes(type)?'Exercícios FURB identificados e questões autorais da trilha IMA, com gabaritos próprios e correção automática':'Adaptações de temas FURB 2023 com gabaritos próprios; reserva autoral identificada.',null,startIndex));
 const count=document.getElementById('practiceCount');
 if(count)count.textContent=items.length+' questões';
}
function logs(){
 const v=parse(LOG_KEY,[]);
 return Array.isArray(v)?v.filter(x=>x&&typeof x==='object'&&/^session-\d+-[a-z0-9]+$/.test(x.id||'')&&
 typeof x.exam==='string'&&subjects[x.subject]&&typeof x.topic==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.date||'')&&
 Number.isInteger(x.valid)&&x.valid>=0&&(x.valid>0||x.annulled>0)&&Number.isInteger(x.correct)&&x.correct>=0&&x.correct<=x.valid):[];
}
function getTasks(){
 const intervals=Array.isArray(config?.review_policy?.interval_days)?config.review_policy.interval_days:[1,3,7];
 const finished=parse(DONE_KEY,{}),done=finished&&typeof finished==='object'&&!Array.isArray(finished)?finished:{};
 const tasks=[];
 for(const s of logs()){
   if(!activeExam(s.exam)||s.valid<=s.correct)continue;
   for(const days of new Set(intervals)){
     if(!Number.isInteger(days)||days<1||days>90)continue;
     const baseDate=new Date(s.date+'T12:00:00Z');if(!Number.isFinite(baseDate.valueOf())||baseDate.toISOString().slice(0,10)!==s.date)continue;
     const iso=addDays(s.date,days),id=s.id+'-'+days;
     tasks.push({id,date:iso,offset:days,session:s,finished:done[id]===true});
   }
 }
 return tasks.sort((a,b)=>a.finished-b.finished||a.date.localeCompare(b.date)||b.session.valid-b.session.correct);
}
function pickFor(task){
 const s=task.session;
 // Questões diárias: retomar exatamente o conteúdo em que houve erro, sem
 // misturar questões de TI de assuntos diferentes nem importar notas CASAN.
 if(s.exam==='ima'){
  const wrong=new Set(Array.isArray(s.wrongQuestionIds)?s.wrongQuestionIds:[]);
  const missed=dailyPool.filter(q=>q.subject===s.subject&&wrong.has(q.id));
  if(missed.length){
   const topics=new Set(missed.map(q=>q.topic));
   const related=dailyPool.filter(q=>q.subject===s.subject&&topics.has(q.topic)&&!wrong.has(q.id));
   return [...missed,...related].slice(0,4);
  }
 }
 const rank=q=>q.kind!=='adaptada'?3:s.exam==='casan'?(q.source?.bank==='Instituto AOCP'?0:1):(q.source?.bank==='FURB'?0:1);
 const all=bank.questions.filter(q=>!q.annulled&&q.exams.includes(s.exam)&&q.subject===s.subject)
 .sort((a,b)=>rank(a)-rank(b));
 const topic=norm(s.topic);
 const tokens={engenharia:['engenharia','qualidade','requisitos','uml','ci/cd','teste'],seguranca:['seguranca','api','autenticacao','autorizacao','oauth','jwt','pkce'],algoritmos:['algoritmo','objeto','solid','estrutura','orientacao'], 'banco-dados':['banco','sql','join','normalizacao','acid'],portugues:['portugues','interpretacao','gramatica','coesao'],rlm:['raciocinio','rlm','combinatoria','pg','pa','probabilidade'],legislacao:['legislacao','etica','governanca'],atualidades:['atualidades','ambiente','sustentabilidade']};
 let tag='';
 for(const [k,list] of Object.entries(tokens)){if(list.some(w=>topic.includes(w))){tag=k;break;}}
 const byTag=all.filter(q=>q.tag===tag),wrong=Array.isArray(s.wrongQuestionIds)?s.wrongQuestionIds:[];
 const candidates=[
 ...byTag.filter(q=>q.kind==='adaptada'&&!wrong.includes(q.id)),
 ...all.filter(q=>q.kind==='adaptada'&&q.tag!==tag&&!wrong.includes(q.id)),
 ...byTag.filter(q=>q.kind!=='adaptada'&&!wrong.includes(q.id)),
 ...all.filter(q=>q.kind!=='adaptada'&&q.tag!==tag&&!wrong.includes(q.id)),
 ...all.filter(q=>wrong.includes(q.id))
 ];
 const unique=[];const used=new Set();
 for(const q of candidates){if(!used.has(q.id)){unique.push(q);used.add(q.id);}}
 return unique.slice(0,Math.min(4,unique.length));
}
function renderErrorHistory(){
 const host=document.getElementById('ce-error-history');if(!host)return;
 const open=new Set([...host.querySelectorAll('details[open]')].map(d=>d.dataset.session));
 host.replaceChildren(el('h2','Classificar erros registrados'));
 host.append(el('p','A classificação é opcional, individual e reversível. O sistema não deduz a causa da resposta errada.'));
 const choices=[['nao-classificado','Não classificado'],['conceitual','Conceitual'],['atencao','Atenção'],['interpretacao','Interpretação'],['digitacao','Digitação'],['outro','Outro']];
 const sessions=logs().filter(s=>Array.isArray(s.wrongQuestionIds)&&s.wrongQuestionIds.length).sort((a,b)=>b.date.localeCompare(a.date));
 if(!sessions.length){host.append(el('p','Nenhum erro identificado por questão.'));return;}
 const list=el('div');
 for(const session of sessions){
  const details=el('details');details.dataset.session=session.id;details.open=open.has(session.id);
  details.append(el('summary',(config.exams?.[session.exam]?.name||session.exam)+' · '+session.topic+' · '+session.date.split('-').reverse().join('/')));
  for(const id of session.wrongQuestionIds){
   const question=dailyPool.find(q=>q.id===id)||bank?.questions.find(q=>q.id===id);
   const row=el('div');row.append(el('p',question?.prompt||('Questão '+id)));
   const label=el('label','Tipo de erro: '),select=el('select');select.style.maxWidth='100%';
   for(const [value,text] of choices){const option=el('option',text);option.value=value;select.append(option);}
   select.value=session.errorKinds?.[id]||'nao-classificado';
   const status=el('span');status.setAttribute('role','status');select.addEventListener('change',()=>{if(!window.ConcursoQuiz?.classifyError(session.id,id,select.value)){select.value=session.errorKinds?.[id]||'nao-classificado';status.textContent=' Não foi possível salvar.';}});
   label.append(select,status);row.append(label);details.append(row);
  }
  list.append(details);
 }
 host.append(list);
}
function renderTasks(){
 renderErrorHistory();
 const mount=document.getElementById('reviewAutoList');
 if(!mount||!config)return;
 const tasks=getTasks();
 const due=tasks.filter(t=>!t.finished&&t.date<=today());
 const future=tasks.filter(t=>!t.finished&&t.date>today());
 const finished=tasks.filter(t=>t.finished);
 const stats=document.getElementById('reviewAutoCount');
 if(stats)stats.textContent=due.length+' vencida(s)/para hoje · '+future.length+' futura(s) · '+finished.length+' realizada(s) com respostas enviadas';
 mount.replaceChildren();
 if(!tasks.length){
   const info=el('div','Nenhum erro registrado nos quizzes deste site. Responda às questões nas páginas de exercícios por assunto ou no simulado geral; quando houver erros enviados, a fila de revisões aparecerá automaticamente.','nl-notice');
   mount.append(info);return;
 }
 for(const task of tasks.slice(0,120)){
   const card=el('article','', 'ce-auto-review-item');
   const headline=el('h3',(config.exams?.[task.session.exam]?.name||task.session.exam)+' · '+task.session.topic);card.append(headline);
   const state=task.finished?'Realizada com novo quiz':task.date<today()?'Vencida':task.date===today()?'Revisar hoje':'Prevista';
   card.append(el('p',state+' · '+task.date.split('-').reverse().join('/')+' · '+task.offset+' dia(s) após '+task.session.date.split('-').reverse().join('/')+' · '+(task.session.valid-task.session.correct)+' erro(s) no registro original.'));
   if(!task.finished){
     const button=el('button',task.date>today()?'Praticar antecipadamente':'Responder revisão');
     button.type='button';button.dataset.reviewTask=task.id;
     button.addEventListener('click',()=>openReview(task));
     card.append(button);
   }else{
     // Reversão explícita: apenas o estado "revisada" é desmarcado; sessões enviadas ficam preservadas.
     const undo=el('button','Desfazer marcação de revisão');
     undo.type='button';undo.dataset.undoReview=task.id;
     undo.setAttribute('aria-label','Desfazer marcação de revisão para '+task.session.topic);
     undo.addEventListener('click',()=>{
       if(!confirm('Desmarcar esta revisão? As respostas já enviadas permanecem registradas.'))return;
       try{
         const value=parse(DONE_KEY,{}),done=value&&typeof value==='object'&&!Array.isArray(value)?value:{};
         localStorage.setItem(DONE_KEY,JSON.stringify({...done,[task.id]:false}));
         dispatchEvent(new CustomEvent('concurso:progress-change'));
         renderTasks();
       }catch{
         const count=document.getElementById('reviewAutoCount');
         if(count)count.textContent='Não foi possível desfazer a marcação; o progresso não foi apagado.';
       }
     });
     card.append(undo);
   }
   mount.append(card);
 }
}
async function openReview(task){
 const stage=document.getElementById('reviewAutoPractice');
 if(!stage||!activeExam(task.session.exam))return;
 const sequence=++reviewOpenSequence;
 if(task.session.exam==='casan'){
  try{await loadCasanBanks();}
  catch(error){
   if(sequence===reviewOpenSequence)stage.replaceChildren(el('p','Não foi possível carregar a revisão histórica: '+error.message+'. O registro original permanece preservado.'));
   return;
  }
 }
 if(sequence!==reviewOpenSequence)return;
 const selected=pickFor(task);
 stage.replaceChildren();
 if(!selected.length){
   stage.append(el('p','Ainda não há questões cadastradas para este assunto. O registro permanece pendente; a tarefa editorial deve acrescentar questões compatíveis.'));return;
 }
 const h=el('h2','Revisão dirigida: '+task.session.topic);h.id='quiz-atual';stage.append(h);
 stage.append(el('p','Questões de recuperação ativa, priorizando AOCP na CASAN e FURB no IMA. Ao enviar respostas, a revisão é registrada como praticada; novos erros geram novas datas. Adaptações e autorais são identificadas.'));
 const quiz=buildForm(selected,task.session.exam,'Revisão: '+task.session.topic,'Revisão automática — questões adaptadas de FURB e autorais identificadas',task.id);
 stage.append(quiz);
 stage.scrollIntoView({behavior:'smooth',block:'start'});
}

/* Diagnóstico e simulado de leitura: usa apenas registros locais e o banco publicado. */
let dailyPool=[],dailyFailures=0;
async function loadDailyPool(){
 const daily=(config.adaptive_study?.lessons||[]).filter(l=>l.subjects?.ima&&(l.daily||l.question_scope==='ima-complementar'));
 const results=await Promise.allSettled(daily.map(async l=>{
  const get=async url=>{const r=await fetch(root+url,{cache:'no-store'});if(!r.ok)throw Error(url);return r.json();};
  const complementary=l.question_scope==='ima-complementar';
  const lesson=complementary?null:await get('dados/aulas-diarias/'+l.id+'.json');
  const sections=(lesson?.modules||[]).flatMap(m=>m.sections||[]).map(s=>s.id);
  const paths=(complementary?[l.question_href.replace(/^aulas\//,'')]:(lesson.questions||[]).map(q=>q.href)).filter(h=>/^questoes-[a-z0-9-]+\.html$/.test(h));
  const data=await Promise.all(paths.map(h=>get('dados/questionarios/'+h.replace(/\.html$/,'.json'))));
  return data.flatMap(d=>d.exam==='ima'&&Array.isArray(d.questions)?d.questions.filter(q=>{
   const k=Object.keys(q.options||{}).sort().join('');
   return !q.annulled&&!(q.blocks||[]).length&&/^[a-zA-Z0-9_-]{1,60}$/.test(q.id||'')&&['abcd','abcde'].includes(k)&&k.includes(q.correct)&&typeof q.prompt==='string'&&typeof q.explanation==='string'&&['autoral','adaptada','real'].includes(q.kind)&&subjects[d.subject==='mixed'?q.subject:d.subject]&&(q.kind==='autoral'||(q.source?.bank&&/^https:\/\//.test(q.source.url||'')&&(q.kind!=='real'||/^https:\/\//.test(q.source.answer_key_url||''))));
  }).map(q=>({...q,subject:d.subject==='mixed'?q.subject:d.subject,topic:d.topic,lesson:l.id,sections:complementary?(q.section_ids||[]):sections,complementary,theoryHref:l.url,href:'aulas/'+d.id+'.html',exams:['ima'],whyWrong:Object.entries(q.distractors||{}).map(([k,v])=>k.toUpperCase()+': '+v).join(' | '),generated:true})):[]);
 }));
 dailyFailures=results.filter(x=>x.status==='rejected').length;
 const byId=new Map();for(const x of results)if(x.status==='fulfilled')for(const q of x.value)if(!byId.has(q.id))byId.set(q.id,q);
 dailyPool=[...byId.values()];
}
function dailyRead(q){
 const v=parse('ce_lesson_read_v1:'+q.lesson,{});
 return q.sections.length>0&&Array.isArray(v.read)&&q.sections.every(s=>v.read.includes(s));
}
function imaEvidence(){
 const sessions=[...new Map(logs().filter(s=>s.exam==='ima').map(s=>[s.id,s])).values()];
 const attempts=new Map(),topics=new Map(),byId=new Map(dailyPool.map(q=>[q.id,q]));
 for(const s of sessions){
  const wrong=new Set(Array.isArray(s.wrongQuestionIds)?s.wrongQuestionIds:[]);
  const key=s.subject+'|'+s.topic;
  const t=topics.get(key)||{subject:s.subject,topic:s.topic,valid:0,errors:0,sessions:0};
  t.valid+=s.valid;t.errors+=s.valid-s.correct;t.sessions++;topics.set(key,t);
  for(const id of new Set(Array.isArray(s.questionIds)?s.questionIds:[])){
   const a=attempts.get(id)||{count:0,errors:0};a.count++;if(wrong.has(id))a.errors++;attempts.set(id,a);
  }
 }
 return {attempts,topics:[...topics.values()],byId};
}
function renderDiagnostic(){
 const host=document.getElementById('ce-ima-diagnostic');if(!host)return;
 host.replaceChildren(el('h2','Diagnóstico de dificuldades · IMA'));
 const {attempts,topics,byId}=imaEvidence();
 host.append(el('p','Somente sessões enviadas para o IMA. Erros recorrentes indicam necessidade de revisão; não diagnosticam a causa nem comprovam domínio.'));
 const ranked=topics.filter(t=>t.errors>0).sort((a,b)=>b.errors-a.errors||b.valid-a.valid);
 if(!ranked.length){host.append(el('p',topics.length?'Nenhum erro nas sessões válidas registradas. A ausência de erro não comprova retenção.':'Ainda não há sessões IMA registradas.'));return;}
 const list=el('ul');for(const t of ranked.slice(0,8))list.append(el('li',t.topic+' — '+t.errors+' erro(s) em '+t.valid+' respostas válidas; '+t.sessions+' sessão(ões).'));
 host.append(list);
 const repeat=[...attempts].filter(([id,a])=>a.errors>=2).sort((a,b)=>b[1].errors-a[1].errors);
 if(repeat.length){host.append(el('h3','Questões com erro repetido'));const ul=el('ul');for(const [id,a] of repeat.slice(0,8)){const q=byId.get(id);const li=el('li',(q?.topic||id)+' — '+a.errors+' erros em '+a.count+' envios registrados.');if(q){const link=el('a',' Rever questões do tema');link.href=q.href;li.append(' ',link);const theory=el('a',' Retomar teoria');theory.href=q.theoryHref||'aulas/'+q.lesson+'.html';li.append(' · ',theory);}ul.append(li);}host.append(ul);}
}
function adaptiveSelection(pool,size,weights,evidence){
 const order=Object.keys(weights);const sum=Object.values(weights).reduce((a,b)=>a+b,0);if(!sum)return [];
 const quotas=order.map(subject=>({subject,n:Math.floor(size*weights[subject]/sum),r:size*weights[subject]/sum%1}));
 let extra=size-quotas.reduce((n,q)=>n+q.n,0);for(const q of [...quotas].sort((a,b)=>b.r-a.r))if(extra-->0)q.n++;
 const rank=q=>q.kind==='autoral'?2:q.source?.bank==='FURB'?0:1;
 const selected=[];
 for(const {subject,n} of quotas){
  const a=pool.filter(q=>q.subject===subject).sort((x,y)=>{
   const ax=evidence.attempts.get(x.id)||{count:0,errors:0},ay=evidence.attempts.get(y.id)||{count:0,errors:0};
   return Number(ay.errors>=2)-Number(ax.errors>=2)||rank(x)-rank(y)||Number(ax.count>0)-Number(ay.count>0)||ay.errors-ax.errors||x.id.localeCompare(y.id);
  });
  selected.push(...a.slice(0,n));
 }
 return selected;
}
function mountAdaptivePractice(){
 const host=document.getElementById('ce-ima-adaptive');if(!host)return;
 host.replaceChildren(el('h2','Simulado adaptativo · IMA'));
 host.append(el('p','Treino de até 10 questões, distribuídas pelos pesos do edital. Prioriza erros repetidos, questões de fonte FURB e itens inéditos; não completa cotas com matérias fora do peso. Somente questões de aulas diárias integralmente marcadas Lido por padrão. Itens com elementos visuais ficam nas páginas originais.'));
 if(dailyFailures)host.append(el('p',dailyFailures+' aula(s) com banco indisponível; a seleção é parcial.'));
 const stage=el('div');const controls=el('div',undefined,'button-bar');
 for(const [label,all] of [['Montar com aulas lidas',false],['Diagnóstico de todo o banco diário',true]]){
  const b=el('button',label,'ui-btn');b.type='button';b.addEventListener('click',()=>{
   const labels={'Tecnologia da Informação':'ti','Conhecimentos Específicos (TI)':'ti','Português':'portugues','Raciocínio Lógico-Matemático':'rlm','Administração Pública':'adm','Legislação Ambiental':'legislacao'};
   const weights=Object.fromEntries((config.exams?.ima?.subjects||[]).filter(([k,n])=>labels[k]&&Number.isFinite(n)&&n>0).map(([k,n])=>[labels[k],n]));
   const pool=dailyPool.filter(q=>!q.complementary&&(all||dailyRead(q)));
   const items=adaptiveSelection(pool,10,weights,imaEvidence());stage.replaceChildren();
   if(!items.length){stage.append(el('p','Nenhuma questão elegível. Marque as subseções lidas ou escolha o diagnóstico de todo o banco diário.'));return;}
   stage.append(el('p',items.length+' de 10 questões disponíveis nesta seleção. '+(items.length<10?'Cotas incompletas: ainda faltam questões elegíveis em uma ou mais disciplinas. ':'')+(all?'Diagnóstico inclui assuntos ainda não lidos. ':'')+'Seleção não equivale a prova completa da banca.'));
   stage.append(buildForm(items,'ima','Simulado adaptativo IMA','Banco diário publicado; procedência por questão'));
  });controls.append(b);
 }
 host.append(controls,stage);
}

async function renderReview(){
 const stage=document.getElementById('reviewAutoList');
 if(!stage)return;
 renderTasks();
}
function listen(){
 addEventListener('ce:practice-recorded',()=>{renderTasks();});
 addEventListener('concurso:progress-change',()=>{renderTasks();});
 addEventListener('storage',e=>{if([LOG_KEY,DONE_KEY].includes(e.key))renderTasks();});
 addEventListener('concurso:sync-status',e=>{if(e.detail?.message?.startsWith('Sincronizado'))renderTasks();});
}
async function init(){
 const practice=document.querySelector('[data-ce-practice]');
 const reviews=document.getElementById('reviewAutoList');
 if(!practice&&!reviews)return;
 if(practice?.dataset.cePractice==='ima-micro'&&!new URLSearchParams(location.search).get('u')){
   const count=document.getElementById('practiceCount');if(count)count.textContent='Nenhuma unidade selecionada';
   const a=el('a','Escolher microaula no catálogo');a.href='../aulas.html#ima-microtrilha';
   practice.replaceChildren(el('p','Selecione uma microaula no catálogo para abrir suas questões. Nenhum progresso foi alterado.'),a);return;
 }
 try{await load();if(practice){if(['saturday','topic'].includes(practice.dataset.cePractice)){if(!activeExam('casan')){practice.replaceChildren(el('p','Material de concurso encerrado. Os registros anteriores permanecem no histórico privado.'));const count=document.getElementById('practiceCount');if(count)count.textContent='Concurso arquivado';return;}await loadCasanBanks();}await renderPractice();}if(reviews){await loadDailyPool();await renderReview();listen();if(document.getElementById('ce-ima-adaptive')){renderDiagnostic();mountAdaptivePractice();for(const event of ['ce:practice-recorded','concurso:progress-change','storage','concurso:sync-status'])addEventListener(event,renderDiagnostic);}}}
 catch(error){
   const stage=practice||reviews;
   stage?.replaceChildren(el('p','Não foi possível carregar as questões: '+error.message+'. O progresso salvo não foi alterado.'));
   const count=document.getElementById('practiceCount');if(count)count.textContent='Questões indisponíveis';
   if(practice?.dataset.cePractice==='ima-micro'){const a=el('a','Escolher microaula no catálogo');a.href='../aulas.html#ima-microtrilha';practice.append(a);}
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

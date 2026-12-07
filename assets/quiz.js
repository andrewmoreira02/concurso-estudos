/* Quiz de concursos — correção e registro automáticos somente após envio real.
 * Suporta questões por disciplina e simulados interdisciplinares.
 * Nunca interpreta leitura como avaliação ou marca revisão sem respostas enviadas.
 */
(() => {
'use strict';
const LOG_KEY='ce_question_logs_v1',REVIEW_KEY='ce_review_done_v1';
const SUBJECTS=['ti','portugues','rlm','legislacao','adm','atualidades'];
const SUBJECT_LABEL={ti:'TI',portugues:'Português',rlm:'Raciocínio Lógico',legislacao:'Legislação',adm:'Administração Pública',atualidades:'Atualidades'};
const DATE=()=>{
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const p=k=>parts.find(x=>x.type===k)?.value;
 return p('year')+'-'+p('month')+'-'+p('day');
};
const safeJSON=(key,fallback)=>{try{const value=JSON.parse(localStorage.getItem(key)||'null');return value??fallback;}catch{return fallback;}};
const safeLogs=()=>{const v=safeJSON(LOG_KEY,[]);return Array.isArray(v)?v.filter(s=>s&&typeof s==='object'&&typeof s.id==='string'&&/^session-\d+-[a-z0-9]+$/.test(s.id)):[];};
// Aceita o formato histórico "B: ... | C: ..." sem quebrar operadores ou
// barras dentro de uma justificativa. Textos antigos sem letras são preservados.
function distractorParagraphs(raw){
 const body=raw.replace(/^Alternativas incorretas:\s*/i,'').trim();
 return body?body.split(/\s*\|\s*(?=[A-E]\s*[:.)—-]\s)/i).map(x=>x.trim()).filter(Boolean):[];
}
function feedbackLine(parent,label,value,className){
 const p=document.createElement('p');p.className=className||'ce-quiz-feedback-line';
 if(label){const strong=document.createElement('strong');strong.textContent=label+' ';p.append(strong);}
 p.append(document.createTextNode(value));parent.append(p);
}
function ensureFeedbackStyle(){
 if(document.getElementById('ce-quiz-feedback-style'))return;
 const style=document.createElement('style');style.id='ce-quiz-feedback-style';
 style.textContent=`
 [data-ce-feedback] .ce-quiz-feedback-list{margin:.75rem 0 0;padding-inline-start:1.5rem;display:block;min-width:0;max-width:100%;box-sizing:border-box}
 [data-ce-feedback] .ce-quiz-feedback-list>li{padding:.75rem .5rem;margin:.5rem 0;border:1px solid #60738b;border-radius:.6rem;background:#152637;color:#e7f0fa;min-width:0;overflow-wrap:anywhere;white-space:normal;box-sizing:border-box}
 [data-ce-feedback] .ce-quiz-feedback-list>li::marker{color:inherit;font-weight:700}
 [data-ce-feedback] .ce-quiz-feedback-list p{margin:.35rem 0;line-height:1.55;white-space:pre-line;overflow-wrap:anywhere}
 [data-ce-feedback] .ce-quiz-feedback-status{font-weight:800;color:#f4d28b}
 [data-ce-feedback] .ce-quiz-feedback-status[data-result="correct"]{color:#a8ebc2}
 [data-ce-feedback] .ce-quiz-feedback-status[data-result="wrong"]{color:#ffb9ab}
 [data-ce-feedback] .ce-quiz-feedback-distractor{padding-inline-start:.55rem;border-inline-start:2px solid #bd9479}
 [data-ce-feedback] .ce-quiz-feedback-heading{margin-top:.75rem!important;font-weight:700;color:#cce7ff}
 `;
 document.head.append(style);
}
function report(form,message,isError=false,details=[]){
 let status=form.querySelector('[data-ce-feedback]');
 if(!status){status=document.createElement('div');status.dataset.ceFeedback='';status.setAttribute('role','status');status.setAttribute('aria-live','polite');form.append(status);}
 status.replaceChildren();
 const lead=document.createElement('p');lead.textContent=message;status.append(lead);
 if(details.length){
   ensureFeedbackStyle();
   const list=document.createElement('ol');list.className='ce-quiz-feedback-list';
   for(const d of details){
     const li=document.createElement('li');li.value=d.number;
     feedbackLine(li,'',d.status,'ce-quiz-feedback-status');
     li.firstElementChild.dataset.result=d.result;
     feedbackLine(li,'Sua resposta:',d.selected);
     if(d.answer!==null)feedbackLine(li,'Gabarito:',d.answer);
     feedbackLine(li,d.answer===null?'Fundamentação da anulação:':'Fundamentação:',d.reason);
     if(d.distractors.length){
       feedbackLine(li,'','Alternativas incorretas','ce-quiz-feedback-heading');
       for(const explanation of d.distractors)feedbackLine(li,'',explanation,'ce-quiz-feedback-distractor');
     }
     list.append(li);
   }
   status.append(list);
 }
 status.classList.toggle('quiz-error',Boolean(isError));
}
function validateMeta(form){
 const m=form.dataset;
 const exam=typeof m.exam==='string'&&/^[a-z][a-z0-9_-]{1,39}$/.test(m.exam)?m.exam:null;
 const subject=typeof m.subject==='string'&&(SUBJECTS.includes(m.subject)||m.subject==='mixed')?m.subject:null;
 const topic=typeof m.topic==='string'&&m.topic.trim().length>=2&&m.topic.length<=100?m.topic.trim():null;
 return exam&&subject&&topic?{exam,subject,topic}:null;
}
function score(form){
 const meta=validateMeta(form);
 if(!meta){report(form,'Metadados incompletos do quiz. Não foi registrado resultado.',true);return null;}
 if(form.dataset.ceSubmitted==='true'){report(form,'Esta tentativa já foi enviada. Reabra a página para uma nova tentativa.',true);return null;}
 const questions=[...form.querySelectorAll('[data-ce-question]')];
 if(questions.length<1||questions.length>100){report(form,'O quiz precisa conter de 1 a 100 questões.',true);return null;}
 const seen=new Set(),grouped=new Map(),feedback=[];
 let correct=0,valid=0,annulled=0;
 for(const [idx,item] of questions.entries()){
   const id=item.dataset.ceQuestion,answer=item.dataset.correct;
   if(!id||!/^[a-zA-Z0-9_-]{1,60}$/.test(id)||seen.has(id)||!answer){
     report(form,'Identificadores ou gabaritos inválidos na questão '+(idx+1)+'.',true);return null;
   }
   seen.add(id);
   const subject=meta.subject==='mixed'?item.dataset.ceSubject:meta.subject;
   if(!SUBJECTS.includes(subject)){
     report(form,'Disciplina ausente ou inválida na questão '+(idx+1)+'.',true);return null;
   }
   const radios=[...item.querySelectorAll('input[type="radio"]')];
   if(!radios.length||!radios.every(r=>r.name===id)||!radios.some(r=>r.value===answer)){
     report(form,'Alternativas incorretamente configuradas na questão '+(idx+1)+'.',true);return null;
   }
   const isAnnulled=item.dataset.annulled==='true';
   const selected=radios.find(r=>r.checked);
   if(!selected&&!isAnnulled){
     report(form,'Responda todas as questões antes de enviar. Falta a questão '+(idx+1)+'.',true);
     radios[0]?.focus();return null;
   }
   const state=grouped.get(subject)||{subject,valid:0,correct:0,annulled:0,questionIds:[],wrongQuestionIds:[]};
   state.questionIds.push(id);
   const pass=selected?.value===answer;
   if(isAnnulled){annulled++;state.annulled++;}
   else{
     valid++;state.valid++;
     if(pass){correct++;state.correct++;}
     else state.wrongQuestionIds.push(id);
   }
   grouped.set(subject,state);
   const reason=item.querySelector('[data-ce-explanation]')?.textContent?.trim()||'Consulte o fundamento e o exemplo da aula.';
   const wrong=item.querySelector('[data-ce-distractors]')?.textContent?.trim()||'';
   const correctRadio=radios.find(r=>r.value===answer);
   const answerText=correctRadio?.closest('label')?.textContent?.trim()||answer.toUpperCase();
   const selectedText=isAnnulled?'Dispensada (questão anulada)':(selected.closest('label')?.textContent?.trim()||selected.value.toUpperCase());
   // A legenda original mantém a numeração entre blocos; a lista é o único
   // lugar que apresenta o número, sem repeti-lo no texto do feedback.
   const legendNumber=item.querySelector('legend')?.textContent?.trim().match(/^Questão\s+(\d+)\b/i);
   feedback.push({id,number:legendNumber?Number(legendNumber[1]):idx+1,
     status:isAnnulled?'ANULADA':pass?'CORRETA':'INCORRETA',
     result:isAnnulled?'annulled':pass?'correct':'wrong',
     selected:selectedText,answer:isAnnulled?null:answerText,reason,
     distractors:isAnnulled?[]:distractorParagraphs(wrong)});
 }
 if(!valid){report(form,'Todas as questões foram anuladas; nenhuma sessão válida será criada.',true);return null;}
 return {meta,grouped:[...grouped.values()],correct,valid,annulled,feedback};
}
function persist(assessment,form){
 const existing=safeLogs();
 const now=Date.now();
 const sessions=assessment.grouped.map((g,i)=>({
   id:'session-'+(now+i)+'-'+Math.random().toString(36).slice(2,8),
   date:DATE(),exam:assessment.meta.exam,subject:g.subject,
   topic:assessment.meta.subject==='mixed'?(assessment.meta.topic+' — '+SUBJECT_LABEL[g.subject]).slice(0,100):assessment.meta.topic,
   valid:g.valid,correct:g.correct,annulled:g.annulled,kind:'nao-classificado',
   source:(form.dataset.source||'Questões autorais — material do site').slice(0,240),
   questionIds:g.questionIds,wrongQuestionIds:g.wrongQuestionIds,
   ...(form.dataset.reviewId?{reviewOf:form.dataset.reviewId}:{})
 }));
 try{localStorage.setItem(LOG_KEY,JSON.stringify([...existing,...sessions]));}
 catch{return {ok:false,review:false,sessions:[]};}
 let reviewSaved=true;
 const reviewId=form.dataset.reviewId;
 if(reviewId){
   if(!/^session-\d+-[a-z0-9]+-\d{1,2}$/.test(reviewId)){reviewSaved=false;}
   else{
     try{
       const o=safeJSON(REVIEW_KEY,{});
       const map=o&&typeof o==='object'&&!Array.isArray(o)?o:{};
       localStorage.setItem(REVIEW_KEY,JSON.stringify({...map,[reviewId]:true}));
     }catch{reviewSaved=false;}
   }
 }
 form.dataset.ceSubmitted='true';
 return {ok:true,review:reviewSaved,sessions};
}
// Classificação é declaração voluntária por questão; nunca inferida do gabarito.
function classifyError(sessionId,questionId,kind){
 const allowed=['nao-classificado','conceitual','atencao','interpretacao','digitacao','outro'];
 if(!allowed.includes(kind))return false;
 const logs=safeLogs(),session=logs.find(s=>s.id===sessionId);
 if(!session?.wrongQuestionIds?.includes(questionId))return false;
 const previous=session.errorKinds&&typeof session.errorKinds==='object'&&!Array.isArray(session.errorKinds)?session.errorKinds:{};
 session.errorKinds={...previous};
 if(kind==='nao-classificado')delete session.errorKinds[questionId];else session.errorKinds[questionId]=kind;
 try{localStorage.setItem(LOG_KEY,JSON.stringify(logs));}catch{return false;}
 dispatchEvent(new CustomEvent('concurso:progress-change'));return true;
}
function attachErrorClassification(form,details,sessions){
 const items=form.querySelectorAll('[data-ce-feedback] .ce-quiz-feedback-list>li');
 const options=[['nao-classificado','Não classificado'],['conceitual','Conceitual'],['atencao','Atenção'],['interpretacao','Interpretação'],['digitacao','Digitação'],['outro','Outro']];
 details.forEach((d,i)=>{
  if(d.result!=='wrong'||!items[i])return;
  const session=sessions.find(s=>s.wrongQuestionIds.includes(d.id));if(!session)return;
  const label=document.createElement('label');label.className='ce-quiz-error-classification';
  label.style.cssText='display:block;margin-top:.5rem;max-width:100%;overflow-wrap:anywhere';
  label.append(document.createTextNode('Tipo de erro (opcional): '));
  const select=document.createElement('select');select.style.maxWidth='100%';
  for(const [value,title] of options){const option=document.createElement('option');option.value=value;option.textContent=title;select.append(option);}
  const status=document.createElement('span');status.setAttribute('role','status');
  select.addEventListener('change',()=>{if(classifyError(session.id,d.id,select.value)){status.textContent=' Classificação salva.';}else{select.value=safeLogs().find(s=>s.id===session.id)?.errorKinds?.[d.id]||'nao-classificado';status.textContent=' Não foi possível salvar.';}});
  label.append(select,status);items[i].append(label);
 });
}
function recordQuiz(form){
 const assessment=score(form);
 if(!assessment)return false;
 const saved=persist(assessment,form);
 const head='Resultado: '+assessment.correct+'/'+assessment.valid+' questões válidas corretas; '+assessment.annulled+' anulada(s). ';
 const message=saved.ok
   ?head+'Sessão registrada automaticamente.'+(form.dataset.reviewId&&saved.review?' Revisão realizada registrada pelo envio das respostas.':'')+(!saved.review?' Não foi possível registrar a conclusão da revisão.':'')
   :head+'Falha ao salvar no navegador. Este resultado NÃO foi sincronizado; faça backup do seu progresso.';
 report(form,message,!saved.ok||!saved.review,assessment.feedback);
 if(saved.ok){
   attachErrorClassification(form,assessment.feedback,saved.sessions);
   // A sincronização Supabase é chamada pelos eventos, sem transmitir dados ao GitHub.
   dispatchEvent(new CustomEvent('ce:practice-recorded',{detail:{
     exam:assessment.meta.exam,topic:assessment.meta.topic,reviewId:form.dataset.reviewId||null,
     sessionIds:saved.sessions.map(s=>s.id),valid:assessment.valid,correct:assessment.correct
   }}));
   dispatchEvent(new CustomEvent('concurso:progress-change'));
   afterBlock(form);
 }
 return saved.ok;
}
document.addEventListener('submit',event=>{
 const form=event.target;
 if(!(form instanceof HTMLFormElement)||!form.matches('[data-ce-quiz]'))return;
 event.preventDefault();
 recordQuiz(form);
});
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('[data-ce-quiz] [data-ce-explanation],[data-ce-quiz] [data-ce-distractors]').forEach(el=>el.hidden=true);
});

// Blocos curtos e fila de práticas. IDs, gabaritos e esquema dos registros preservados.
const FLOW_KEY='ce_question_flow_v1',blockStates=new WeakMap();
const normalUrl=value=>{const u=new URL(value,location.href);u.searchParams.delete('ceFlow');u.hash='';return u.href;};
function getFlow(){
 if(new URLSearchParams(location.search).get('ceFlow')!=='1')return null;
 try{
  const f=JSON.parse(sessionStorage.getItem(FLOW_KEY)||'null');
  if(f?.version!==1||!Array.isArray(f.list)||!Array.isArray(f.doneIds))return null;
  const safe=v=>{const u=new URL(v,location.href);return u.origin===location.origin&&u.pathname.replace(/[^/]+$/,'')===location.pathname.replace(/[^/]+$/,'');};
  if(!safe(f.lesson)||!f.list.every(x=>safe(x.href)&&/^questoes-[a-z0-9-]+\.html$/.test(new URL(x.href).pathname.split('/').pop())))return null;
  const at=f.list.findIndex(x=>normalUrl(x.href)===normalUrl(location.href));
  return at>=0?{f,at}:null;
 }catch{return null;}
}
function saveFlow(flow){try{sessionStorage.setItem(FLOW_KEY,JSON.stringify(flow.f));return true;}catch{return false;}}
function queueLink(flow,actions){
 const a=document.createElement('a'),next=flow?.f.list[flow.at+1];
 if(next){const u=new URL(next.href);u.searchParams.set('ceFlow','1');a.href=u.href;a.textContent='Próximo questionário → '+next.label;}
 else if(flow){a.href=flow.f.lesson;a.textContent='Concluir questões · voltar à aula';}
 else{a.href='../aulas.html';a.textContent='Concluir questões · voltar ao catálogo';}
 actions.append(a);
}
function newActions(form){form.querySelector('.ce-quiz-block-actions')?.remove();const div=document.createElement('div');div.className='ce-quiz-block-actions';form.append(div);return div;}
function showBlock(form,state){
 for(const field of state.all)field.remove();
 form.querySelector('.ce-quiz-block-actions')?.remove();
 form.querySelector('[data-ce-feedback]')?.replaceChildren();
 form.removeAttribute('data-ce-submitted');
 const group=state.groups[state.index];
 state.submit.hidden=!group;state.submit.disabled=!group;
 if(!group){
  state.status.textContent=state.all.every(x=>x.dataset.annulled==='true')?'Todas as questões estão anuladas; nenhuma avaliação será registrada.':'Nenhuma questão válida inédita neste questionário.';
  queueLink(state.flow,newActions(form));return;
 }
 for(const field of group){form.insertBefore(field,state.submit);field.querySelectorAll('input[type=radio]').forEach(x=>{x.disabled=field.dataset.annulled==='true';x.checked=false;});}
 const key=group[0].dataset.ceQuestion.replace(/-q\d+$/,'');
 const label=state.titles?.get(key);
 form.dataset.topic=(label||state.topic).slice(0,100);
 state.status.textContent=(state.flow?'Questionário '+(state.flow.at+1)+' de '+state.flow.f.list.length+' · ':'')+'Bloco '+(state.index+1)+' de '+state.groups.length+' · '+(label?label+' · ':'')+group.length+' questão(ões)';
 state.submit.textContent='Enviar respostas e conferir correção';
}
function afterBlock(form){
 const state=blockStates.get(form);if(!state)return;
 const group=state.groups[state.index];if(!group)return;
 state.submit.disabled=true;
 for(const field of group)field.querySelectorAll('input[type=radio]').forEach(x=>x.disabled=true);
 if(state.flow){
  state.flow.f.doneIds=[...new Set([...state.flow.f.doneIds,...group.map(x=>x.dataset.ceQuestion)])];
  saveFlow(state.flow);
 }
 const actions=newActions(form);
 if(state.index<state.groups.length-1){
  const b=document.createElement('button');b.type='button';b.textContent='Próximo bloco de questões →';
  b.addEventListener('click',()=>{state.index++;showBlock(form,state);state.status.scrollIntoView({block:'start',behavior:'smooth'});state.status.focus({preventScroll:true});});
  actions.append(b);
 }else queueLink(state.flow,actions);
}
function plannedFields(all,search){
 const params=new URLSearchParams(search);
 if(params.get('plano')!=='1')return all;
 const from=params.get('de'),to=params.get('ate');
 if(!/^\d+$/.test(from||'')||!/^\d+$/.test(to||''))return [];
 const start=Number(from),end=Number(to);
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<1||end<start||end>all.length||end-start>=3)return [];
 return all.slice(start-1,end);
}
function setupBlocks(form){
 if(blockStates.has(form))return;
 const flow=getFlow();
 if(!form.matches('.ce-generated-quiz')&&!flow)return;
 const all=[...form.querySelectorAll('fieldset[data-ce-question]')],submit=form.querySelector('button[type=submit]');
 if(!all.length||!submit)return;
 const prior=new Set(flow?.f.doneIds||[]),planned=form.matches('.ce-generated-quiz')&&!flow?plannedFields(all,location.search):all,eligible=planned.filter(x=>!prior.has(x.dataset.ceQuestion)),groups=[];
 for(const field of eligible){
  const key=field.dataset.ceQuestion.replace(/-q\d+$/,'');
  const last=groups.at(-1),prev=last?.[0].dataset.ceQuestion.replace(/-q\d+$/,'');
  if(!last||last.length>=3||(form.matches('.ce-generated-quiz')&&/-q\d+$/.test(field.dataset.ceQuestion)&&key!==prev))groups.push([field]);
  else last.push(field);
 }
 // Um bloco exclusivamente anulado não deve bloquear o avanço nem gerar sessão vazia.
 for(let i=0;i<groups.length;){
  if(!groups[i].every(x=>x.dataset.annulled==='true')){i++;continue;}
  if(i>0){groups[i-1].push(...groups[i]);groups.splice(i,1);}
  else if(groups.length>1){groups[1].unshift(...groups[0]);groups.shift();}
  else{groups.length=0;break;}
 }
 const status=document.createElement('p');status.className='ce-quiz-block-status';status.tabIndex=-1;status.setAttribute('role','status');form.prepend(status);
 const state={all,groups,index:0,submit,status,flow,topic:form.dataset.topic,titles:null};
 blockStates.set(form,state);showBlock(form,state);
 if(form.matches('.ce-generated-quiz')&&form.dataset.exam==='ima'){
  fetch('../dados/microaulas-ima.json').then(r=>r.ok?r.json():null).then(d=>{
   if(!d||!Array.isArray(d.units))return;
   state.titles=new Map(d.units.map(x=>[x.id,x.title]));
   const group=state.groups[state.index];if(!group||form.dataset.ceSubmitted==='true')return;
   const label=state.titles.get(group[0].dataset.ceQuestion.replace(/-q\d+$/,''));
   if(label){form.dataset.topic=label.slice(0,100);state.status.textContent=state.status.textContent.replace(' · '+group.length+' questão(ões)',' · '+label+' · '+group.length+' questão(ões)');}
  }).catch(()=>{});
 }
}
function initBlocks(){
 const scan=()=>document.querySelectorAll('form[data-ce-quiz]').forEach(setupBlocks);
 scan();if(getFlow())new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initBlocks,{once:true});else initBlocks();

window.ConcursoQuiz={submit:recordQuiz,classifyError};
})();

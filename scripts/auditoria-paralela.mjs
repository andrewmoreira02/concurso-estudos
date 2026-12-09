// Pure state transforms. Caller MUST persist with GitHub blob SHA CAS and verify.
import assert from 'node:assert/strict';
const state = s => { assert(s.parallel_audit?.version===1,'Missing parallel protocol'); return s.parallel_audit; };
const live = (l,now) => l && Date.parse(l.expires_at)>now;
const validNow = now => assert(Number.isFinite(now),'Invalid clock');
const owner = (p,id,run,now) => { assert(live(p.leases[id],now) && p.leases[id].execution_id===run,'Lease lost: '+id); };
const lease = (run,now,minutes) => ({execution_id:run,reserved_at:new Date(now).toISOString(),expires_at:new Date(now+minutes*60000).toISOString(),status:'reserved'});
export function reserve(s,{run,orderedIds,mode='manual',now=Date.now(),deferredIds=[],maxMaterials}) {
  validNow(now); assert(typeof run==='string' && run.length>=16,'Unique opaque run ID required');
  assert(['manual','hourly'].includes(mode)); const cap=mode==='manual'?5:1; const n=maxMaterials??cap;
  assert(Number.isInteger(n)&&n>=1&&n<=cap,'Invalid batch size');
  assert(Array.isArray(deferredIds)&&deferredIds.every(id=>typeof id==='string'),'Invalid deferred IDs');
  const deferred=new Set(deferredIds);
  const out=structuredClone(s),p=state(out); const rank=new Map(orderedIds.map((id,i)=>[id,i]).filter(([id])=>out.lessons[id]?.status!=='arquivado'));
  const pending=new Set([...Object.keys(p.checkpoints),...(out.integrated_audit?.corrective_queue??[]).filter(x=>x.status!=='concluida').map(x=>x.id),...(out.integrated_audit?.checkpoint?.id?[out.integrated_audit.checkpoint.id]:[])]);
  const existing=Object.entries(p.leases).filter(([id,l])=>rank.has(id)&&live(l,now)&&l.execution_id===run).map(([id])=>id);
  if(existing.length) return {state:out,ids:existing};
  if(Object.keys(p.completed).some(k=>k.startsWith(run+':'))) throw Error('Execution already completed part of its lot; resume checkpoints, not a new lot');
  for(const id of rank.keys()) if(!out.lessons[id]) out.lessons[id]={count:0,initial_order:rank.get(id)+1,last_audit:null,history:[]};
  const ids=[...rank.keys()].filter(id=>!deferred.has(id)&&!live(p.leases[id],now)).sort((a,b)=>Number(pending.has(b))-Number(pending.has(a))||(out.lessons[a].count??0)-(out.lessons[b].count??0)||rank.get(a)-rank.get(b)||a.localeCompare(b)).slice(0,n);
  for(const id of ids) p.leases[id]=lease(run,now,p.lease_minutes);
  return {state:out,ids};
}
export function reserveGlobal(s,{run,now=Date.now()}) {
  validNow(now); const out=structuredClone(s),p=state(out),id='global:integration';
  assert(!live(p.leases[id],now)||p.leases[id].execution_id===run,'Global integration busy');
  p.leases[id]=lease(run,now,p.lease_minutes); return out;
}
export function renew(s,{run,ids,now=Date.now()}) {
  validNow(now); const out=structuredClone(s),p=state(out);
  for(const id of ids) {owner(p,id,run,now);p.leases[id].expires_at=new Date(now+p.lease_minutes*60000).toISOString();}
  return out;
}
export function releaseGlobal(s,{run,now=Date.now()}) {
  const out=structuredClone(s),p=state(out);owner(p,'global:integration',run,now);delete p.leases['global:integration'];return out;
}
// New checkpoints use a compact versioned contract; legacy records remain readable.
const cpStatuses = new Set(['parcial','implementado_aguardando_validacao','validacao_falhou','bloqueio_externo']);
const sha = v => typeof v==='string' && /^[0-9a-f]{40}$/i.test(v);
const opaque = v => typeof v==='string' && /^[A-Za-z0-9_-]{16,128}$/.test(v);
const stringList = a => Array.isArray(a) && a.every(v=>typeof v==='string'&&v.trim().length>0);
const recursiveKeys = new Set(['prior_checkpoint','prior_audit_current']);
function noRecursiveEvidence(v) {
  if (!v || typeof v!=='object') return;
  for (const [k,child] of Object.entries(v)) {
    assert(!recursiveKeys.has(k),'Use a Git reference instead of recursive evidence: '+k);
    noRecursiveEvidence(child);
  }
}
function cycleFor(previous,run,explicit) {
  const inherited=previous?.cycle_id??previous?.execution_id;
  if(inherited&&explicit) assert(inherited===explicit,'Cannot change a resumed audit cycle');
  const cycle=explicit??inherited??run;
  assert(opaque(cycle),'Stable opaque cycle_id required');return cycle;
}
export function validateCheckpoint(e) {
  assert(e?.schema_version===2&&opaque(e.cycle_id)&&cpStatuses.has(e.status),'Invalid checkpoint version/cycle/state');
  assert(sha(e.head)&&typeof e.branch==='string'&&e.branch.trim(),'Checkpoint needs HEAD and branch');
  assert(stringList(e.files)&&stringList(e.commits)&&e.commits.every(sha),'Checkpoint needs file/commit lists');
  assert(Array.isArray(e.runs)&&e.runs.every(r=>r&&typeof r==='object'&&(typeof r.id==='string'||Number.isSafeInteger(r.id))&&typeof r.status==='string'),'Checkpoint needs run observations');
  assert(stringList(e.pending)&&e.pending.length>0&&typeof e.next_action==='string'&&e.next_action.trim(),'Checkpoint needs pending work and next action');
  if(e.status==='implementado_aguardando_validacao') assert(e.commits.length>0,'Implemented checkpoint needs commit');
  if(e.status==='bloqueio_externo') assert(typeof e.blocker==='string'&&e.blocker.trim(),'Blocked checkpoint needs concrete blocker');
  if(e.prior_checkpoint_ref!==undefined) assert(sha(e.prior_checkpoint_ref),'Invalid prior checkpoint Git commit');
  noRecursiveEvidence(e);
  assert(JSON.stringify(e).length<=24000,'Checkpoint too large: preserve evidence by Git/issue reference');
  return true;
}
export function release(s,{run,ids,now=Date.now()}) {
  validNow(now);const out=structuredClone(s),p=state(out);
  for(const id of new Set(ids)) owner(p,id,run,now);
  for(const id of new Set(ids)) delete p.leases[id];
  return out;
}
export function checkpoint(s,{run,id,evidence,releaseIds=[],now=Date.now()}) {
  validNow(now);const out=structuredClone(s),p=state(out);owner(p,id,run,now);
  const previous=p.checkpoints[id],cycle_id=cycleFor(previous,run,evidence?.cycle_id);
  const cp={...evidence,schema_version:2,cycle_id,execution_id:run,at:new Date(now).toISOString()};
  if(previous) assert(sha(cp.prior_checkpoint_ref),'Replacement checkpoint needs prior Git commit reference');
  validateCheckpoint(cp);
  assert(stringList(releaseIds),'Invalid releaseIds');
  const ids=new Set([id,...releaseIds]);
  if(p.leases['global:integration']?.execution_id===run) ids.add('global:integration');
  for(const target of ids) owner(p,target,run,now);
  p.checkpoints[id]=cp;
  for(const target of ids) delete p.leases[target];
  return out;
}
export function complete(s,{run,id,evidence,now=Date.now()}) {
  validNow(now);const out=structuredClone(s),p=state(out),key=run+':'+id;if(p.completed[key])return out;
  owner(p,id,run,now);
  const previous=p.checkpoints[id],cycle_id=cycleFor(previous,run,evidence?.cycle_id),cycleKey=cycle_id+':'+id;
  assert(!p.completed_cycles?.[cycleKey],'Audit cycle already accepted; release owned lease without new increment');
  assert(!p.completed[cycleKey],'Legacy audit cycle already accepted');
  assert(evidence?.theory_verified===true&&evidence?.questions_verified===true&&evidence?.tests_verified===true&&evidence?.deploy_verified===true&&evidence?.commits?.length,'Evidence of integrated acceptance required');
  assert(stringList(evidence.commits)&&evidence.commits.every(sha),'Acceptance needs commit SHAs');
  assert(evidence.pending===undefined||(Array.isArray(evidence.pending)&&evidence.pending.length===0),'Acceptance cannot retain pending work');
  noRecursiveEvidence(evidence);
  const l=out.lessons[id];assert(l&&l.status!=='arquivado'&&Number.isInteger(l.count)&&l.count>=0);
  const corrective=(out.integrated_audit?.corrective_queue??[]).find(x=>x.id===id&&x.status!=='concluida');
  if(previous?.count_after>previous?.count_before&&!corrective) throw Error('Legacy checkpoint may already have been counted; reconcile before acceptance');
  const before=l.count;if(!corrective)l.count++;else corrective.status='concluida';
  const event={...evidence,cycle_id,execution_id:run,date:new Date(now).toISOString(),count_before:before,count_after:l.count};
  l.last_audit=event.date.slice(0,10);(l.history??=[]).push(event);p.completed[key]=event;
  (p.completed_cycles??={})[cycleKey]=key;
  delete p.leases[id];delete p.checkpoints[id];
  if(out.integrated_audit?.checkpoint?.id===id)delete out.integrated_audit.checkpoint;
  return out;
}

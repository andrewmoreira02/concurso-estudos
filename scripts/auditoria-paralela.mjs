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
export function checkpoint(s,{run,id,evidence,now=Date.now()}) {
  const out=structuredClone(s),p=state(out);owner(p,id,run,now);assert(evidence?.next_action&&evidence?.pending?.length,'Checkpoint needs pending work and next action');p.checkpoints[id]={...evidence,execution_id:run,at:new Date(now).toISOString()};delete p.leases[id];return out;
}
export function complete(s,{run,id,evidence,now=Date.now()}) {
  const out=structuredClone(s),p=state(out),key=run+':'+id;if(p.completed[key])return out;
  owner(p,id,run,now);assert(evidence?.theory_verified===true&&evidence?.questions_verified===true&&evidence?.tests_verified===true&&evidence?.deploy_verified===true&&evidence?.commits?.length,'Evidence of integrated acceptance required');
  const l=out.lessons[id];assert(l&&l.status!=='arquivado'&&Number.isInteger(l.count)&&l.count>=0);
  const corrective=(out.integrated_audit?.corrective_queue??[]).find(x=>x.id===id&&x.status!=='concluida');
  const before=l.count;if(!corrective)l.count++;else corrective.status='concluida';
  const event={...evidence,execution_id:run,date:new Date(now).toISOString(),count_before:before,count_after:l.count};
  l.last_audit=event.date.slice(0,10);(l.history??=[]).push(event);p.completed[key]=event;delete p.leases[id];delete p.checkpoints[id];
  if(out.integrated_audit?.checkpoint?.id===id)delete out.integrated_audit.checkpoint;
  return out;
}

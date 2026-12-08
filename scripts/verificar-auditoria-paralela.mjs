import assert from 'node:assert/strict';
import {reserve,renew,complete,checkpoint,reserveGlobal,releaseGlobal} from './auditoria-paralela.mjs';
const now=Date.parse('2026-12-06T16:00:00Z'), ids=Array.from({length:16},(_,i)=>'a'+(i+1)), runA='execution-alpha-01',runB='execution-bravo-02',runC='execution-charlie-03';
const s={lessons:Object.fromEntries(ids.map(id=>[id,{count:0,history:[]}])),parallel_audit:{version:1,lease_minutes:120,leases:{},checkpoints:{},completed:{}}};
const a=reserve(s,{run:runA,orderedIds:ids,now});assert.deepEqual(a.ids,ids.slice(0,5));
const b=reserve(a.state,{run:runB,orderedIds:ids,now});assert.deepEqual(b.ids,ids.slice(5,10));
const c=reserve(b.state,{run:runC,orderedIds:ids,mode:'hourly',now});assert.deepEqual(c.ids,[ids[10]]);
assert.deepEqual(reserve(c.state,{run:runA,orderedIds:ids,now}).ids,a.ids);
const e={theory_verified:true,questions_verified:true,tests_verified:true,deploy_verified:true,commits:['test-only']};
assert.throws(()=>complete(c.state,{run:runB,id:ids[0],evidence:e,now}));
const d=complete(c.state,{run:runA,id:ids[0],evidence:e,now});assert.equal(d.lessons[ids[0]].count,1);assert.deepEqual(complete(d,{run:runA,id:ids[0],evidence:e,now}),d);
assert.throws(()=>renew(d,{run:runA,ids:[ids[1]],now:now+7200000}));
const p=checkpoint(d,{run:runA,id:ids[1],evidence:{pending:['CI'],next_action:'check CI'},now});
const next=reserve(p,{run:'execution-delta-04',orderedIds:ids,now});assert.equal(next.ids[0],ids[1]);
const g=reserveGlobal(next.state,{run:runA,now});assert.throws(()=>reserveGlobal(g,{run:runB,now}));assert(!releaseGlobal(g,{run:runA,now}).parallel_audit.leases['global:integration']);
console.log('OK: lotes sem sobreposição, retomada, expiracao, fencing local, lock global e incremento idempotente');

const archived=structuredClone(s);archived.lessons[ids[0]].status='arquivado';const active=reserve(archived,{run:runA,orderedIds:ids,now});assert.deepEqual(active.ids,ids.slice(1,6));assert.equal(active.state.lessons[ids[0]].count,0);assert(!active.state.parallel_audit.leases[ids[0]]);

// CI pendente não deve ocupar uma vaga de implementação nem impedir tarefa independente.
const deferred=reserve(p,{run:'execution-ci-skip-05',orderedIds:ids,now,deferredIds:[ids[1]],maxMaterials:1});
assert.equal(deferred.ids.length,1);assert(!deferred.ids.includes(ids[1]));assert.deepEqual(deferred.state.parallel_audit.checkpoints[ids[1]],p.parallel_audit.checkpoints[ids[1]]);
assert.throws(()=>reserve(s,{run:runA,orderedIds:ids,mode:'hourly',now,maxMaterials:2}));
const recovered=reserve(a.state,{run:runB,orderedIds:ids,now:now+7200000,maxMaterials:1});
assert.deepEqual(recovered.ids,[ids[0]]);assert.equal(recovered.state.parallel_audit.leases[ids[0]].execution_id,runB);
assert.throws(()=>complete(recovered.state,{run:runA,id:ids[0],evidence:e,now:now+7200000}));
assert.equal(recovered.state.lessons[ids[0]].count,0);
console.log('OK: lote pequeno, CI adiado sem perda de checkpoint, recuperação de reserva expirada e rejeição de dono vencido');

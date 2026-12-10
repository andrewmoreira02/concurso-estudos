// Aceite completo: exige seis shards da mesma revisão e cada URL em todas as larguras.
import {existsSync,readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
import {resolve,dirname,relative} from 'node:path';
import {execFileSync} from 'node:child_process';
import { inventory, validateInventory, validateEvidence, dependencyVersion } from './auditoria-mobile-dependencias.mjs';
const checkout=process.cwd(),publicManifest=inventory(checkout);
const revision=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),widths=[320,360,390,430,768,1280];
let pages=null,reference=null,assertions=0;const errors=[],results=[],captured=new Set();
mkdirSync('artifacts/mobile',{recursive:true});
for(const width of widths){
 const root=resolve('shards/auditoria-mobile-'+width);
 const file=resolve(root,'auditoria-mobile.json');
 if(!existsSync(file)){errors.push('Relatório ausente: '+width);continue;}
 const d=JSON.parse(readFileSync(file,'utf8'));
 if(d.revision!==revision||JSON.stringify(d.widths)!==JSON.stringify([width]))errors.push('Revisão/largura divergente: '+width);
 try{if(d.dependencyVersion!==dependencyVersion)throw Error('Versão de dependências inválida');validateInventory(d.publicManifest,publicManifest);}catch(e){errors.push(width+'px: '+e.message);}
 const urls=d.results.map(r=>r.file).sort();
 if(pages===null){pages=d.pages;reference=JSON.stringify(urls);}
 if(d.pages!==pages||d.results.length!==pages||new Set(urls).size!==pages||JSON.stringify(urls)!==reference)errors.push('Inventário divergente: '+width);
 assertions+=d.assertions||0;errors.push(...d.errors.map(e=>width+'px: '+e));
 for(const r of d.results){
  try{const entry=r.file.split('?')[0];if(r.htmlSha!==publicManifest[entry])throw Error('SHA HTML divergente: '+entry);validateEvidence(checkout,entry,publicManifest,r.dependencies,width);}catch(e){errors.push(width+'px: '+e.message);}
  if(r.width!==width)errors.push('Resultado em largura incorreta: '+r.file);
  if((width===320||width===1280)&&!r.accessibility)errors.push('axe ausente: '+width+' '+r.file);
  if(r.captureExpected<1||!Array.isArray(r.captures)||r.captureExpected!==r.captures.length)errors.push('Capturas incompletas: '+width+' '+r.file);
  for(const item of r.captures||[]){
   const source=resolve(root,item.file);
   if(!source.startsWith(root+'/')||!/^mobile\/[a-z0-9_-]+\.png$/i.test(item.file)||captured.has(item.file)||!existsSync(source)){errors.push('PNG ausente ou duplicado: '+item.file);continue;}
   const png=readFileSync(source);
   if(png.length<24||png.readUInt32BE(16)!==item.width||png.readUInt32BE(20)!==item.height){errors.push('Dimensões inválidas: '+item.file);continue;}
   captured.add(item.file);const target=resolve('artifacts',item.file);mkdirSync(dirname(target),{recursive:true});copyFileSync(source,target);
  }
  results.push(r);
 }
}
if(!pages||results.length!==pages*widths.length)errors.push('Inventário global incompleto');
if(process.env.CE_MATRIX_RESULT!=='success')errors.push('Matriz não aprovada: '+process.env.CE_MATRIX_RESULT);
const axeRules=new Map();
for(const result of results){
 for(const finding of result.accessibility?.incomplete||[]){
  const item=axeRules.get(finding.id)||{id:finding.id,impact:finding.impact||null,occurrences:0,viewports:new Set(),targets:new Set(),examples:[]};
  item.viewports.add(result.width);
  item.occurrences+=Number(finding.nodes||finding.details?.length||0);
  for(const detail of finding.details||[]){
   const target=Array.isArray(detail.target)?detail.target.join(' '):String(detail.target||'');
   if(target)item.targets.add(target);
   if(item.examples.length<5)item.examples.push({file:result.file,width:result.width,target,summary:detail.summary||''});
  }
  axeRules.set(finding.id,item);
 }
}
const axeIncompleteSummary={
 reviewRequired:axeRules.size>0,
 ruleCount:axeRules.size,
 occurrences:[...axeRules.values()].reduce((sum,item)=>sum+item.occurrences,0),
 rules:[...axeRules.values()].map(item=>({id:item.id,impact:item.impact,occurrences:item.occurrences,viewports:[...item.viewports].sort((a,b)=>a-b),uniqueTargets:item.targets.size,targets:[...item.targets].slice(0,8),examples:item.examples}))
};
const out={generatedAt:new Date().toISOString(),revision,widths,pages,assertions,errors,dependencyVersion,publicManifest,captures:captured.size,accessibilityMode:'violações automatizadas bloqueiam; inconclusivos exigem revisão manual e não são violações confirmadas',axeIncompleteSummary,results};
writeFileSync('artifacts/auditoria-mobile.json',JSON.stringify(out,null,2));
if(errors.length)throw Error(errors.length+' falhas de auditoria/consolidação: '+errors.slice(0,10).join(' | '));
console.log('SUCESSO: '+assertions+' verificações, '+results.length+' análises e '+captured.size+' capturas em '+pages+' URLs. AXE incompleto: '+axeIncompleteSummary.occurrences+' ocorrências em '+axeIncompleteSummary.ruleCount+' regras; revisão manual obrigatória.');

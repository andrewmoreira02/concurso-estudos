// Evidência de recursos públicos do checkout; nunca registra URL completa, headers ou conteúdo.
import {readFileSync,existsSync,statSync,realpathSync} from 'node:fs';
import {resolve,relative,isAbsolute,sep,posix} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
export const dependencyVersion=2;
export function blobSha(filename){
 const data=readFileSync(filename);
 return createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex');
}
const publicFile=p=>/^(?:assets\/|dados\/|aulas\/)|^[^/]+\.html$/i.test(p)&&!/(?:^|\/)(?:\.git|node_modules|private|privado|backup)(?:\/|$)/i.test(p);
export function inventory(root=process.cwd(),paths){
 const names=paths??execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
 return Object.fromEntries([...new Set(names.filter(publicFile))].sort().map(p=>{
  const absolute=resolve(root,p);
  if(!existsSync(absolute)||!statSync(absolute).isFile()||realpathSync(absolute)!==absolute)throw Error('Recurso público inválido: '+p);
  return [p,blobSha(absolute)];
 }));
}
function localPath(root,url,base){
 try{
  const u=new URL(url,base);
  if(u.protocol!=='file:'||u.host||u.username||u.password)return null;
  u.search='';u.hash='';
  const p=relative(root,fileURLToPath(u)).split(sep).join('/');
  return p&&!p.startsWith('../')&&!isAbsolute(p)&&publicFile(p)?p:null;
 }catch{return null;}
}
function references(src,ext){
 const refs=[];
 const add=(pattern,type,group=1)=>{for(const m of src.matchAll(pattern))refs.push({value:m[group],type});};
 if(ext==='html'||ext==='svg'){
  for(const m of src.matchAll(/<(link|script|img|source|video|audio|image|use|iframe|object|embed|track)\b[^>]*>/gi)){
   const tag=m[1].toLowerCase();
   for(const a of m[0].matchAll(/\b(src|href|xlink:href|poster|data|srcset)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)){
    const value=a[2]??a[3]??a[4];
    if(a[1].toLowerCase()==='srcset'){for(const part of value.split(','))refs.push({value:part.trim().split(/\s+/)[0],type:'html:'+tag+':srcset'});}
    else refs.push({value,type:'html:'+tag+':'+a[1].toLowerCase()});
   }
  }
 }
 if(['html','svg','css'].includes(ext)){
  add(/@import\s+(?:url\(\s*)?['"]([^'"]+)['"]/gi,'css:import');
  add(/url\(\s*(?:['"]([^'"]+)['"]|([^)'"\s]+))\s*\)/gi,'css:url');
  for(const m of src.matchAll(/url\(\s*([^)'"\s]+)\s*\)/gi))refs.push({value:m[1],type:'css:url'});
 }
 if(['html','js','mjs'].includes(ext)){
  add(/\b(?:import|export)\s+(?:[^;\n'"]*?\bfrom\s*)?['"]([^'"]+)['"]/g,'js:import');
  add(/\bimport\s*\(\s*['"]([^'"]+)['"]/g,'js:dynamic-import');
  add(/\bfetch\s*\(\s*['"]([^'"]+)['"]/g,'js:fetch');
  add(/\bnew\s+URL\s*\(\s*['"]([^'"]+)['"]\s*,\s*import\.meta\.url/g,'js:module-url');
 }
 if(ext==='json'){
  try{
   const walk=v=>{if(typeof v==='string'&&/^(?:\.\.?\/|(?:assets|dados|aulas)\/).+\.(?:html|json|css|js|mjs|svg|png|webp|woff2?)(?:[?#].*)?$/i.test(v))refs.push({value:v,type:'json:reference'});else if(v&&typeof v==='object')Object.values(v).forEach(walk);};
   walk(JSON.parse(src));
  }catch{}
 }
 return refs.filter(x=>x.value&&!x.value.startsWith('#')&&!/^(?:data|blob|https?|mailto|javascript|tel):|^\/\//i.test(x.value));
}
export function staticGraph(root,entry,manifest){
 const seen=new Set(),edges=new Map(),pending=[entry];
 const doc=pathToFileURL(resolve(root,entry));
 while(pending.length){
  const from=pending.pop();if(seen.has(from))continue;seen.add(from);
  if(!Object.hasOwn(manifest,from))throw Error('Entrada ausente no manifesto: '+from);
  const ext=from.split('.').pop().toLowerCase();
  if(!['html','svg','css','js','mjs','json'].includes(ext))continue;
  const base=pathToFileURL(resolve(root,from));
  for(const {value,type} of references(readFileSync(resolve(root,from),'utf8'),ext)){
   // fetch relativo ao documento; import relativo ao módulo. JSON também pode usar raiz lógica.
   const bases=type==='js:fetch'?[doc,base]:type==='json:reference'?[base,doc,pathToFileURL(root+sep)]:[base];
   for(const b of bases){
    const to=localPath(root,value,b);
    if(!to||!Object.hasOwn(manifest,to))continue;
    const edge={from,to,type};edges.set(JSON.stringify(edge),edge);if(!seen.has(to))pending.push(to);
   }
  }
 }
 return {files:[...seen].sort().map(file=>({file,sha:manifest[file]})),edges:[...edges.values()].sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))};
}
export function observeRequests(page,root,entry,manifest,width){
 const observed=new Map(),missing=new Set(),pending=new Map();let state='initial';
 const put=(request,status)=>{
  const file=localPath(root,request.url(),pathToFileURL(resolve(root,entry)));
  if(!file)return;
  if(!Object.hasOwn(manifest,file)){missing.add(file);return;}
  const key=JSON.stringify([file,state,request.resourceType()]);
  const old=observed.get(key);
  const row={from:entry,to:file,type:'request:'+request.resourceType(),state,width,status};
  if(!old||old.status==='requested'||status==='failed')observed.set(key,row);
  return key;
 };
 const onRequest=req=>{const key=put(req,'requested');if(key)pending.set(req,key);};
 const finish=(req,status)=>{const key=pending.get(req);if(key){const old=observed.get(key);observed.set(key,{...old,status});pending.delete(req);}};
 const done=req=>finish(req,'finished'),failed=req=>finish(req,'failed');
 page.on('request',onRequest);page.on('requestfinished',done);page.on('requestfailed',failed);
 return {state(next){state=next;},stop(){
  page.off('request',onRequest);page.off('requestfinished',done);page.off('requestfailed',failed);
  return {edges:[...observed.values()].sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b))),missing:[...missing].sort()};
 }};
}
export function evidenceFor(root,entry,manifest,runtime){
 const graph=staticGraph(root,entry,manifest);
 const files=new Map(graph.files.map(x=>[x.file,x]));
 for(const e of runtime.edges)files.set(e.to,{file:e.to,sha:manifest[e.to]});
 return {version:dependencyVersion,files:[...files.values()].sort((a,b)=>a.file.localeCompare(b.file)),edges:graph.edges,runtime:runtime.edges,missing:runtime.missing};
}
export function validateEvidence(root,entry,manifest,evidence,width){
 if(evidence?.version!==dependencyVersion||!Array.isArray(evidence.files)||!Array.isArray(evidence.edges)||!Array.isArray(evidence.runtime)||!Array.isArray(evidence.missing)||evidence.missing.length)throw Error('Evidência de dependências incompleta: '+entry);
 const expected=evidenceFor(root,entry,manifest,{edges:evidence.runtime,missing:[]});
 if(JSON.stringify(expected.files)!==JSON.stringify(evidence.files)||JSON.stringify(expected.edges)!==JSON.stringify(evidence.edges))throw Error('Dependências alteradas: '+entry);
 for(const e of evidence.runtime){
  if(e.from!==entry||!Object.hasOwn(manifest,e.to)||e.width!==width||!e.type.startsWith('request:')||!['initial','interactive','capture','navigation'].includes(e.state)||!['finished','requested','failed'].includes(e.status))throw Error('Aresta runtime inválida: '+entry);
 }
}
export function validateInventory(expected,current){
 if(!expected||JSON.stringify(expected)!==JSON.stringify(current))throw Error('Manifesto público alterado (inclusive dependências condicionais não acionadas)');
}

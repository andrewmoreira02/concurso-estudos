// Conversão offline. Somente ações Lido explicitamente revisadas; nunca notas ou domínio.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,readdirSync,realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,dirname,relative,isAbsolute,sep} from 'node:path';
const ROOT=fileURLToPath(new URL('../',import.meta.url));
const HEAD='| concurso | aula | subseção | ação |';
const SEP='| --- | --- | --- | --- |';
const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
const strings=x=>Array.isArray(x)&&x.every(y=>typeof y==='string');
const clean=x=>x.trim().replace(/^\x60([^\x60]+)\x60$/,'$1').trim().toLowerCase();
function examId(s){return ({casan:'casan',casan_2026:'casan',ima:'ima',ima_sc_2027:'ima'})[clean(s)]??clean(s);}
function row(parts){
 const [exam,lesson,section,action]=parts.map(clean);
 if(!/^[a-z][a-z0-9_-]+$/.test(exam)||!/^[a-z][a-z0-9-]+$/.test(lesson)||!/^[a-z0-9][a-z0-9.-]*$/.test(section)||!['lido','desmarcar'].includes(action))throw Error('Ação de leitura ou identificador inválido.');
 return {exam:examId(exam),lesson,section,action};
}
function visibleLines(md){
 let fence=null,comment=false;
 return md.split(/\r?\n/).map(line=>{
  const s=line.trim(),m=line.match(/^ {0,3}(\x60{3,}|~{3,})(.*)$/);
  if(fence){
   if(m&&m[1][0]===fence.char&&m[1].length>=fence.length&&!m[2].trim())fence=null;
   return '';
  }
  // Comentários HTML e exemplos indentados não são declarações revisadas.
  if(comment||line.includes('<!--')){
   let cursor=0;
   while(cursor<line.length){
    const token=comment?'-->':'<!--',i=line.indexOf(token,cursor);
    if(i<0)break;
    comment=!comment;cursor=i+token.length;
   }
   return '';
  }
  if(/^(?: {4}| {0,3}\t)/.test(line))return '';
  if(m){fence={char:m[1][0],length:m[1].length};return '';}
  return s;
 });
}
function parseRows(md){
 const lines=visibleLines(md),starts=lines.map((x,i)=>x.toLowerCase()===HEAD?i:-1).filter(i=>i>=0);
 if(starts.length!==1||lines[starts[0]+1]!==SEP)throw Error('Exija uma tabela explícita de revisão: '+HEAD);
 const out=[];
 for(let i=starts[0]+2;i<lines.length&&lines[i].startsWith('|');i++){
  const fields=lines[i].split('|');
  if(fields.length!==6||fields[0]||fields[5])throw Error('Linha inválida na tabela: '+(i+1));
  out.push(row(fields.slice(1,5)));
 }
 if(!out.length)throw Error('Nenhuma leitura explícita para converter.');
 return out;
}
function catalog(){
 const dir=resolve(ROOT,'dados/aulas-diarias'),known=Object.fromEntries(readdirSync(dir).filter(n=>n.endsWith('.json')).map(n=>{
  const a=JSON.parse(readFileSync(resolve(dir,n),'utf8'));
  return [a.id,{exams:[a.curriculum_exam],ids:a.modules.flatMap(m=>m.sections.map(s=>s.id)),storage:'new'}];
 }));
 const conf=JSON.parse(readFileSync(resolve(ROOT,'dados/concursos.json'),'utf8'));
 for(const l of conf.adaptive_study.lessons.filter(l=>!l.daily)){
  const html=readFileSync(resolve(ROOT,l.url),'utf8'),ids=l.sections_per_module.flatMap((n,i)=>Array.from({length:n},(_,j)=>l.id==='rlm'?'m'+(i+1)+'-s'+(j+1):l.section_prefix+'-'+(i+1)+'-'+(j+1)));
  if(ids.some(id=>!html.includes('id="'+id+'"')))throw Error('Catálogo legado divergente: '+l.id);
  const storage=['rlm','engenharia','portugues'].includes(l.id)?l.id:'new';
  if(storage==='new'&&(!html.includes('data-ce-lesson="'+l.id+'"')||ids.some(id=>!html.includes('data-ce-read="'+id+'"'))))throw Error('Controles legados divergentes: '+l.id);
  known[l.id]={exams:Object.keys(l.subjects),ids,storage};
 }
 return known;
}
function target(r,known){
 const l=Object.hasOwn(known,r.lesson)&&known[r.lesson];
 if(!l||!l.exams.includes(r.exam))throw Error('Concurso e aula sem vínculo exato.');
 let id=r.section;
 if(/^\d+\.\d+$/.test(id)&&['rlm','engenharia'].includes(l.storage)){
  const [m,n]=id.split('.');id=l.storage==='rlm'?'m'+m+'-s'+n:'etapa-'+m+'-'+n;
 }
 if(!l.ids.includes(id))throw Error('Subseção sem vínculo exato no catálogo.');
 return {id,storage:l.storage,shared:l.exams.length>1};
}
function candidates(md,known){
 const rows=[],unresolved=[];
 for(const [i,s] of visibleLines(md).entries()){
  if(!s)continue;
  // Aceita apenas enunciado explícito, não inferência de "estudado", nota ou progresso agregado.
  const m=s.match(/^(?:[-*]\s+)?(lido|desmarcar)\s*:\s*([^/]+?)\s*\/\s*([^/]+?)\s*\/\s*([^/]+?)$/i);
  if(m){try{const r=row([m[2],m[3],m[4],m[1]]),t=target(r,known);rows.push({...r,section:t.id});}catch{unresolved.push(i+1);}}
  else if(/\b(?:lido|lida|leituras?|estudado|estudada|dom[ií]nio|conclu[ií]do|conclu[ií]da)\b/i.test(s))unresolved.push(i+1);
 }
 return {rows,unresolved};
}
function merge(base,rows,known){
 if(!object(base)||base.format!=='concurso-estudos-progress'||base.version!==8||!object(base.newLessons)||!object(base.site)||!object(base.extraLocal))throw Error('Exporte um backup geral v8 válido antes de converter.');
 const copy=structuredClone(base),seen=new Set(),changes={added:0,removed:0,unchanged:0,shared:0};
 for(const r of rows){
  if(!['lido','desmarcar'].includes(r.action))throw Error('Ação inválida.');
  const t=target(r,known),key=r.lesson+':'+t.id;
  if(seen.has(key))throw Error('Ação duplicada ou conflitante na tabela.');seen.add(key);
  const mark=r.action==='lido';let was;
  if(t.storage==='portugues'){
   const doc=copy.portugues;
   if(!object(doc)||doc.lesson!=='CASAN_2026_PT_2026_11_19'||!object(doc.read)||Object.values(doc.read).some(x=>typeof x!=='boolean'))throw Error('Backup de Português inválido.');
   was=doc.read[t.id]===true;doc.read[t.id]=mark;
  }else{
   const legacy=t.storage==='rlm'||t.storage==='engenharia';
   const holder=legacy?copy[t.storage]:copy.newLessons,field=legacy?'readSubsections':r.lesson;
   if(!object(holder))throw Error('Backup legado inválido.');
   const old=holder[field]??(legacy?null:[]);
   if(!strings(old))throw Error('Leitura anterior inválida.');
   const id=legacy?t.id.replace(/^(?:m|etapa-)(\d+)-(?:s)?(\d+)$/,'$1.$2'):t.id;
   const ids=new Set(old);was=ids.has(id);
   if(mark)ids.add(id);else ids.delete(id);
   if(ids.size>100)throw Error('Limite de subseções do backup excedido.');
   holder[field]=[...ids];
  }
  if(was===mark)changes.unchanged++;else if(mark)changes.added++;else changes.removed++;
  if(t.shared)changes.shared++;
 }
 if(Object.keys(copy.newLessons).length>100)throw Error('Limite de aulas do backup excedido.');
 return {copy,changes};
}
function outside(path,existing){
 const p=resolve(path),actual=existing?realpathSync(p):resolve(realpathSync(dirname(p)),p.split(sep).at(-1));
 const rel=relative(realpathSync(ROOT),actual);
 if(rel===''||(!rel.startsWith('..'+sep)&&rel!=='..'&&!isAbsolute(rel)))throw Error('Arquivos privados devem ficar fora do repositório.');
 return actual;
}
function readPrivate(path){return readFileSync(outside(path,true),'utf8');}
if(process.argv.includes('--test')){
 const b={format:'concurso-estudos-progress',version:8,newLessons:{'ima-aula':['d24-1-1']},site:{questionLogs:[{id:'sintetico'}]},extraLocal:{},registration:{ima:false},rlm:{readSubsections:['1.1'],readModules:['m1']},engenharia:{readSubsections:[],readChapters:['sec1']},portugues:{lesson:'CASAN_2026_PT_2026_11_19',read:{},settings:{autoMark:false}}};
 const known={'ima-aula':{exams:['ima'],ids:['d24-1-1','d24-1-2'],storage:'new'},rlm:{exams:['ima','casan'],ids:['m1-s1','m6-s1'],storage:'rlm'},engenharia:{exams:['ima','casan'],ids:['etapa-1-2'],storage:'engenharia'},portugues:{exams:['ima','casan'],ids:['pt19-1-1'],storage:'portugues'}};
 const rows=parseRows('Texto sem inferência\n'+HEAD+'\n'+SEP+'\n| IMA_SC_2027 | ima-aula | d24-1-2 | lido |');
 const result=merge(b,rows,known);
 assert.deepEqual(result.copy.newLessons['ima-aula'],['d24-1-1','d24-1-2']);
 assert.deepEqual(result.copy.site,b.site);assert.deepEqual(b.newLessons['ima-aula'],['d24-1-1']);assert.equal(result.changes.added,1);
 assert.deepEqual(merge(result.copy,[{...rows[0],action:'desmarcar'}],known).copy.newLessons['ima-aula'],['d24-1-1']);
 assert.throws(()=>merge(b,[...rows,...rows],known));assert.throws(()=>merge(b,[{...rows[0],exam:'casan'}],known));
 assert.throws(()=>merge(b,[{...rows[0],section:'d24-1-9'}],known));assert.throws(()=>parseRows('Estudado: aula 1'));
 const legacy=[row(['CASAN_2026','rlm','6.1','lido']),row(['ima','engenharia','1.2','lido']),row(['casan','portugues','pt19-1-1','lido'])];
 const v=merge(b,legacy,known);assert.deepEqual(v.copy.rlm.readSubsections,['1.1','6.1']);assert.deepEqual(v.copy.rlm.readModules,b.rlm.readModules);assert.deepEqual(v.copy.engenharia.readSubsections,['1.2']);assert.equal(v.copy.portugues.read['pt19-1-1'],true);assert.equal(v.changes.shared,3);assert.deepEqual(v.copy.newLessons,b.newLessons);
 assert.throws(()=>merge(b,[legacy[0],{...legacy[0],exam:'ima',section:'m6-s1'}],known));
 assert.equal(merge(v.copy,legacy,known).changes.unchanged,3);
 const c=candidates('Estudado RLM\nLido: CASAN_2026 / rlm / 6.1\nLido: ima / rlm / 99.9\n~~~\nLido: ima / rlm / 6.1\n~~~',known);
 assert.equal(c.rows.length,1);assert.deepEqual(c.unresolved,[1,3]);
 const hidden='Lido: ima / rlm / 6.1',fenced=['~~~~markdown','~~~',hidden,'~~~~ not a closer',hidden,'~~~~',hidden].join('\n');
 assert.equal(candidates(fenced,known).rows.length,1);
 const ticks='\x60'.repeat(4),shortTicks='\x60'.repeat(3);
 assert.equal(candidates([ticks+'md',shortTicks,hidden,ticks,hidden].join('\n'),known).rows.length,1);
 assert.equal(candidates(['<!--',hidden,'-->', '    '+hidden,'\t'+hidden,hidden].join('\n'),known).rows.length,1);
 const table=HEAD+'\n'+SEP+'\n| ima | ima-aula | d24-1-2 | lido |';
 assert.throws(()=>parseRows(['~~~~','~~~',table,'~~~~'].join('\n')));
 assert.throws(()=>parseRows('<!--\n'+table+'\n-->'));
 assert.throws(()=>parseRows(table.split('\n').map(s=>'    '+s).join('\n')));
 assert.equal(parseRows(['~~~~','~~~',table,'~~~~',table].join('\n')).length,1);

 assert.throws(()=>outside(ROOT,true));
 const real=catalog();assert.equal(real.rlm.ids.length,71);assert.equal(real.engenharia.ids.length,37);assert.equal(real.portugues.ids.length,21);
 console.log('Importação offline: catálogo real, prévia, leitura legada, revisão de candidatos, isolamento, duplicatas e reversibilidade aprovados.');
}else{
 const args=process.argv.slice(2),known=catalog();
 if(args[0]==='--candidates'&&args.length===2){
  const c=candidates(readPrivate(args[1]),known);
  console.log(HEAD+'\n'+SEP);for(const r of c.rows)console.log('| '+[r.exam,r.lesson,r.section,r.action].join(' | ')+' |');
  console.log('\nCandidatos somente para revisão humana. Linhas ambíguas ou sem vínculo: '+(c.unresolved.join(', ')||'nenhuma')+'. Nenhum backup alterado.');
 }else{
  const preview=args[0]==='--preview';if(preview)args.shift();
  const [markdown,backup,output]=args;
  if(args.length!==(preview?2:3))throw Error('Uso: --candidates /fora/historico.md | --preview /fora/revisado.md /fora/backup-v8.json | /fora/revisado.md /fora/backup-v8.json /fora/novo-backup.json');
  const result=merge(JSON.parse(readPrivate(backup)),parseRows(readPrivate(markdown)),known);
  console.log('Prévia: '+JSON.stringify(result.changes)+'. Shared = página de acervo compartilhada; não cria leitura em outra aula, nota ou estudo confirmado.');
  if(!preview){writeFileSync(outside(output,false),JSON.stringify(result.copy,null,2)+'\n',{flag:'wx',mode:0o600});console.log('Backup derivado criado localmente; confira e restaure manualmente. Nenhum dado transmitido.');}
 }
}

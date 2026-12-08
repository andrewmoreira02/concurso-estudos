// Conversão offline de registros explícitos e revisados; não interpreta narrativas nem notas.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,readdirSync,realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,dirname,relative,isAbsolute,sep} from 'node:path';
const ROOT=fileURLToPath(new URL('../',import.meta.url));
const HEAD='| concurso | aula | subseção | ação |';
const SEP='| --- | --- | --- | --- |';
function parseRows(md){
 const lines=md.split(/\r?\n/).map(x=>x.trim());
 const starts=lines.map((x,i)=>x===HEAD?i:-1).filter(i=>i>=0);
 if(starts.length!==1||lines[starts[0]+1]!==SEP)throw Error('Exija uma tabela explícita de revisão: '+HEAD);
 const out=[];
 for(let i=starts[0]+2;i<lines.length&&lines[i].startsWith('|');i++){
  const m=lines[i].match(/^\|\s*([a-z][a-z0-9_-]+)\s*\|\s*([a-z][a-z0-9-]+)\s*\|\s*([a-z][a-z0-9-]+)\s*\|\s*(lido|desmarcar)\s*\|$/);
  if(!m)throw Error('Linha inválida na tabela revisada: '+(i+1));
  out.push({exam:m[1],lesson:m[2],section:m[3],action:m[4]});
 }
 if(!out.length)throw Error('Nenhuma leitura explícita para converter.');
 return out;
}
function catalog(){
 const dir=resolve(ROOT,'dados/aulas-diarias');
 return Object.fromEntries(readdirSync(dir).filter(n=>n.endsWith('.json')).map(n=>{
  const a=JSON.parse(readFileSync(resolve(dir,n),'utf8'));
  return [a.id,{exam:a.curriculum_exam,ids:a.modules.flatMap(m=>m.sections.map(s=>s.id))}];
 }));
}
function merge(base,rows,known){
 if(!base||base.format!=='concurso-estudos-progress'||base.version!==8||!base.newLessons||Array.isArray(base.newLessons)||typeof base.newLessons!=='object'||!base.site||!base.extraLocal)throw Error('Exporte um backup geral v8 válido antes de converter.');
 const copy=structuredClone(base),seen=new Set();
 for(const row of rows){
  if(!Object.hasOwn(known,row.lesson)||known[row.lesson].exam!==row.exam||!known[row.lesson].ids.includes(row.section)||!/^[a-z][a-z0-9-]{1,18}-[1-9]\d?-[1-9]\d?$/.test(row.section))throw Error('Concurso, aula ou subseção sem vínculo exato no catálogo.');
  const key=row.lesson+':'+row.section;
  if(seen.has(key))throw Error('Ação duplicada ou conflitante na tabela.');
  seen.add(key);
  const old=copy.newLessons[row.lesson]??[];
  if(!Array.isArray(old)||old.some(id=>typeof id!=='string'))throw Error('Leitura anterior inválida.');
  const ids=new Set(old);
  if(row.action==='lido')ids.add(row.section);else ids.delete(row.section);
  if(ids.size>100)throw Error('Limite de subseções do backup excedido.');
  copy.newLessons[row.lesson]=[...ids];
 }
 if(Object.keys(copy.newLessons).length>100)throw Error('Limite de aulas do backup excedido.');
 // Outros registros, datas, notas, avaliações, preferências e revisões permanecem byte-semanticamente iguais.
 return copy;
}
function outside(path,existing){
 const p=resolve(path),actual=existing?realpathSync(p):resolve(realpathSync(dirname(p)),p.split(sep).at(-1));
 const rel=relative(realpathSync(ROOT),actual);
 if(rel===''||(!rel.startsWith('..'+sep)&&rel!=='..'&&!isAbsolute(rel)))throw Error('Arquivos privados devem ficar fora do repositório.');
 return actual;
}
if(process.argv.includes('--test')){
 const b={format:'concurso-estudos-progress',version:8,newLessons:{'ima-aula':['d24-1-1']},site:{questionLogs:[{id:'sintetico'}]},extraLocal:{},registration:{ima:false}};
 const known={'ima-aula':{exam:'ima',ids:['d24-1-1','d24-1-2']}};
 const row='| ima | ima-aula | d24-1-2 | lido |';
 const rows=parseRows('Texto sem inferência\n'+HEAD+'\n'+SEP+'\n'+row);
 const result=merge(b,rows,known);
 assert.deepEqual(result.newLessons['ima-aula'],['d24-1-1','d24-1-2']);
 assert.deepEqual(result.site,b.site);assert.deepEqual(b.newLessons['ima-aula'],['d24-1-1']);
 assert.deepEqual(merge(result,[{...rows[0],action:'desmarcar'}],known).newLessons['ima-aula'],['d24-1-1']);
 assert.throws(()=>merge(b,[...rows,...rows],known));assert.throws(()=>merge(b,[{...rows[0],exam:'casan'}],known));
 assert.throws(()=>merge(b,[{...rows[0],section:'d24-1-9'}],known));assert.throws(()=>parseRows('Estudado: aula 1'));
 assert.throws(()=>outside(ROOT,true));
 console.log('Importação offline: vínculo exato, reversibilidade, isolamento, conflitos e preservação aprovados.');
}else{
 const [markdown,backup,output,...rest]=process.argv.slice(2);
 if(!markdown||!backup||!output||rest.length)throw Error('Uso: node scripts/importar-historico-privado.mjs /fora/revisado.md /fora/backup-v8.json /fora/novo-backup.json');
 const md=readFileSync(outside(markdown,true),'utf8'),base=JSON.parse(readFileSync(outside(backup,true),'utf8'));
 const rows=parseRows(md),result=merge(base,rows,catalog());
 writeFileSync(outside(output,false),JSON.stringify(result,null,2)+'\n',{flag:'wx',mode:0o600});
 console.log('Backup derivado criado localmente; confira e restaure manualmente. Nenhum dado transmitido.');
}

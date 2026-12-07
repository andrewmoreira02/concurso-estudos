// Consulta pública somente leitura. Nunca modifica concursos.json ou dados privados.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const manifest=JSON.parse(readFileSync(new URL('../dados/fontes-oficiais-monitoramento.json',import.meta.url),'utf8'));
function clean(html){return html.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/g,' ').replace(/&ordm;|&#186;/g,'º').replace(/&amp;/g,'&').normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/\s+/g,' ').trim().toLowerCase();}
function inspect(source,html){
 const text=clean(html),missing=[source.contest_marker,...source.document_markers].filter(s=>!text.includes(clean(s)));
 if(missing.length)return {exam:source.exam,status:'inconclusivo',missing,reason:'Página sem marcadores oficiais esperados; não interpretar como ausência de alteração.'};
 const errata=[...new Set([...text.matchAll(/(?:errata|retifica(?:cao|coes))\s*(?:n\s*[.º°o]*\s*)?(\d{1,3})\b(?!\s*\/)/g)].map(m=>Number(m[1])))].sort((a,b)=>a-b);
 const unknown=Array.isArray(source.expected_errata)?errata.filter(n=>!source.expected_errata.includes(n)):[];
 const candidates=[...new Set([...html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map(m=>clean(m[1])).filter(t=>/edital|errata|retifica|gabarito|cronograma/.test(t)&&t.length<350))];
 return {exam:source.exam,status:unknown.length?'possivel_alteracao':'consulta_ok_revisao_humana',errata,unknown,candidates,reason:'Comparar publicações e documentos oficiais; sem atualização automática.'};
}
if(process.argv.includes('--test')){
 const f={exam:'x',contest_marker:'Concurso Sintético',document_markers:['Edital','Errata n.º 01'],expected_errata:[1]};
 assert.equal(inspect(f,'<h1>Concurso Sintético</h1><a>Edital</a><a>Errata n.º 01</a>').status,'consulta_ok_revisao_humana');
 assert.equal(inspect(f,'Concurso Sintético Edital Errata n.º 01 Errata n.º 02').status,'possivel_alteracao');
 assert.equal(inspect(f,'Concurso Sintético Edital com errata 04/11/2026 Errata n.º 01 12/11/2026').status,'consulta_ok_revisao_humana');
 assert.equal(inspect(f,'Página indisponível').status,'inconclusivo');
 console.log('Monitor de fontes: detecção de retificação e resposta inconclusiva aprovadas.');
}else{
 const rows=await Promise.all(manifest.sources.map(async s=>{try{const r=await fetch(s.url,{signal:AbortSignal.timeout(15000),headers:{'user-agent':'ConcursoEstudos/1.0 (consulta de publicações oficiais)'}});if(!r.ok)throw Error('HTTP '+r.status);return {...inspect(s,await r.text()),url:s.url};}catch(e){return {exam:s.exam,url:s.url,status:'inconclusivo',reason:String(e.message)};}}));
 const result={checked_at:new Date().toISOString(),sources:rows};console.log(JSON.stringify(result,null,2));mkdirSync('artifacts/fontes-oficiais',{recursive:true});writeFileSync('artifacts/fontes-oficiais/consulta.json',JSON.stringify(result,null,2));
}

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
// A listagem reúne vários concursos: reconhecer somente o cartão inequívoco do edital superior CASAN.
function inspectCasanStatus(html){
 const text=clean(html);
 const prefix=/casan\s*[-–—]\s*companhia catarinense de aguas e saneamento\s*[-–—]\s*sc\s+concurso publico\s+n\s*[.º°o]*\s*003\/2026\s*[-–—]\s*cargos de nivel superior\s*[-–—]\s*/g;
 const candidates=[];
 for(const m of text.matchAll(prefix)){
  const rest=text.slice(m.index+m[0].length,m.index+m[0].length+230);
  const preliminary=rest.match(/^(?:divulgados?|publicados?)\s+o gabarito preliminar e o caderno de questoes(?: da prova objetiva)?/);
  const definitive=rest.match(/^(?:divulgados?|publicados?)\s+(?:o\s+)?gabarito (?:definitivo|pos[-\s]recursos)(?: da prova objetiva)?/);
  if(definitive)candidates.push({status:'publicacao_pos_recursos_anunciada',excerpt:definitive[0]});
  else if(preliminary)candidates.push({status:'publicacao_preliminar_anunciada',excerpt:preliminary[0]});
 }
 if(!candidates.length)return {status:'inconclusivo',reason:'Listagem sem aviso inequivocamente associado ao edital CASAN 003/2026; não inferir ausência de publicação.'};
 const unique=[...new Set(candidates.map(x=>x.status))];
 if(unique.length!==1)return {status:'inconclusivo',reason:'Avisos conflitantes na listagem CASAN; conferir diretamente.'};
 return {...candidates[0],reason:'Aviso oficial de publicação; não verifica conteúdo, versão do documento, respostas ou desempenho.'};
}
async function fetchHtml(url,request=fetch,pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))){
 const attempts=[];
 for(let i=0;i<3;i++){
  try{
   const r=await request(url,{signal:AbortSignal.timeout(15000),headers:{'user-agent':'ConcursoEstudos/1.0 (consulta de publicações oficiais)','accept':'text/html,application/xhtml+xml'}});
   if(!r.ok){const e=Error('HTTP '+r.status);e.status=r.status;throw e;}
   return await r.text();
  }catch(e){
   attempts.push(String(e.message));
   // Proibição/ausência não é falha transitória; não tentar contornar controles.
   if(e.status && ![408,429,500,502,503,504].includes(e.status))break;
   if(i<2)await pause(500*(2**i));
  }
 }
 throw Error('Consulta inconclusiva: '+attempts.join(' / '));
}
async function inspectSource(source){
 let primary;
 try{primary={...inspect(source,await fetchHtml(source.url)),url:source.url};}
 catch(e){primary={exam:source.exam,url:source.url,status:'inconclusivo',reason:String(e.message)};}
 if(primary.status!=='inconclusivo'||!source.status_fallback||source.exam!=='casan')return primary;
 let fallback;
 try{fallback={...inspectCasanStatus(await fetchHtml(source.status_fallback)),url:source.status_fallback};}
 catch(e){fallback={status:'inconclusivo',url:source.status_fallback,reason:String(e.message)};}
 return {...primary,primary_status:primary.status,status:fallback.status,fallback,reason:fallback.reason};
}
if(process.argv.includes('--test')){
 const f={exam:'x',contest_marker:'Concurso Sintético',document_markers:['Edital','Errata n.º 01'],expected_errata:[1]};
 assert.equal(inspect(f,'<h1>Concurso Sintético</h1><a>Edital</a><a>Errata n.º 01</a>').status,'consulta_ok_revisao_humana');
 assert.equal(inspect(f,'Concurso Sintético Edital Errata n.º 01 Errata n.º 02').status,'possivel_alteracao');
 assert.equal(inspect(f,'Concurso Sintético Edital com errata 04/11/2026 Errata n.º 01 12/11/2026').status,'consulta_ok_revisao_humana');
 assert.equal(inspect(f,'Página indisponível').status,'inconclusivo');
 const superior='CASAN - COMPANHIA CATARINENSE DE ÁGUAS E SANEAMENTO - SC Concurso Público Nº 003/2026 - Cargos de Nível Superior - ';
 const tecnico='CASAN - COMPANHIA CATARINENSE DE ÁGUAS E SANEAMENTO - SC Concurso Público Nº 002/2026 - Cargos de Nível Técnico - ';
 assert.equal(inspectCasanStatus(superior+'Divulgados o Gabarito Preliminar e o Caderno de Questões da Prova Objetiva.').status,'publicacao_preliminar_anunciada');
 assert.equal(inspectCasanStatus(superior+'Publicado o Gabarito Definitivo da Prova Objetiva.').status,'publicacao_pos_recursos_anunciada');
 assert.equal(inspectCasanStatus(tecnico+'Publicado o Gabarito Definitivo. '+superior+'Breve publicação.').status,'inconclusivo');
 assert.equal(inspectCasanStatus(superior+'Em análise. TJ/PA - Publicado o Gabarito Definitivo.').status,'inconclusivo');
 assert.equal(inspectCasanStatus(superior+'Publicado o Gabarito Definitivo. '+superior+'Divulgados o Gabarito Preliminar e o Caderno de Questões.').status,'inconclusivo');
 let calls=0;const noop=async()=>{};
 assert.equal(await fetchHtml('https://example.invalid',async()=>{calls++;if(calls===1)throw Error('timeout sintético');return {ok:true,text:async()=> 'ok'};},noop),'ok');assert.equal(calls,2);
 calls=0;await assert.rejects(fetchHtml('https://example.invalid',async()=>{calls++;return {ok:false,status:403};},noop),/403/);assert.equal(calls,1);
 calls=0;await assert.rejects(fetchHtml('https://example.invalid',async()=>{calls++;return {ok:false,status:503};},noop),/503/);assert.equal(calls,3);
 console.log('Monitor de fontes: retificações, aviso CASAN superior, isolamento entre concursos e resposta inconclusiva aprovados.');
}else{
 const rows=await Promise.all(manifest.sources.map(inspectSource));
 const result={checked_at:new Date().toISOString(),sources:rows};console.log(JSON.stringify(result,null,2));mkdirSync('artifacts/fontes-oficiais',{recursive:true});writeFileSync('artifacts/fontes-oficiais/consulta.json',JSON.stringify(result,null,2));
}

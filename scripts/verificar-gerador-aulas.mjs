import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {renderLesson} from "./gerar-aula.mjs";
const d=JSON.parse(readFileSync(new URL("../modelos/aula-diaria.exemplo.json",import.meta.url),"utf8"));
const html=renderLesson(d);
assert.equal((html.match(/data-ce-read=/g)||[]).length,2);
assert.equal((html.match(/data-ce-nav=/g)||[]).length,2);
assert.match(html,/max="2"/);
assert.match(html,/data-ce-lesson="modelo-aula-diaria"/);
assert.ok(html.indexOf("Conclusão:")<html.indexOf('data-ce-read="controle-versao"'));
assert.match(html,/git commit -m &quot;/);
assert.throws(()=>renderLesson({...d,sources:[{label:"x",url:"javascript:alert(1)"}]}));
const dup=structuredClone(d);dup.modules[0].sections[1].id=dup.modules[0].sections[0].id;assert.throws(()=>renderLesson(dup),/repetido/);
const empty=structuredClone(d);empty.modules[0].sections[0].blocks=[];assert.throws(()=>renderLesson(empty),/vazia/);
console.log("Validação estrutural do gerador aprovada; não substitui teste de navegador.");

// Lote editorial já limpo: não permitir reintrodução de recados de planejamento.
for (const slug of ["ima-2026-11-24","ima-2026-11-25","ima-2026-11-26","ima-2026-11-27","ima-2026-11-28","ima-2026-11-29","ima-2026-12-07","ima-2026-12-08","ima-2026-12-09","ima-2026-12-10","ima-2026-12-11"]) {
 const source=JSON.parse(readFileSync(new URL("../dados/aulas-diarias/"+slug+".json",import.meta.url),"utf8"));
 const rendered=renderLesson(source);
 assert.doesNotMatch(source.description,/núcleo sugerido|aula diária de \d+ minutos|tempo disponível|ajuste conforme disponibilidade|leitura não comprova estudo/i,slug);
 assert.doesNotMatch(rendered,/Núcleo sugerido: 55 minutos|Ajuste ao tempo disponível|concentre-se nas lacunas/i,slug);
 assert.equal((rendered.match(/data-ce-read=/g)||[]).length,source.modules.reduce((n,m)=>n+m.sections.length,0),slug);
 const catalog=readFileSync(new URL("../aulas.html",import.meta.url),"utf8");
 const card=catalog.match(new RegExp('<article class="card course catalog-card" data-lesson-id="'+slug+'"[^]*?</article>'))?.[0];
 assert.ok(card,slug);assert.doesNotMatch(card,/núcleo sugerido|aula diária de \d+ minutos|tempo disponível/i,slug);
}

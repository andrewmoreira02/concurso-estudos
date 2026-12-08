import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {renderLesson} from "./gerar-aula.mjs";
import {editorialSlugs,editorialDescriptionPattern,editorialBodyPattern} from "./limpeza-editorial.mjs";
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

// Bloquear recados de planejamento em materiais limpos e quaisquer aulas novas.
assert.match('Núcleo sugerido: 105 minutos de teoria',editorialDescriptionPattern);
assert.match('Ajuste à disponibilidade.',editorialDescriptionPattern);
assert.match('Núcleo regular de estudo: teoria, exemplos e recuperação.',editorialDescriptionPattern);
assert.match('Publicação não comprova estudo.',editorialDescriptionPattern);
assert.match('Núcleo sugerido de 120 minutos: teoria.',editorialBodyPattern);
assert.match('Núcleo regular: teoria.',editorialBodyPattern);
assert.doesNotMatch('Princípios de contagem e probabilidade.',editorialBodyPattern);
assert.doesNotMatch('Planejamento público, orçamento e receitas',editorialDescriptionPattern);
for (const slug of editorialSlugs()) {
 const source=JSON.parse(readFileSync(new URL("../dados/aulas-diarias/"+slug+".json",import.meta.url),"utf8"));
 const rendered=renderLesson(source);
 assert.doesNotMatch(source.description,editorialDescriptionPattern,slug);
 assert.doesNotMatch(rendered,editorialBodyPattern,slug);
 assert.equal((rendered.match(/data-ce-read=/g)||[]).length,source.modules.reduce((n,m)=>n+m.sections.length,0),slug);
 const catalog=readFileSync(new URL("../aulas.html",import.meta.url),"utf8");
 const card=catalog.match(new RegExp('<article class="card course catalog-card" data-lesson-id="'+slug+'"[^]*?</article>'))?.[0];
 assert.ok(card,slug);assert.doesNotMatch(card,editorialDescriptionPattern,slug);
}

// Demonstrações: contrato, escape, dependências condicionais e preservação de leitura.
const aulaComDemo=JSON.parse(readFileSync(new URL("../dados/aulas-diarias/ima-2026-11-24.json",import.meta.url),"utf8"));
const resultadoDemo=renderLesson(aulaComDemo);
assert.equal((resultadoDemo.match(/data-ce-demo aria-label=/g)||[]).length,5);
assert.equal((resultadoDemo.match(/data-ce-read=/g)||[]).length,6);
assert.match(resultadoDemo,/assets\/demonstracoes\.js/);
assert.doesNotMatch(html,/assets\/demonstracoes\.js/);
assert.doesNotMatch(resultadoDemo,/<code>[^<]*assert /);
assert.match(resultadoDemo,/busca binária: 2 sondagens/);
assert.match(resultadoDemo,/print\(soma_recursiva\(4\)\) → 10/);
const invalida=structuredClone(aulaComDemo);invalida.modules[0].sections[0].blocks.find(b=>b.type==="demo").steps=[];assert.throws(()=>renderLesson(invalida),/2–30/);

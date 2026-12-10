// Proteção editorial compartilhada: todas as aulas diárias entram na verificação.
// Não criar exceções; corrigir a fonte ou o template responsável.
import {readdirSync} from "node:fs";
import assert from "node:assert/strict";
export const pendingEditorialSlugs = Object.freeze([]);
export const editorialDescriptionPattern = /núcleo (?:sugerido|regular)|publicação não comprova estudo|aula diária de \d+ minutos|tempo disponível|ajust(?:e|ar) (?:ao tempo|à disponibilidade|conforme disponibilidade)|leitura não comprova estudo|extensão opcional conforme disponibilidade/i;
export const editorialBodyPattern = /Núcleo sugerido(?::| de \d+ minutos)|Núcleo regular(?: de estudo)?:|publicação não comprova estudo|Ajuste ao tempo disponível|concentre-se nas lacunas/i;
export const editorialTemplatePattern = /Material editorial reutilizado da aula aprofundada original/i;
export function editorialSlugs(){
 const ids=readdirSync(new URL("../dados/aulas-diarias/",import.meta.url)).filter(x=>x.endsWith(".json")).map(x=>x.slice(0,-5)).sort();
 const pending=new Set(pendingEditorialSlugs);
 assert.equal(pending.size,0,"A proteção editorial não admite exceções.");
 return ids;
}

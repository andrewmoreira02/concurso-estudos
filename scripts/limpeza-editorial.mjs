// Exceções temporárias da migração editorial: somente materiais anteriores à proteção.
// Remover IDs à medida que cada material for limpo. Nunca acrescentar aulas novas.
import {readdirSync} from "node:fs";
import assert from "node:assert/strict";
export const pendingEditorialSlugs = Object.freeze([
  "ima-2027-01-25",
  "revisao-casan-ima"
]);
export const editorialDescriptionPattern = /núcleo (?:sugerido|regular)|publicação não comprova estudo|aula diária de \d+ minutos|tempo disponível|ajust(?:e|ar) (?:ao tempo|à disponibilidade|conforme disponibilidade)|leitura não comprova estudo|extensão opcional conforme disponibilidade/i;
export const editorialBodyPattern = /Núcleo sugerido(?::| de \d+ minutos)|Núcleo regular(?: de estudo)?:|publicação não comprova estudo|Ajuste ao tempo disponível|concentre-se nas lacunas/i;
export function editorialSlugs(){
 const ids=readdirSync(new URL("../dados/aulas-diarias/",import.meta.url)).filter(x=>x.endsWith(".json")).map(x=>x.slice(0,-5)).sort();
 const pending=new Set(pendingEditorialSlugs);
 assert.equal(pending.size,pendingEditorialSlugs.length,"Exceções editoriais duplicadas");
 for(const id of pending)assert(ids.includes(id),"Exceção editorial obsoleta: "+id);
 return ids.filter(id=>!pending.has(id));
}

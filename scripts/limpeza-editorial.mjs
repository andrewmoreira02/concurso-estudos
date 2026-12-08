// Exceções temporárias da migração editorial: somente materiais anteriores à proteção.
// Remover IDs à medida que cada material for limpo. Nunca acrescentar aulas novas.
import {readdirSync} from "node:fs";
import assert from "node:assert/strict";
export const pendingEditorialSlugs = Object.freeze([
  "ima-2026-12-12",
  "ima-2026-12-14",
  "ima-2026-12-15",
  "ima-2026-12-16",
  "ima-2026-12-17",
  "ima-2026-12-18",
  "ima-2026-12-19",
  "ima-2026-12-21",
  "ima-2026-12-22",
  "ima-2026-12-23",
  "ima-2026-12-24",
  "ima-2026-12-26",
  "ima-2026-12-28",
  "ima-2026-12-29",
  "ima-2026-12-30",
  "ima-2026-12-31",
  "ima-2027-01-02",
  "ima-2027-01-04",
  "ima-2027-01-05",
  "ima-2027-01-06",
  "ima-2027-01-07",
  "ima-2027-01-08",
  "ima-2027-01-09",
  "ima-2027-01-11",
  "ima-2027-01-12",
  "ima-2027-01-13",
  "ima-2027-01-14",
  "ima-2027-01-15",
  "ima-2027-01-16",
  "ima-2027-01-18",
  "ima-2027-01-19",
  "ima-2027-01-20",
  "ima-2027-01-21",
  "ima-2027-01-22",
  "ima-2027-01-23",
  "ima-2027-01-25",
  "revisao-casan-ima"
]);
export const editorialDescriptionPattern = /núcleo sugerido|aula diária de \d+ minutos|tempo disponível|ajust(?:e|ar) (?:ao tempo|à disponibilidade|conforme disponibilidade)|leitura não comprova estudo|extensão opcional conforme disponibilidade/i;
export const editorialBodyPattern = /Núcleo sugerido: 55 minutos|Ajuste ao tempo disponível|concentre-se nas lacunas/i;
export function editorialSlugs(){
 const ids=readdirSync(new URL("../dados/aulas-diarias/",import.meta.url)).filter(x=>x.endsWith(".json")).map(x=>x.slice(0,-5)).sort();
 const pending=new Set(pendingEditorialSlugs);
 assert.equal(pending.size,pendingEditorialSlugs.length,"Exceções editoriais duplicadas");
 for(const id of pending)assert(ids.includes(id),"Exceção editorial obsoleta: "+id);
 return ids.filter(id=>!pending.has(id));
}

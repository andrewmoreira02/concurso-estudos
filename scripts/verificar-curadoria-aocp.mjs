// Regressão editorial e documental: só materiais públicos e dados estruturais.
// Não consulta Supabase, não acessa nem gera registros de leitura pessoais.
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const load=async path=>readFile(path,'utf8');
// A curadoria de 50 itens permanece no snapshot histórico Git (não publicado).
assert(!existsSync('dados/fontes-aocp-joinville-2025.json'),'Metadados exclusivos AOCP ainda publicados');
const doc=await load('docs/CURADORIA_CASAN_IMA.md');
assert(doc.includes('## Decisão individual dos 38 itens'),'Registro histórico de curadoria ausente');
const eng=await load('aulas/engenharia-qualidade.html');
const engIds=['etapa-1-3','etapa-2-1','etapa-2-2','etapa-2-4','etapa-2-5','etapa-3-1','etapa-4-3','etapa-5-2','etapa-6-2','etapa-8-1','etapa-9-2','etapa-10-3'];
assert.equal([...eng.matchAll(/class="step-marker"[^>]*id="etapa-\d+-\d+"/g)].length,37);
assert.equal([...eng.matchAll(/class="ce-end-reading"/g)].length,37);
for(const id of engIds){
 const p=eng.indexOf('id="'+id+'"'),f=eng.indexOf('<div class="ce-end-reading"',p),next=eng.indexOf('<div class="step-marker"',p+10);
 assert(p>0&&f>p&&(next<0||f<next),'Controle do fim da subseção '+id+' não encontrado');
 assert(f-p>600,'Subseção de Engenharia ainda superficial: '+id);
}
const rlm=await load('aulas/rlm.html');
assert.equal([...rlm.matchAll(/<h[34][^>]*data-lesson-step="\d+\.\d+"/g)].length,71);
assert.equal(rlm.split('lesson-depth-extra-20261120').length-1,13,'13 subseções RLM precisam dos novos exemplos');
console.log('SUCESSO: curadoria histórica preservada; 12 etapas Engenharia e 13 RLM aprofundadas; metadados exclusivos ausentes.');

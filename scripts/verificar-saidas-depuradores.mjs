// Executa os programas publicados e confronta stdout com o roteiro e com o DOM.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';

// Eventos independentes, auditados contra as instruções de impressão de cada programa.
// Índices humanos após a divisão das etapas de impressão 01 e 04.
const A01 = [
 [18,19],[10,19],[14,16,18,21,23,25],[11,12,13],
 [5,8,12,14],[11,14],[14],[21,26],[12],[17],[5,8,12],
 [3,9],[3,7,11],[4,9,13,16],[5,8,9],[4,8,12]
];
function executar(codigo) {
 const pasta=mkdtempSync(join(tmpdir(),'ce-stdout-'));
 try {
  const python=codigo.language==='python';
  assert.ok(python||codigo.language==='java','Linguagem não suportada');
  const arquivo=join(pasta,python?'programa.py':'Demonstracao.java');
  writeFileSync(arquivo,codigo.code,'utf8');
  const resultado=spawnSync(python?'python3':'java',[arquivo],{encoding:'utf8',cwd:pasta,timeout:30000,maxBuffer:1024*1024});
  assert.ifError(resultado.error);
  assert.equal(resultado.status,0,resultado.stderr);
  assert.equal(resultado.stderr,'','Programa não deve emitir erros');
  return resultado.stdout.replace(/\r\n/g,'\n').replace(/\n$/,'').split('\n');
 } finally {rmSync(pasta,{recursive:true,force:true});}
}
export function verificarSaidas(fonte='dados/aulas-diarias/ima-2026-11-24.json',eventos=A01) {
 const aula=JSON.parse(readFileSync(fonte,'utf8')), exemplos=[];
 for(const modulo of aula.modules)for(const secao of modulo.sections)for(let i=0;i<secao.blocks.length;i++){
  const bloco=secao.blocks[i];
  if(bloco.type==='demo'&&bloco.integrate_code)exemplos.push({demo:bloco,codigo:secao.blocks[i-1]});
 }
 assert.equal(exemplos.length,eventos.length);
 return exemplos.map(({demo,codigo},i)=>{
  const stdout=executar(codigo), impressoes=eventos[i], linhas=codigo.code.split('\n'), esperado=[];
  assert.equal(stdout.length,impressoes.length,demo.title+' — número de impressões');
  assert.equal(new Set(impressoes).size,impressoes.length);
  let acumulado=[];
  demo.steps.forEach((etapa,k)=>{
   if(impressoes.includes(k+1)){
    assert.match(linhas[etapa.line-1],/(?:\bprint\s*\(|System\.out\.println\s*\()/,demo.title+' — linha de impressão');
    acumulado.push(stdout[acumulado.length]);
   }
   const grupos=(etapa.visuals||[]).filter(g=>g.kind==='output');
   assert.equal(grupos.length,acumulado.length?1:0,demo.title+' — painel por etapa '+(k+1));
   const real=grupos.flatMap(g=>g.cells.map(c=>c.value));
   assert.deepEqual(real,acumulado,demo.title+' — prefixo da etapa '+(k+1));
   esperado.push([...acumulado]);
  });
  assert.deepEqual(acumulado,stdout,demo.title+' — stdout completo');
  return {titulo:demo.title,esperado};
 });
}
export async function verificarSaidasDOM(pagina,roteiros) {
 const depuradores=pagina.locator('[data-ce-debugger]');
 assert.equal(await depuradores.count(),roteiros.length);
 for(let i=0;i<roteiros.length;i++){
  const {titulo,esperado}=roteiros[i],demo=depuradores.nth(i);
  assert.equal(await demo.getAttribute('aria-label'),titulo);
  const etapas=demo.locator('.ce-demo-steps > li');
  assert.equal(await etapas.count(),esperado.length);
  for(let k=0;k<esperado.length;k++){
   const grupo=etapas.nth(k).locator('[data-demo-visual-kind="output"]');
   assert.equal(await grupo.count(),esperado[k].length?1:0);
   const real=await grupo.locator('.ce-debug-cell > span').allTextContents();
   assert.deepEqual(real,esperado[k],titulo+' — DOM etapa '+(k+1));
  }
 }
}

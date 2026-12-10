import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const config=JSON.parse(readFileSync('config/mobile-profiles.json','utf8'));
assert.equal(config.schemaVersion,1);
const poco=config.profiles?.['poco-f8-pro-approx'];
assert.ok(poco,'Perfil POCO F8 Pro aproximado ausente');
assert.deepEqual(poco.viewport,{width:385,height:780});
assert.equal(poco.deviceScaleFactor,3);
assert.equal(poco.isMobile,true);
assert.equal(poco.hasTouch,true);
assert.equal(poco.orientation,'portrait');
assert.equal(poco.browser,'Chromium');
assert.equal(poco.approximation,true);
assert.ok(/simulação/i.test(poco.label));
const desktop=config.profiles?.['desktop-1280'];
assert.deepEqual(desktop?.viewport,{width:1280,height:900});
assert.equal(desktop?.deviceScaleFactor,1);

const capture=readFileSync('scripts/capturar-depuradores.mjs','utf8');
assert.ok(capture.includes("config/mobile-profiles.json"));
assert.ok(capture.includes("poco-f8-pro-approx"));
assert.ok(!capture.includes("viewport:{width:385,height:780}"),'Não duplicar viewport no script de captura');
assert.ok(capture.includes("getAttribute('aria-expanded')"));
assert.ok(capture.includes("getAttribute('aria-controls')"));
assert.ok(capture.includes("dica.press('Space')")&&capture.includes("dica.press('Enter')"),'Validar dicas por teclado');

const demo=readFileSync('assets/demonstracoes.js','utf8');
assert.ok(demo.includes('aria-controls'));
assert.ok(demo.includes('aria-expanded'));

const mobileWorkflow=readFileSync('.github/workflows/auditoria-mobile.yml','utf8');
assert.equal(mobileWorkflow.split('config/mobile-profiles.json').length-1,2,'Configurar o perfil em push e pull_request');
assert.equal(mobileWorkflow.split('scripts/testar-perfis-mobile.mjs').length-1,3,'Testar o perfil nos dois gatilhos e executar o teste no workflow');
assert.ok(/width: \[320, 360, 390, 430, 768, 1280\]/.test(mobileWorkflow),'Preservar a matriz de seis larguras');
const visualWorkflow=readFileSync('.github/workflows/auditar-depuradores-visual.yml','utf8');
for(const path of ['assets/demonstracoes.js','assets/demonstracoes.css','scripts/verificar-demonstracoes.mjs','config/mobile-profiles.json'])assert.ok(visualWorkflow.includes(path),'Workflow visual deve reagir a '+path);

const mobileAudit=readFileSync('scripts/verificar-mobile.mjs','utf8');
assert.ok(mobileAudit.includes('aria-controls')&&mobileAudit.includes('aria-expanded'),'Auditoria mobile deve verificar dicas acessíveis');
const consolidator=readFileSync('scripts/consolidar-auditoria-mobile.mjs','utf8');
assert.ok(consolidator.includes('axeIncompleteSummary'),'Consolidar achados axe inconclusivos');

console.log('Perfis mobile, matriz de seis larguras, dicas acessíveis e resumo axe validados.');

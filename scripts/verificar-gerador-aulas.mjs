import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {renderLesson} from "./gerar-aula.mjs";
import {newLessonAssetVersion} from "./versao-assets-aula.mjs";
import {editorialSlugs,editorialDescriptionPattern,editorialBodyPattern,editorialTemplatePattern,pendingEditorialSlugs} from "./limpeza-editorial.mjs";
const d=JSON.parse(readFileSync(new URL("../modelos/aula-diaria.exemplo.json",import.meta.url),"utf8"));
const html=renderLesson(d);
assert.ok(html.includes('<html lang="pt-BR" translate="no" class="notranslate">'));
assert.ok(html.includes('<meta name="google" content="notranslate">'));
assert.ok(html.includes('../assets/new-lesson.css?v='+newLessonAssetVersion()));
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

assert.deepEqual(pendingEditorialSlugs,[],"Nenhuma aula diária pode ser excluída da proteção editorial.");
for (const path of ["../aulas/microaula-ima.html","../aulas/questoes-micro-ima.html"]) {
 const template=readFileSync(new URL(path,import.meta.url),"utf8");
 assert.doesNotMatch(template,editorialTemplatePattern,path);
}
const microTemplate=readFileSync(new URL("../aulas/microaula-ima.html",import.meta.url),"utf8");
assert.match(microTemplate,/Uma marcação Lido registra só leitura; não confirma estudo nem domínio/);
assert.match(microTemplate,/Questões ficam separadas/);

// Demonstrações: contrato, escape, dependências condicionais e preservação de leitura.
const aulaComDemo=JSON.parse(readFileSync(new URL("../dados/aulas-diarias/ima-2026-11-24.json",import.meta.url),"utf8"));
const resultadoDemo=renderLesson(aulaComDemo);
assert.equal((resultadoDemo.match(/data-ce-mobile-table="compact"/g)||[]).length,5);
assert.equal((resultadoDemo.match(/data-ce-demo data-ce-debugger aria-label=/g)||[]).length,16);
assert.equal((resultadoDemo.match(/data-ce-read=/g)||[]).length,6);
assert.match(resultadoDemo,/assets\/demonstracoes\.js/);
assert.equal((resultadoDemo.match(/data-demo-action="pause">Reproduzir/g)||[]).length,16);
assert.equal((resultadoDemo.match(/data-demo-tip-toggle/g)||[]).length,16);
const totalDicas=aulaComDemo.modules.flatMap(m=>m.sections).flatMap(s=>s.blocks).filter(b=>b.type==="demo").flatMap(b=>b.steps).filter(s=>typeof s.tip==="string"&&s.tip.trim()).length;
assert.ok(totalDicas>=90,'As dicas didáticas devem permanecer em quantidade suficiente sem fixar um total exato.');
assert.equal((resultadoDemo.match(/data-demo-tip>/g)||[]).length,totalDicas);
const dicaInvalida=structuredClone(aulaComDemo);
dicaInvalida.modules[0].sections[0].blocks.find(b=>b.type==="demo").steps[0].tip="";
assert.throws(()=>renderLesson(dicaInvalida),/Texto de demonstração obrigatório/);
const dicaEscape=structuredClone(aulaComDemo);
dicaEscape.modules[0].sections[0].blocks.find(b=>b.type==="demo").steps[0].tip="<script>teste</script>";
assert.match(renderLesson(dicaEscape),/&lt;script&gt;teste&lt;\/script&gt;/);
assert.doesNotMatch(html,/assets\/demonstracoes\.js/);
assert.doesNotMatch(resultadoDemo,/<code>[^<]*assert /);
assert.match(resultadoDemo,/data-demo-visual-kind="metrics"/);
assert.match(resultadoDemo,/Sondagens na busca bem-sucedida/);
assert.match(resultadoDemo,/Sondagens na busca sem alvo/);
assert.match(resultadoDemo,/resultado_encontrado/);
assert.match(resultadoDemo,/resultado_ausente/);
assert.match(resultadoDemo,/primeira linha/);
assert.match(resultadoDemo,/segunda linha/);
// O stdout agora é estrutural, não um texto misturado ao estado do programa.
const recursiva=resultadoDemo.match(/<section class="ce-demo" data-ce-demo data-ce-debugger aria-label="Soma recursiva: construção e retorno da pilha">[\s\S]*?<\/section>/)?.[0];
assert.ok(recursiva,'Depurador de soma recursiva ausente');
const saidasRecursivas=[...recursiva.matchAll(/<li data-demo-line="\d+">[\s\S]*?<\/li>/g)].map(([etapa])=>{
 const painel=etapa.match(/data-demo-visual-kind="output"[\s\S]*?<div class="ce-debug-cells">([\s\S]*?)<\/div>/)?.[1];
 return painel?[...painel.matchAll(/<small>[^<]*<\/small><span>([^<]*)<\/span>/g)].map(m=>m[1]):[];
});
assert.equal(saidasRecursivas.length,26);
assert.deepEqual(saidasRecursivas,Array.from({length:26},(_,i)=>i<20?[]:i<25?["10"]:["10","0"]),'Saída recursiva somente após cada impressão, cumulativa');
const invalida=structuredClone(aulaComDemo);invalida.modules[0].sections[0].blocks.find(b=>b.type==="demo").steps=[];assert.throws(()=>renderLesson(invalida),/2–30/);


// Contrato visual declarativo: renderização estática, escape e rejeição de dados inválidos.
const visualModel=JSON.parse(readFileSync(new URL("../modelos/depurador-visual.exemplo.json",import.meta.url),"utf8"));
const withVisual=structuredClone(aulaComDemo);
const visualStep=withVisual.modules[0].sections[0].blocks.find(b=>b.type==="demo").steps[0];
visualStep.visuals=visualModel.visuals;
assert.match(renderLesson(withVisual),/data-demo-visual-kind="frames"/);
assert.match(renderLesson(withVisual),/Nada impresso até esta etapa/);
visualStep.visuals[0].cells[0].value="<script>visual</script>";
assert.match(renderLesson(withVisual),/&lt;script&gt;visual&lt;\/script&gt;/);
visualStep.visuals[0].cells[0].active="sim";
assert.throws(()=>renderLesson(withVisual),/Célula visual inválida/);
visualStep.visuals=[{kind:"inexistente",title:"x",cells:[]}];
assert.throws(()=>renderLesson(withVisual),/Grupo visual inválido/);
assert.match(resultadoDemo,/data-demo-visual-kind="references"/);
assert.match(resultadoDemo,/data-demo-visual-kind="dependencies"/);
assert.match(resultadoDemo,/data-demo-visual-kind="collection"/);
assert.match(resultadoDemo,/data-debug-collection="fila-circular"/);
const codigosDaAula=aulaComDemo.modules.flatMap(m=>m.sections).flatMap(s=>s.blocks).filter(b=>b.type==="code");
assert.ok(codigosDaAula.every(b=>["python","java"].includes(b.language)),"Todos os blocos de código da Aula 01 devem declarar a linguagem");
assert.match(resultadoDemo,/data-language="python"/);
const linguagemInvalida=structuredClone(aulaComDemo);
linguagemInvalida.modules.flatMap(m=>m.sections).flatMap(s=>s.blocks).find(b=>b.type==="code").language="ruby";
assert.throws(()=>renderLesson(linguagemInvalida),/Linguagem de código inválida/);
assert.match(resultadoDemo,/data-demo-visual-kind="frames"/);

// Executar programas completos e confrontar suas saídas com o roteiro.
import {execFileSync} from "node:child_process";
import {mkdtempSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
const fatorialCode=aulaComDemo.modules.flatMap(m=>m.sections).flatMap(s=>s.blocks).find(b=>b.type==="code"&&b.code.includes("def fatorial("));
assert.ok(fatorialCode,"Exemplo de fatorial deve existir sem criar outro depurador");
assert.equal(execFileSync("python3",["-c",fatorialCode.code],{encoding:"utf8",timeout:10000}).trimEnd(),"24\n1","Fatorial deve demonstrar fatorial(4)=24 e fatorial(0)=1");
const expectedOutputs={
"Colisões de hash: encadeamento em baldes":"[[], [], [2, 5, 8]]\nTrue",
"Java: encapsulamento, herança e composição":"28",
"SRP: separar cálculo e apresentação":"Total: 30\nTotal: 30",
"OCP: extensão por estratégia":"25\n25\n20",
"LSP: preservar o contrato de substituição":"10\ncontrato violado\n10\n100",
"ISP: não impor operações irrelevantes":"impresso\nimpresso\ndigitalizado",
"DIP: política depende de contrato":"email: feito\nemail: feito\nmensagem: feito",
"Busca linear: sucesso e ausência":"2\n-1",
"Lista, conjunto e mapa: operações":"[1, 2, 3]\n[1, 2, 3]\n12 12\n{'Ana': 12}",
  "Busca binária: sucesso e ausência":"5\n-1",
 "Pilha e fila: mesma entrada, saídas diferentes":"pilha: C\npilha: B\npilha: A\nfila: A\nfila: B\nfila: C",
 "Soma iterativa: acumulador em movimento":"10",
  "Soma recursiva: construção e retorno da pilha":"10\n0",
  "Fibonacci: recursão ramificada e chamadas repetidas":"3",
  "Sobrecarga, sobrescrita e retorno covariante":"au\nObject\nCao",
  "Fila circular: índices, retorno e estados cheio/vazio":"Removidos: A B\nPróxima remoção: C\nCheia: True | Vazia: True"
};
const tmp=mkdtempSync(join(tmpdir(),"ce-demo-"));
try {
 let checked=0;
 for(const sec of aulaComDemo.modules.flatMap(m=>m.sections)){
  for(let i=1;i<sec.blocks.length;i++){
   const demo=sec.blocks[i],code=sec.blocks[i-1];
   if(demo.type!=="demo"||!demo.integrate_code)continue;
   assert.equal(code.type,"code");
   assert.ok(Object.hasOwn(expectedOutputs,demo.title),demo.title);
   let output;
   if(code.language==="java"){
    const file=join(tmp,"Demonstracao.java");
    writeFileSync(file,code.code);
    output=execFileSync("java",[file],{encoding:"utf8",timeout:20000});
    if(demo.title==="Java: encapsulamento, herança e composição"){
      const casoVazio=code.code.replace("Pedido pedido = new PedidoEspecial();","System.out.println(new PedidoEspecial().total());\n        Pedido pedido = new PedidoEspecial();");
      assert.notEqual(casoVazio,code.code,"Cenário de pedido vazio não inserido");
      writeFileSync(file,casoVazio);
      assert.equal(execFileSync("java",[file],{encoding:"utf8",timeout:20000}).trimEnd(),"0\n28","Pedido vazio não pode ter total negativo");
    }
   }else if(code.language==="python"){
    output=execFileSync("python3",["-c",code.code],{encoding:"utf8",timeout:10000});
   }else{
    throw new Error("Linguagem de execução não suportada: "+code.language);
   }
   assert.equal(output.trimEnd(),expectedOutputs[demo.title],demo.title);
   checked++;
  }
 }
 assert.equal(checked,Object.keys(expectedOutputs).length);
 console.log(checked+" programas completos executados com a saída esperada.");
}finally{rmSync(tmp,{recursive:true,force:true});}

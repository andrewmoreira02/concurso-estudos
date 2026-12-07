# Auditoria mobile — Projeto Concurso

**Atualização: 21/11/2026.** Inspeção estática de fontes e alterações no repositório. Não houve confirmação de teste Playwright, inspeção de capturas em todos os tamanhos ou implantação pública neste atendimento. Nenhum registro de leitura ou desempenho pessoal foi publicado.

## Regra e retomada sem trabalho duplicado

- Testar em **320, 360, 390, 430 e 768 px**, incluindo overflow horizontal **interno e externo**, SVGs/UML, tabelas, fórmulas, código, menus, quiz e variantes de microaulas.
- O próximo agente só pode dispensar nova revisão se houver estado **verificado**, SHAs de HTML e dependências idênticos e evidência de testes visuais. **Corrigido, aguardando teste** não significa visualmente aprovado.
- O relatório automático **artifacts/auditoria-mobile.json** guarda SHA do HTML e de cada CSS/JS importado; executar **scripts/verificar-mobile.mjs** na Action **.github/workflows/auditoria-mobile.yml** e inspecionar as capturas geradas. A automação foi configurada, mas execução e resultados não foram confirmados.
- A regra pública está em **docs/PADRAO_AULAS_E_ROTEIRO.md**; a regra privada foi atualizada em **/Concursos/REGRAS_GERAIS_ESTUDO.md** na Biblioteca (não sincronizada com GitHub). A issue **#2 permanece aberta**.

## SHAs de dependências compartilhadas modificadas

- `assets/lesson-unified.css`: `3a7ab2aa57b59eb385523670bde27be26d962453`. Reorganiza tabelas, diagramas, código, fórmulas e fluxos para caber no celular.
- `assets/lesson-unified.js`: `3e10f55878f6ff624d0e9c02f6b10f119176e418`. Converte tabelas estáticas em cartões completos com rótulos no mobile, acrescenta leitura textual de SVGs amplos e observa HTML dinâmico.
- `assets/site.css`: `8391acbf74fcc13a17a040cc79498054a1ef7509`. Menus e filtros deixam de exigir scroll horizontal.
- `assets/new-lesson.css`: `80718b4594f74844907633c572158cf44b792bc3`; `assets/practice-auto.css`: `2aed520bac0604a1d0144c8ba0708306d1062dac`; `assets/lesson-enhancements.css`: `dd92ae1f47dc84b15aef70d930bdbc809add6fc1` (inspecionados, sem alteração nesta rodada).
- `scripts/verificar-mobile.mjs`: `5a779f7f2face62ccc48d71650e1b23c97835968`. Agora enumera automaticamente arquivos da raiz e de `aulas/`, além de 25 microaulas e 25 conjuntos de questões por URL; emite evidência por SHA para cinco larguras e capturas de todas as páginas, mais capturas de elementos didáticos em 320/390 px.

## Inventário com revisão estática de código

**Método:** estrutura HTML, tipos de conteúdo e CSS de páginas do catálogo examinados por ferramenta. Foram aplicados ajustes CSS/JS genéricos e cache versionado; a ocorrência ou ausência de overflow em navegador ainda não foi medida. `corrigido, aguardando teste` é estado de implementação, não de validação.

| HTML | SHA (HTML) | Achado/ação em código | Telas comprovadas | Estado |
|---|---|---|---|---|
| `aulas/legislacao-casan-20-11.html` | `48b0bf702a1655195fd0ba3f8a31ca2a26372a1c` | Figura 1.1 quatro cartões verticais, CSS/JS com cache atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/rlm.html` | `d0cd13132a135cf51b74f3cd7886f6bf20117b9c` | 4 tabelas, 14 SVGs, fórmulas; reflow CSS e cartões | nenhuma — estático | corrigido, aguardando teste |
| `aulas/engenharia-qualidade.html` | `8aae4a2e95ba836b86a980054fd6d6d22517492a` | 8 tabelas, 15 SVGs, blocos código e fluxos; reflow | nenhuma — estático | corrigido, aguardando teste |
| `aulas/portugues-casan-19-11.html` | `c1830f1f6de83cd470639f6b9a6d7af20ff5d5b0` | 12 tabelas, 2 diagramas; cartões responsivos | nenhuma — estático | corrigido, aguardando teste |
| `aulas/banco-dados.html` | `03252e81ee264a39ba884939c78e4fdec52bf499` | 2 SVGs, 7 blocos de código; reflow e legenda | nenhuma — estático | corrigido, aguardando teste |
| `aulas/seguranca.html` | `eb45eb84e290d7b9ef0e57ad3ee8f103ed0eee5b` | 2 SVGs e 2 blocos de código; reflow e legenda | nenhuma — estático | corrigido, aguardando teste |
| `aulas/algoritmos-oo.html` | `00115febcd21179f2d075eb42423a47ddf132599` | 3 SVGs e 2 blocos de código; reflow e legenda | nenhuma — estático | corrigido, aguardando teste |
| `aulas/legislacao-ambiental-ima.html` | `d97e48070480c9e51767121625c9abce8c58689c` | 2 SVGs; reflow e legenda | nenhuma — estático | corrigido, aguardando teste |
| `aulas/administracao-publica-ima.html` | `a941fe559ebc5490ff99fccac7de9b3b75bf1c0d` | 2 SVGs; reflow e legenda | nenhuma — estático | corrigido, aguardando teste |
| `aulas/microaula-ima.html` | `832830118712db467032bcb3173150fde2c4171d` | Conteúdo carregado: observação dinâmica para cartões/diagramas | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-casan-21-11.html` | `59fcd65c48fd22704c76fbc6a147419d42b43586` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-engenharia-casan.html` | `b0138378af5aa8a49dc25f497172a60573190d0f` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-banco-dados-casan.html` | `8449db1f588535f209f043e92b2142a63294be0f` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-seguranca-casan.html` | `7dd114dc57a7729814f94485000898cb50bce22b` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-algoritmos-casan.html` | `3d0b96ff420b261e024912c3163537c75744b256` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-portugues-casan.html` | `435df0a61b6ec3faa369fe0a7066b4543cc498da` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-rlm-casan.html` | `753cb7515ebc2c1f1d793e3a4b669cd50fce6416` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-legislacao-atualidades-casan.html` | `4a5901ccefed689e57f19344320634e78365fd7f` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-micro-ima.html` | `4e60738688abe94ef482c8ee028c104c1a3b1d13` | CSS atualizado; 25 variantes por URL requerem teste | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-ima.html` | `5247ffa00161f574be00310442f69959aa01c4d6` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-ima-especificas.html` | `3672329d661c523af8648d69b2971b11e13896d5` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-extra-fundamentos-casan.html` | `2696db1cae4babd4f9d284b6a3baa02ba4f52c50` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-extra-processos-casan.html` | `aec12be6c1ae2c3f6d77115eb1b132dc6d9d6d9e` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-extra-web-legado-casan.html` | `e71fc275374c46c360889f6cdb6a8873cb13b27b` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-extra-lacunas-casan.html` | `1d3ac6751bdb79c126ca1291815a3f04aec1d8e7` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `aulas/questoes-extra-revisao-casan.html` | `366df5890fe4acd5836774c3abd6d7fe838ecff2` | CSS de questões atualizado | nenhuma — estático | corrigido, aguardando teste |
| `index.html` | `ec6c6300e886d577000427fc3f9c2a730dac4293` | Menu quebra linhas; CSS renovado | nenhuma — estático | corrigido, aguardando teste |
| `aulas.html` | `2c381908a4a79e35acc256fb828e10a87d1a275c` | Menus e filtros quebram linhas; CSS renovado | nenhuma — estático | corrigido, aguardando teste |
| `planejamento.html` | `c5eecc76d625eb96d3d3a949385bcd1281506af6` | CSS renovado, componentes dinâmicos pendentes | nenhuma — estático | corrigido, aguardando teste |
| `revisoes.html` | `4d9855b7e72d0cfc80f0525bd2d59e722fdafe70` | CSS renovado, formulários pendentes | nenhuma — estático | corrigido, aguardando teste |
| `conta.html` | `28c3b67d8e94d1dd1d14eb723be57d5f062d988f` | CSS renovado, sessão pendente | nenhuma — estático | corrigido, aguardando teste |
| `progresso.html` | `ec7aa2337549b9e85ae1fc2a45355658b2a53dee` | Redireciona para aulas.html, sem aula própria | nenhuma — estático | pendente |

## Próximos passos antes de marcar verificado

1. Executar a Action **Auditoria mobile**, recolher o JSON e imagens e registrar os resultados reais por HTML e por resolução, inclusive conteúdo oculto em scroll interno.
2. Inspecionar manualmente as figuras e relações semânticas (RLM: 14 SVGs; Engenharia: 15 SVGs; Português: 12 tabelas), testar 1.1 de Legislação em 320 e 390 px e verificar componentes dinâmicos das microaulas.
3. Corrigir falhas apontadas, reexecutar após mudanças de SHA e testar controles **Lido**, navegação, backup, questões e acessibilidade.
4. Verificar implantação GitHub Pages separadamente. Não fechar a issue #2 antes da inspeção visual e da cobertura de todos os HTMLs realmente encontrados pelo script.


## 07/12/2026 — Evidência automatizada por URL (revisão histórica)

- Revisão testada: `a46f12419c50795f533feeca7ffb15d68fa46593`. [CI de auditoria](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47825740231), job 146651510335: sucesso, 2.789 verificações, 850 análises, 170 URLs (120 HTMLs e 50 variantes). [Artefato com relatório por página e capturas](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47825740231/artifacts/16061483542) (não inspecionado visualmente nesta sessão). [Deploy anterior bem-sucedido da mesma revisão](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47825738447).
- Fonte da tabela: linhas AUDITADO dos logs do job, agrupadas por URL, e SHA de cada HTML da árvore exata do commit. Cada linha comprova apenas as cinco larguras no teste anterior; não comprova acessibilidade, legibilidade, interações abertas nem revisão visual. Nenhum arquivo recebe aceite definitivo. Comparação inicial com main mostrou somente mudanças no registro de reservas; revalidar a revisão atual após qualquer integração concorrente.
- Ampliação: desktop 1280 px (viewport desktop em Chromium), enumeração recursiva em aulas/, geometria de conteúdo além de scrollWidth (inclusive corte), sem limite de 80 achados nem 30 capturas por página, registro de revisão, axe-core em 320/1280 como diagnóstico, captura de componentes ampliada. Resultados da nova execução ainda não comprovados. Acessibilidade e captura não equivalem a inspeção manual; axe não cobre todos os critérios WCAG. Issue #2 permanece aberta.
- Dependências diretas por URL estão no JSON do artefato anterior; não foram extraídas nesta sessão. Para rastreabilidade conservadora, segue o manifesto completo de assets CSS/JS/SVG da revisão testada; mudança de qualquer dependência relevante exige nova validação. Dados dinâmicos também devem ser comparados com a revisão testada.

| URL | SHA HTML | Larguras comprovadas (px) | Overflow interno pelo teste anterior | Estado |
|---|---|---|---|---|
| `aulas.html` | `59f2f20cfe0f08f683ae2926d95d1cb9bca6a839` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/administracao-publica-ima.html` | `785b95faf9ceb3e180718e8f79e3efcb643116f0` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/algoritmos-oo.html` | `214672fec547ede491f83e424ef1b0617741432a` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/banco-dados.html` | `25890147addf373ca2ca3d075ca356d4b58758cc` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/engenharia-qualidade.html` | `cc6169c9a4ccaa9060d9101f688355bac0ce7ead` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-11-24.html` | `329a850b1ee87f602d77d49e83e8006387689950` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-11-25.html` | `c5a310fcbdf3149252c5dbe73dc68ae933984731` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-11-26.html` | `dc3302ef692a3942df55cf8ffc34a70b000dd286` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-11-27.html` | `e4fda284650462659b429be5d1a661916ebb0e14` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-11-28.html` | `f3e587ff463f494408d72129a97c1cb1d951bc78` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-11-29.html` | `60e5774b1c781bfd6058096c70b0492238c6e0ca` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-07.html` | `db078e0319e91465529f4fa1d67d22b65d5ad9da` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-08.html` | `cd8e98e75b91a6c376f440ded4b7f49a677f60d3` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-09.html` | `de36b89d1cd435224b30fb47f19317dabeed04ec` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-10.html` | `6eeff38d46ba2d558507c48ae6298365becbe826` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-11.html` | `7c371eb2a27bb9a7474dba65395989dfb82e0d56` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-12.html` | `18f4c240eca407d13a39dba5f24ce16ce13f9756` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-14.html` | `6bbcc17b02aa4fd5b92f4012009a698273153b12` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-15.html` | `5aced0b3601474d0c12346e53b687cc83d6b96e1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-16.html` | `5ac5b7c459370296c6290b874d505fce2b935b60` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-17.html` | `c732f532ce85b2fc34313b020c473113220d91d1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-18.html` | `4b14c872784d3b3fe251d6032787f0405bc71cfd` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-19.html` | `1f3c96ad716a2d308e8f9bb384e9718e2024370d` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-21.html` | `05cc565deff90c45911d4226b59f099f1beb1e1d` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-22.html` | `1a2037229d8d34824f995020e5660c75c8549bf6` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-23.html` | `7b0b990163ccf772eef7abadbe4e76f98b612f1b` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-24.html` | `4fe7a4ac8ce334ea5eca9d9e9ea8eba5d0d15ed7` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-26.html` | `643347b2565ede67ba70c09bb92110dca77c30a0` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-28.html` | `758cfb719bebeebe12cd16410373a11c937c789a` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-29.html` | `27cd97081e1cf9b892333151969be089cc52a23f` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-30.html` | `fc8babd47b3300f8ae44ab46cd846d9fadc64405` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2026-12-31.html` | `400e424ca0760182b1edc08da1124f314db876ce` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-02.html` | `1e10ed1165b68ebbbe525ddee953151af448a6b7` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-04.html` | `3340e7ba85ec4da5e9e960437812ca73fc2e34e4` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-05.html` | `1ee44dec09ad2203406846d818dbfa52b07a6f45` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-06.html` | `dc515b71a1aa7ae13f0e17327d9a38c73066b357` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-07.html` | `df1560772ba0138f1efb9eb04244fb3386d7a91b` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-08.html` | `55a05b59bda85d4744ba2f794ce976f076448d65` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-09.html` | `df085b6f38450c3f35a21aa311ee3a7c0bfc8477` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-11.html` | `57a0b219d345bc1b2402c591316eaba3036eae28` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-12.html` | `3e445b5104c5ab4e342a656c0dbace01c453050c` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-13.html` | `da0beec9f3713c54ca46d4dc94d86fbffc246777` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-14.html` | `826445255483efd168804cc377751f1caaa12f65` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-15.html` | `103bee004d1e27e2e83f33867f656640696ee76c` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-16.html` | `71578edb60e5cf8fbab945197ad3be673ed9901b` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-18.html` | `5be9fae9ba44e384e0a710f857cd63499ceeefae` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-19.html` | `268885f7cc5e4149a27e48362863777b9198c186` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/ima-2027-01-20.html` | `04cc362afa0a7117421813dc7597940c338320ee` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/legislacao-ambiental-ima.html` | `ecd022e824ead05bb56da1607381737d5e50cbd1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/legislacao-casan-20-11.html` | `7ea16cfeda37ce19b060b98e309dcfb1b5d69d90` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-adm-1-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-adm-1-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-adm-1-3` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-adm-2-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-adm-2-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-adm-2-3` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-adm-3-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-adm-3-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-adm-3-3` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-alg-1-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-alg-2-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-bd-1-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-bd-2-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-bd-3-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-la-1-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-la-1-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-la-1-3` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-la-2-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-la-2-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-la-2-3` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-la-3-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-la-3-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-la-3-3` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-seg-1-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/microaula-ima.html?u=ima-seg-2-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/portugues-casan-19-11.html` | `384dbc235af5fcd9e2b605d228b997d72a450747` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-algoritmos-casan.html` | `6a71a3e1b5d7735c7bc3fcd3422c36f2f1ea13cf` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-banco-dados-casan.html` | `24f6b209cee38cd0423e302c8a090bb96feadbaf` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-casan-21-11.html` | `c3f96c1c4fdf0fe18a4cd28d5f756985f2b4c810` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-engenharia-casan.html` | `a87e80d7040e3f14bf88ad342185daa9f4a79e70` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-extra-fundamentos-casan.html` | `d7e281c16b5c4a7740eecdd86afe9951a3323a4d` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-extra-lacunas-casan.html` | `06d7e9f4e34285bf937d289061906707ebeaac5a` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-extra-processos-casan.html` | `604871a9b623ae62449936db25134f228bc57bc0` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-extra-revisao-casan.html` | `091f58f50f1df033b64076eb8ff4c14e00f5dd1b` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-extra-web-legado-casan.html` | `da3cc01d70d06721300c4f7988a174f268704b6f` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-11-24.html` | `cfa5a991e152c4a5f81e3f9b3a95d832ea7f6ccf` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-11-25.html` | `e19e4a0a5ed7607fa4ad4555746276f6ee8180e3` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-11-26.html` | `0de35bf230b31e9f0adb200144e60295cb327280` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-11-27.html` | `a5c7d1f36b3d58cdc5c75efee0836309413ca3c4` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-11-28.html` | `d9a87a850cd9753c9986aef1e8e6d37fc47db4be` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-11-29.html` | `6fdaa1e382bd4e0e03333ca5590a56601b3262c3` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-07.html` | `1b57a439a5dc3fd4534e8dadc3a22f0add4c8554` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-08.html` | `c0d65428668ee206762e924124b86bb76168e5dc` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-09.html` | `d84083236a2666e9b34c03d661e073e375fe0116` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-10.html` | `bbee290eea9dada235db23322af83435fed328f2` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-11.html` | `14fabb945567ff716b268214c05b248ad05d65c1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-12.html` | `dd6e6511612247fdbaa82457c221241e39ea34be` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-14.html` | `9954408bf0d122d2d13afee462f83d9eea2a709b` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-15.html` | `017fe97370d3f5cb241a014f8043096410161546` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-16.html` | `f034a6b412fe663fc1ea4ecb1bd57f0ca955b295` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-17.html` | `b22d9af147dabc0416625877697d13632021eab9` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-18.html` | `def3f1a9cde341913efe465e94aed2536ef857f6` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-19.html` | `72cd0e4cf2cad8396e157ba2306ba50ca8b73f86` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-21.html` | `8ff4995b69675851d85d68a1cb44ee91f3fcf32c` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-22.html` | `eef6c1fb60327facdf79fb502590bc4b6ba23c74` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-23.html` | `9c1ac79387703f158c6652aa938a1d87645c152a` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-24.html` | `0417cd779b3b2c03c06a163e10c33660e3230a71` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-26.html` | `cc8064a0f137e81ffb73cbb6a245425cacd04cfa` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-28.html` | `670cbf695ffe57a521072bd1ecc4743a44b63d87` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-29.html` | `e96e73080544f21577b90235993085e2a0aa670f` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-30.html` | `520c38d667bfe05322f5331579b2a2313f310293` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2026-12-31.html` | `7aa1da5ac8f982a0e05a0f8af4ff63b1b0bee239` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-02.html` | `80a1d9f911d003337ab7b88ea4f410f665a7aa36` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-04.html` | `26b3b108ef10f7a753d6e66224e3c97939200126` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-05.html` | `5bb31603226086d64c0c5c255b8f39c32af5d7a9` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-06.html` | `44f82e007cdabe789b321629fc3acf93351c2ce7` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-07.html` | `9c5639585c556f1b417656adb32216a6ed9cbdcc` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-08.html` | `9cad80293c12d52a51b2d9ef82bdfa2197aa74e6` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-09.html` | `1b05a5177913b72f93c053f41b98549b9cc5735e` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-11.html` | `857d21584818048f9d329b403040e1c617d70683` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-12.html` | `791e404296d6a855db1e7ba2700110f38253d3dd` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-13.html` | `9e6884d811f800ebf73b52ec9cd7ed91cb285e63` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-14.html` | `5e0d47bcd8d547da9da46982bdbd26289d42450e` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-15.html` | `3f3a6f9c9c078d6129603d59528e0db6b1145102` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-16.html` | `9a2245a8984c886a4a10f84f68cdaad85e5f3e6d` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-18.html` | `c68957ffe05d8fdd17f3f45f3d439733813f7c89` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-19.html` | `cb2ef94fa1ebcf069d0bcc995c30e04f15d98f70` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-2027-01-20.html` | `73fdd6d474ddcf95075656c216b7f63389362261` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima-especificas.html` | `3cad4e0378c94024c6b6d450c05b62be7d2fe66e` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-ima.html` | `db3e130ecc18efeb9f4010bae4f0d91160e476fe` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-legislacao-atualidades-casan.html` | `996ca77ed22fb5902e92fe4de65c476bdf346d3f` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-3` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-3` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-3` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-alg-1-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-alg-2-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-bd-1-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-bd-2-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-bd-3-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-la-1-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-la-1-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-la-1-3` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-la-2-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-la-2-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-la-2-3` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-la-3-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-la-3-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-la-3-3` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-seg-1-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-micro-ima.html?u=ima-seg-2-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-portugues-casan.html` | `97206d0f573a6a6f03b7cb554d24da9cc2657e19` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-rlm-casan.html` | `bcb8d73398fff38836ed5543361ab2aaec0ab8cc` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/questoes-seguranca-casan.html` | `408fde7efbaa2c50b75e6595ddbfcadde16b32b1` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/revisao-casan-ima.html` | `c70e274f54fb9cfe99f04f46f4ebf46bc33a7de0` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/rlm.html` | `a30999f8a7ef5d4561a454cdb2ac359c94a164fb` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `aulas/seguranca.html` | `7c0e7b84e607e81df5e564bfa2235222916a37e4` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `conta.html` | `bf2b822e94a2bb3b5c5e197d7e08f6fd55b7ecd4` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `index.html` | `9d331c0d87c432b5a598e43e177a19390abcc032` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `planejamento.html` | `04429280f9a0d352c2f7cae6faa1f510d7385ecf` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `progresso.html` | `ec7aa2337549b9e85ae1fc2a45355658b2a53dee` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `revisao-casan-ima.html` | `d9714d5d55ea6b08c52441db3d4534b106e76d78` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |
| `revisoes.html` | `c1029822a4292d02f1ed0c8c8fa510015df54eb5` | 320, 360, 390, 430, 768 | 0 detectados | pendente (visual/desktop) |

### Manifesto conservador de dependências na revisão testada

- `assets/adaptive.css`: `1bbe43f074c8eb2c58cff2721f48498041e2554b`
- `assets/adaptive.js`: `b5f87817f790c76e3267e5f472eac3123a39b0a7`
- `assets/auditoria-aulas.js`: `51c07a710b8cc9edd0995c56bf98e21798e835b8`
- `assets/cobertura-casan.js`: `5b3c28d1f7b4168460b48580d55bfcef5bcdbec9`
- `assets/cobertura-ima.js`: `a885fa29cb8c04295498f6da13b97ee338ebafb4`
- `assets/cobranca-dados.js`: `9a44a648c77707bc5a9e99a5b24d3638b5aed70b`
- `assets/cobranca-na-pratica.js`: `b0b7209c7a2396e9bec11b051e19c2720fc3b8d6`
- `assets/componentes-didaticos.css`: `07ee79ac4e4b8d0b4d5e7c7523a093f65fd64443`
- `assets/curriculum-study.js`: `ff31c16d62c574bbf99bca1185429a9feeb6583d`
- `assets/diagramas/bpmn-ima-gateway.svg`: `4395c1167b5f2451a0577c83c45dd18d85bb49f2`
- `assets/diagramas/casan-revisao-bpmn.svg`: `328a266656a9fed7a82ec965590cc5dc4a737216`
- `assets/diagramas/casan-revisao-sequencia.svg`: `1010401b217e2d2daaf6553c88c37f1fd8e782a1`
- `assets/diagramas/ima-der-cliente-pedido.svg`: `6fc5cda907779de7bee03edcdc993c1a44f79e9c`
- `assets/edital-pace.css`: `7ee762a94b5bd58f5becef17e4ee9e465ce9fe6e`
- `assets/edital-pace.js`: `5d8d18238ef3aba24f9c6abd649f8d79fc9637bd`
- `assets/ima-micro-next.js`: `d59a81ef1a3c531644a5d6ed94253cd13fd40f9e`
- `assets/ima-micro.js`: `adaf21c37499a365dc62b03d33b1838acf233e30`
- `assets/ima-study-cycle.js`: `7961f41d191b61f18e0e38e283361448efd0c36b`
- `assets/lesson-end-reading.js`: `515ee9aacde0faff7e18c92de3695f846771f9ef`
- `assets/lesson-enhancements.css`: `dd92ae1f47dc84b15aef70d930bdbc809add6fc1`
- `assets/lesson-unified.css`: `afcfd27bbb9d70700f8617e8832022c491b8ed27`
- `assets/lesson-unified.js`: `d1c4148560409f631ff94f483ebc3584fc1b6bcc`
- `assets/new-lesson.css`: `80718b4594f74844907633c572158cf44b792bc3`
- `assets/new-lesson.js`: `f11459668303338e447ba65c74b25348ebdb1da2`
- `assets/planner.css`: `6c923eb4276e3e2dd6fb1315ab86230e98b9950a`
- `assets/planner.js`: `13c9c049319b98a69b9a1d08087bb393c457caf9`
- `assets/practice-auto.css`: `2aed520bac0604a1d0144c8ba0708306d1062dac`
- `assets/practice-auto.js`: `e51df96fc0973c2a569ea1521269b56574d01c96`
- `assets/quiz.js`: `728a25bd396799be5643fdcffba4dabb35f5408b`
- `assets/reader-focus.js`: `14dadf68a1e9fb1c57ff64fa3682388f0c73f7a4`
- `assets/reading.css`: `54f849d9e5f090d9f53694c858b7603567cd705b`
- `assets/reading.js`: `79952bc541a77ef8de3a93e6280ec9f40742738b`
- `assets/registration.css`: `33e5c8aef8b19b49f3d99c2dca65e921b647e0b4`
- `assets/registration.js`: `e4cba0ff150587065cb83de224e2338ece113946`
- `assets/site.css`: `76de1e34b6277184a592738198fbc940aaf16bf4`
- `assets/site.js`: `2d17c68bc4ba77a04f6bd4b34f851b0ce4324af2`
- `assets/sync-config.js`: `50d2802a7cbc7f0de652aef6745a5e93966f655f`
- `assets/sync.js`: `00fa626444a85d96d9b3d6f021df453712084e1e`

### Pendências de aceite

- Executar novo CI em seis larguras e analisar resultados por URL (inclusive axe, componentes, estados de feedback, simuladores e menus abertos); revisar capturas efetivamente e corrigir problemas confirmados, não mascarar com overflow-x:clip/hidden/auto.
- Confirmar implantação e conteúdo servido da revisão final; acesso HTTP ao Pages não foi possível nesta sessão. Não houve teste em aparelho físico. Não fechar a issue #2.


## 07/12/2026 — segunda passagem: relatório efetivamente extraído e correções

Base examinada: `53264c0bfc7d78fc82459b6312950549f95a9b53`; [run 47840610809](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47840610809), job 146702959886, [artefato 16070865172](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47840610809/artifacts/16070865172). Confirmados no ZIP: 1.020 resultados, 3.302 verificações aprovadas, 340 análises axe e 1.831 PNGs. Sem falhas de overflow pela suíte anterior; acessibilidade tinha 470 ocorrências (contagem por URL/resolução, incluindo redirecionamento), em 12 URLs: 217 contraste, 248 rótulo incompatível, 3 ARIA proibido, 2 link sem nome. Também 379 entradas de regras inconclusivas (328 contraste, 49 ARIA, 2 rótulo) exigem exame manual; não são contagem de defeitos confirmados. Comparação com main anterior à reserva: apenas registro de auditoria/documentação mudaram. Inspeção efetiva de miniaturas das 170 capturas iniciais de 320 px, e das figuras CASAN 1.1 em 320/390 px; não equivale a conferência de todos os componentes e resoluções. A figura tem quatro eixos, distinção de competências e nota integral; na captura de 390 a barra móvel sobrepõe o final da figura no instante capturado, exigir validação de acesso por rolagem vertical e captura sem sobreposição. Sem teste físico.

Correções integradas na mesma árvore: 
- CSS de botões principal e hover escurecido para contraste; gráfico RLM mantém as proporções 8/92 e apresenta rótulos externos legíveis; contadores do índice RLM com cor clara. 
- Rótulos de Lido e ações coletivas em RLM/Engenharia acompanham o texto visível e o estado; barras de progresso de Engenharia e Português recebem role e valores reais; summary usa texto visível como nome; link de sincronização conserva semântica de link e atualizações anunciadas. 
- Índice compartilhado `.nl-sidebar` recolhível abaixo de 951 px com aria-expanded e aria-controls, desktop aberto; não altera conteúdo, links, IDs ou marcações. 
- Teste passa a abrir/fechar índice em todas as URLs compatíveis, verificar overflow aberto e bloquear violações automatizadas de acessibilidade. Revalidação final e revisão manual ainda obrigatórias. Atualizadas referências CSS/JS com hashes nos 86 HTMLs gerados e legados, preservando conteúdo.

| URL | SHA HTML da base | Larguras testadas | Overflow detectado | Axe (320/1280, total) | Estado da evidência |
|---|---|---|---|---|---|
| `aulas.html` | `250ce276feb450add828cd99c24f8b049ba30a10` | 320, 360, 390, 430, 768, 1280 | 0 | 92 contraste | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/administracao-publica-ima.html` | `a26f74eeb71e1d60adc904456ee2e07287113b88` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/algoritmos-oo.html` | `1efc2b2a6c6127e02a09526f1c001363df73ac72` | 320, 360, 390, 430, 768, 1280 | 0 | 2 rótulos | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/banco-dados.html` | `8191cd573490a2fc543d7d924f18a65f7446a7fb` | 320, 360, 390, 430, 768, 1280 | 0 | 2 rótulos | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/engenharia-qualidade.html` | `6ef7211968220f9bf0c0f84cc4f90b20a983eca8` | 320, 360, 390, 430, 768, 1280 | 0 | 96 rótulos, 1 ARIA | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-11-24.html` | `329a850b1ee87f602d77d49e83e8006387689950` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-11-25.html` | `c5a310fcbdf3149252c5dbe73dc68ae933984731` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-11-26.html` | `dc3302ef692a3942df55cf8ffc34a70b000dd286` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-11-27.html` | `e4fda284650462659b429be5d1a661916ebb0e14` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-11-28.html` | `f3e587ff463f494408d72129a97c1cb1d951bc78` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-11-29.html` | `60e5774b1c781bfd6058096c70b0492238c6e0ca` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-07.html` | `db078e0319e91465529f4fa1d67d22b65d5ad9da` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-08.html` | `cd8e98e75b91a6c376f440ded4b7f49a677f60d3` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-09.html` | `de36b89d1cd435224b30fb47f19317dabeed04ec` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-10.html` | `6eeff38d46ba2d558507c48ae6298365becbe826` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-11.html` | `7c371eb2a27bb9a7474dba65395989dfb82e0d56` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-12.html` | `18f4c240eca407d13a39dba5f24ce16ce13f9756` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-14.html` | `6bbcc17b02aa4fd5b92f4012009a698273153b12` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-15.html` | `5aced0b3601474d0c12346e53b687cc83d6b96e1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-16.html` | `5ac5b7c459370296c6290b874d505fce2b935b60` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-17.html` | `c732f532ce85b2fc34313b020c473113220d91d1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-18.html` | `4b14c872784d3b3fe251d6032787f0405bc71cfd` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-19.html` | `1f3c96ad716a2d308e8f9bb384e9718e2024370d` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-21.html` | `05cc565deff90c45911d4226b59f099f1beb1e1d` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-22.html` | `1a2037229d8d34824f995020e5660c75c8549bf6` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-23.html` | `7b0b990163ccf772eef7abadbe4e76f98b612f1b` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-24.html` | `4fe7a4ac8ce334ea5eca9d9e9ea8eba5d0d15ed7` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-26.html` | `643347b2565ede67ba70c09bb92110dca77c30a0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-28.html` | `758cfb719bebeebe12cd16410373a11c937c789a` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-29.html` | `27cd97081e1cf9b892333151969be089cc52a23f` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-30.html` | `fc8babd47b3300f8ae44ab46cd846d9fadc64405` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2026-12-31.html` | `400e424ca0760182b1edc08da1124f314db876ce` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-02.html` | `1e10ed1165b68ebbbe525ddee953151af448a6b7` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-04.html` | `3340e7ba85ec4da5e9e960437812ca73fc2e34e4` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-05.html` | `1ee44dec09ad2203406846d818dbfa52b07a6f45` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-06.html` | `dc515b71a1aa7ae13f0e17327d9a38c73066b357` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-07.html` | `d8693fe14906d2cadc0b6ea49b77a102d4e38881` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-08.html` | `3aeb454438dfcbe08f66f03e0114bdc2ed2c054d` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-09.html` | `8ed06a6202bd15f86b5659b993e226577f5fd675` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-11.html` | `57a0b219d345bc1b2402c591316eaba3036eae28` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-12.html` | `3e445b5104c5ab4e342a656c0dbace01c453050c` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-13.html` | `da0beec9f3713c54ca46d4dc94d86fbffc246777` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-14.html` | `826445255483efd168804cc377751f1caaa12f65` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-15.html` | `103bee004d1e27e2e83f33867f656640696ee76c` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-16.html` | `71578edb60e5cf8fbab945197ad3be673ed9901b` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-18.html` | `5be9fae9ba44e384e0a710f857cd63499ceeefae` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-19.html` | `268885f7cc5e4149a27e48362863777b9198c186` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/ima-2027-01-20.html` | `04cc362afa0a7117421813dc7597940c338320ee` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/legislacao-ambiental-ima.html` | `70f2c89ea7869580a807f802bc0d82f8642a9252` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/legislacao-casan-20-11.html` | `ebcb7a314073ef330adfa5235b7f222fcef62971` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-adm-1-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-adm-1-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-adm-1-3` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-adm-2-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-adm-2-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-adm-2-3` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-adm-3-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-adm-3-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-adm-3-3` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-alg-1-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-alg-2-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-bd-1-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-bd-2-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-bd-3-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-la-1-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-la-1-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-la-1-3` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-la-2-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-la-2-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-la-2-3` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-la-3-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-la-3-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-la-3-3` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-seg-1-2` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/microaula-ima.html?u=ima-seg-2-1` | `d4bd1416426f437023e04d3666d19924fef4e578` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/portugues-casan-19-11.html` | `55253f4ef50053123ccb8ff857e7cd74dc6444bd` | 320, 360, 390, 430, 768, 1280 | 0 | 2 rótulos, 2 ARIA | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-algoritmos-casan.html` | `1a721fbbdea092341c88c4e4865451e1b5cd179c` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-banco-dados-casan.html` | `bcfdaf2be6c1da491f9a37f3567668c19d8cbe7c` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-casan-21-11.html` | `c3f96c1c4fdf0fe18a4cd28d5f756985f2b4c810` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-engenharia-casan.html` | `0cde09005d9686933c4bca4943634b25a0e44926` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-extra-fundamentos-casan.html` | `d7e281c16b5c4a7740eecdd86afe9951a3323a4d` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-extra-lacunas-casan.html` | `06d7e9f4e34285bf937d289061906707ebeaac5a` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-extra-processos-casan.html` | `604871a9b623ae62449936db25134f228bc57bc0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-extra-revisao-casan.html` | `091f58f50f1df033b64076eb8ff4c14e00f5dd1b` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-extra-web-legado-casan.html` | `da3cc01d70d06721300c4f7988a174f268704b6f` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-11-24.html` | `cfa5a991e152c4a5f81e3f9b3a95d832ea7f6ccf` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-11-25.html` | `e19e4a0a5ed7607fa4ad4555746276f6ee8180e3` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-11-26.html` | `0de35bf230b31e9f0adb200144e60295cb327280` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-11-27.html` | `a5c7d1f36b3d58cdc5c75efee0836309413ca3c4` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-11-28.html` | `d9a87a850cd9753c9986aef1e8e6d37fc47db4be` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-11-29.html` | `6fdaa1e382bd4e0e03333ca5590a56601b3262c3` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-07.html` | `1b57a439a5dc3fd4534e8dadc3a22f0add4c8554` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-08.html` | `c0d65428668ee206762e924124b86bb76168e5dc` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-09.html` | `d84083236a2666e9b34c03d661e073e375fe0116` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-10.html` | `bbee290eea9dada235db23322af83435fed328f2` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-11.html` | `14fabb945567ff716b268214c05b248ad05d65c1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-12.html` | `dd6e6511612247fdbaa82457c221241e39ea34be` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-14.html` | `9954408bf0d122d2d13afee462f83d9eea2a709b` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-15.html` | `017fe97370d3f5cb241a014f8043096410161546` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-16.html` | `f034a6b412fe663fc1ea4ecb1bd57f0ca955b295` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-17.html` | `b22d9af147dabc0416625877697d13632021eab9` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-18.html` | `def3f1a9cde341913efe465e94aed2536ef857f6` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-19.html` | `72cd0e4cf2cad8396e157ba2306ba50ca8b73f86` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-21.html` | `8ff4995b69675851d85d68a1cb44ee91f3fcf32c` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-22.html` | `eef6c1fb60327facdf79fb502590bc4b6ba23c74` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-23.html` | `9c1ac79387703f158c6652aa938a1d87645c152a` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-24.html` | `0417cd779b3b2c03c06a163e10c33660e3230a71` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-26.html` | `cc8064a0f137e81ffb73cbb6a245425cacd04cfa` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-28.html` | `670cbf695ffe57a521072bd1ecc4743a44b63d87` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-29.html` | `e96e73080544f21577b90235993085e2a0aa670f` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-30.html` | `520c38d667bfe05322f5331579b2a2313f310293` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2026-12-31.html` | `7aa1da5ac8f982a0e05a0f8af4ff63b1b0bee239` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-02.html` | `80a1d9f911d003337ab7b88ea4f410f665a7aa36` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-04.html` | `26b3b108ef10f7a753d6e66224e3c97939200126` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-05.html` | `5bb31603226086d64c0c5c255b8f39c32af5d7a9` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-06.html` | `44f82e007cdabe789b321629fc3acf93351c2ce7` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-07.html` | `62adf03305228c836dd68e69f23105ac3e38aca8` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-08.html` | `6ed35a8cd09a0e1c891cee93cf1321de7aa0505f` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-09.html` | `23edc4a254cac0f11d61cefe609a42ab796c65e1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-11.html` | `857d21584818048f9d329b403040e1c617d70683` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-12.html` | `791e404296d6a855db1e7ba2700110f38253d3dd` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-13.html` | `9e6884d811f800ebf73b52ec9cd7ed91cb285e63` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-14.html` | `5e0d47bcd8d547da9da46982bdbd26289d42450e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-15.html` | `3f3a6f9c9c078d6129603d59528e0db6b1145102` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-16.html` | `9a2245a8984c886a4a10f84f68cdaad85e5f3e6d` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-18.html` | `c68957ffe05d8fdd17f3f45f3d439733813f7c89` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-19.html` | `cb2ef94fa1ebcf069d0bcc995c30e04f15d98f70` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-2027-01-20.html` | `73fdd6d474ddcf95075656c216b7f63389362261` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima-especificas.html` | `3cad4e0378c94024c6b6d450c05b62be7d2fe66e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-ima.html` | `db3e130ecc18efeb9f4010bae4f0d91160e476fe` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-legislacao-atualidades-casan.html` | `996ca77ed22fb5902e92fe4de65c476bdf346d3f` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-3` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-3` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-3` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-alg-1-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-alg-2-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-bd-1-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-bd-2-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-bd-3-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-la-1-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-la-1-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-la-1-3` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-la-2-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-la-2-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-la-2-3` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-la-3-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-la-3-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-la-3-3` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-seg-1-2` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-micro-ima.html?u=ima-seg-2-1` | `cecb77cc6200fe71bb607c831338e66d90777ba1` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-portugues-casan.html` | `c98a3e9ee86521fbc43e06bd977c5783bbd9c7b6` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-rlm-casan.html` | `bcb8d73398fff38836ed5543361ab2aaec0ab8cc` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/questoes-seguranca-casan.html` | `7767531675cea7e11cec064783e372e030e3fba7` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/revisao-casan-ima.html` | `656eb4598c6abd0921c6350c15863790853b563c` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/rlm.html` | `a23748bc63a3d3ed11326a1430a2a890df16cc4a` | 320, 360, 390, 430, 768, 1280 | 0 | 144 rótulos, 15 contraste, 2 nome de link | inicial 320: miniatura inspecionada; novo aceite pendente |
| `aulas/seguranca.html` | `e7d47dd893e310e9b39581bf620ca8d35ee98e2f` | 320, 360, 390, 430, 768, 1280 | 0 | 2 rótulos | inicial 320: miniatura inspecionada; novo aceite pendente |
| `conta.html` | `5cc7bad153e418ac9b266216e22ccddaf6715ea9` | 320, 360, 390, 430, 768, 1280 | 0 | 2 contraste | inicial 320: miniatura inspecionada; novo aceite pendente |
| `index.html` | `9d331c0d87c432b5a598e43e177a19390abcc032` | 320, 360, 390, 430, 768, 1280 | 0 | 12 contraste | inicial 320: miniatura inspecionada; novo aceite pendente |
| `planejamento.html` | `04429280f9a0d352c2f7cae6faa1f510d7385ecf` | 320, 360, 390, 430, 768, 1280 | 0 | 2 contraste | inicial 320: miniatura inspecionada; novo aceite pendente |
| `progresso.html` | `ec7aa2337549b9e85ae1fc2a45355658b2a53dee` | 320, 360, 390, 430, 768, 1280 | 0 | 92 contraste (redireciona para catálogo) | inicial 320: miniatura inspecionada; novo aceite pendente |
| `revisao-casan-ima.html` | `d9714d5d55ea6b08c52441db3d4534b106e76d78` | 320, 360, 390, 430, 768, 1280 | 0 | 0 violações automáticas | inicial 320: miniatura inspecionada; novo aceite pendente |
| `revisoes.html` | `94c61129cf31dafcc80260feb50e41fc157ae65e` | 320, 360, 390, 430, 768, 1280 | 0 | 2 contraste | inicial 320: miniatura inspecionada; novo aceite pendente |

### Manifesto de assets da base examinada

- `assets/adaptive.css`: `1bbe43f074c8eb2c58cff2721f48498041e2554b`
- `assets/adaptive.js`: `168986d430c0f901e0ffd282d5b3c2e9d5d41db4`
- `assets/auditoria-aulas.js`: `51c07a710b8cc9edd0995c56bf98e21798e835b8`
- `assets/cobertura-casan.js`: `5b3c28d1f7b4168460b48580d55bfcef5bcdbec9`
- `assets/cobertura-ima.js`: `a885fa29cb8c04295498f6da13b97ee338ebafb4`
- `assets/cobranca-dados.js`: `9a44a648c77707bc5a9e99a5b24d3638b5aed70b`
- `assets/cobranca-na-pratica.js`: `b0b7209c7a2396e9bec11b051e19c2720fc3b8d6`
- `assets/componentes-didaticos.css`: `07ee79ac4e4b8d0b4d5e7c7523a093f65fd64443`
- `assets/curriculum-study.js`: `ff31c16d62c574bbf99bca1185429a9feeb6583d`
- `assets/diagramas/bpmn-ima-gateway.svg`: `4395c1167b5f2451a0577c83c45dd18d85bb49f2`
- `assets/diagramas/casan-revisao-bpmn.svg`: `328a266656a9fed7a82ec965590cc5dc4a737216`
- `assets/diagramas/casan-revisao-sequencia.svg`: `1010401b217e2d2daaf6553c88c37f1fd8e782a1`
- `assets/diagramas/ima-der-cliente-pedido.svg`: `6fc5cda907779de7bee03edcdc993c1a44f79e9c`
- `assets/edital-pace.css`: `7ee762a94b5bd58f5becef17e4ee9e465ce9fe6e`
- `assets/edital-pace.js`: `84d13a308c7e24257085a1296327a7c31a20fd71`
- `assets/ima-micro-next.js`: `d59a81ef1a3c531644a5d6ed94253cd13fd40f9e`
- `assets/ima-micro.js`: `adaf21c37499a365dc62b03d33b1838acf233e30`
- `assets/ima-study-cycle.js`: `7961f41d191b61f18e0e38e283361448efd0c36b`
- `assets/lesson-end-reading.js`: `515ee9aacde0faff7e18c92de3695f846771f9ef`
- `assets/lesson-enhancements.css`: `9cf1cc316a5e00818edb5f09a9a61c9bcac50f6f`
- `assets/lesson-unified.css`: `afcfd27bbb9d70700f8617e8832022c491b8ed27`
- `assets/lesson-unified.js`: `d1c4148560409f631ff94f483ebc3584fc1b6bcc`
- `assets/new-lesson.css`: `753d9fc97a7d488c47e814194ecc2a3f1300922c`
- `assets/new-lesson.js`: `ddc386bbabac98a89b3ebe18690012ee05237d7e`
- `assets/planner.css`: `6c923eb4276e3e2dd6fb1315ab86230e98b9950a`
- `assets/planner.js`: `1bb65d36d64220294b5b296944af30ba90fc1ffe`
- `assets/practice-auto.css`: `2aed520bac0604a1d0144c8ba0708306d1062dac`
- `assets/practice-auto.js`: `189c525c38bc6a9ed8554d38a1d0fe52262b0441`
- `assets/quiz.js`: `dfdee3a52d7ee549a8829f615f727bdeecafb896`
- `assets/reader-focus.js`: `14dadf68a1e9fb1c57ff64fa3682388f0c73f7a4`
- `assets/reading.css`: `54f849d9e5f090d9f53694c858b7603567cd705b`
- `assets/reading.js`: `79952bc541a77ef8de3a93e6280ec9f40742738b`
- `assets/registration.css`: `33e5c8aef8b19b49f3d99c2dca65e921b647e0b4`
- `assets/registration.js`: `e4cba0ff150587065cb83de224e2338ece113946`
- `assets/site.css`: `76de1e34b6277184a592738198fbc940aaf16bf4`
- `assets/site.js`: `9dd95284981c05083f7507ac2632657d34966bb3`
- `assets/sync-config.js`: `50d2802a7cbc7f0de652aef6745a5e93966f655f`
- `assets/sync.js`: `00fa626444a85d96d9b3d6f021df453712084e1e`

Não marcar verificado integralmente até examinar a nova execução, capturas de todos os componentes e resoluções e deploy. Manter issue #2 aberta até comprovação.

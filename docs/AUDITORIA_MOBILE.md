# Auditoria mobile — Projeto Concurso

## Perfil de referência centralizado

Fonte única: `config/mobile-profiles.json`. O perfil `poco-f8-pro-approx` simula Chromium Android em retrato, viewport CSS de 385 × 780 e DPR 3, com `isMobile` e `hasTouch`. É uma aproximação automatizada, não uma captura de aparelho físico nem uma inferência da resolução física. O perfil desktop 1280 × 900 também é definido no mesmo arquivo. O script de captura dos depuradores consome essa configuração; não manter valores duplicados em scripts.

A matriz geral permanece separada e obrigatória em **320, 360, 390, 430, 768 e 1280 px**. O perfil POCO complementa a matriz; não substitui nenhuma largura. As capturas de depuradores verificam as dicas contextuais por teclado/controle, estado expandido, associação `aria-controls` e visibilidade real. O relatório consolidado agrupa regras e alvos axe inconclusivos para revisão manual; inconclusivos não são contabilizados como violações confirmadas.


> **Estado histórico — 08/12/2026:** issue #2 reaberta; o aceite técnico histórico de 07/12/2026 ([47922751639](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47922751639)) não certifica versões posteriores nem o novo perfil visual. A regressão automatizada de seis larguras e sua consolidação foram aprovadas para o lote editorial 12–16 ([48125372320](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48125372320)); navegação aprovada ([48125372462](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48125372462)). O lote 17–21 foi implantado ([48127238013](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48127238013)); matriz de seis larguras, consolidação, questionários e comparação no site publicado aprovados (48127240001, 48127240075 e 48127240047). Navegação global 48127240333 concluída com sucesso nos jobs smoke-mobile e smoke-adaptive, todos os passos executados aprovados; revisão ce2f2fc. Não é aceite visual individual. Inspeção individual, inconclusões axe, perfil POCO F8 Pro e rastreabilidade transitiva permanecem em MEL-MOBILE. Não é certificação WCAG nem teste físico/com leitor de tela. Preservar evidências históricas abaixo.

**Atualização: 21/11/2026.** Inspeção estática de fontes e alterações no repositório. Não houve confirmação de teste Playwright, inspeção de capturas em todos os tamanhos ou implantação pública neste atendimento. Nenhum registro de leitura ou desempenho pessoal foi publicado.

## Regra e retomada sem trabalho duplicado

- Testar em **320, 360, 390, 430, 768 e 1280 px**, incluindo overflow horizontal **interno e externo**, SVGs/UML, tabelas, fórmulas, código, menus, quiz e variantes de microaulas.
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


## 07/12/2026 — nova execução após correções de contraste, rótulos e índice

**Revisão testada:** `27ff25290d448999539c2bfbb6669cfd088e84f3`. [CI global 47845966664](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47845966664), job 146721684454, [ZIP 16072371677](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47845966664/artifacts/16072371677), SHA256 do ZIP `b393c36fdb398c0f535b37183c71c1f7f738abd4dfce512ab997b5cd38376cac`. Relatório JSON efetivamente extraído: 170 URLs, 1.020 combinações, 4.518 verificações, zero overflow interno/externo, zero erros e zero violações axe em 340 análises (320/1280). As 470 ocorrências confirmadas na versão anterior foram eliminadas no teste. Há 379 entradas inconclusivas de regras axe (328 contraste, 49 ARIA, 2 rótulo), com 3.101 ocorrências de nós a conferir manualmente; não são violações confirmadas. Não equivale a certificação WCAG.

**Visual:** inspeção efetiva em painéis de miniaturas das 1.020 capturas iniciais nas seis larguras, antes e depois das correções, e das 304 capturas de componentes em 320 px da base anterior; 373 das 809 imagens de componentes na nova execução são byte a byte iguais às da base, mas nem todas foram inspecionadas individualmente em escala integral. Figura CASAN 1.1 na revisão final aberta em escala integral a 320 e 390: quatro eixos, competências e nota integral legíveis, sem scroll lateral; a sobreposição observada na captura anterior de 390 não aparece na final. O teste de código público 47845966582 acessou a URL pública e confirmou CSS/JS publicados, realce de sintaxe sem bordas internas e overflow zero a 320/390/1280; suas três capturas também foram abertas. Índices recolhíveis das aulas diárias, microaulas e legados compatíveis foram testados abertos/fechados no CI; desktop mantém o índice. Capturas iniciais de templates sem parâmetro u mostram aviso no corpo, porém rótulo de carregamento remanescente no índice; registrar como melhoria de estado vazio, não como erro de rolagem. Sem teste físico. Não declarar conferência manual integral de cada componente/estado ou conclusão WCAG.

**Regressões:** [navegação 47845966586](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47845966586) (4.518 verificações de reflow em todas as URLs mais navegação/Lido, padrão comum e sincronização simulada); geradores 47845966886, backup/migrações/planejamento 47845966672, RLM 47845966652, dirigido IMA 32–34 47845966662, [quizzes 47845966780](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47845966780) (84 URLs, 740 ocorrências, 243 blocos, 1.458 verificações de viewport; respostas sintéticas) e código público 47845966582, todos sucesso. [Pages 47846025108](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47846025108) concluído com sucesso para `6ea1d6b1b45e7a4bc052e0456990445095255d6f`, que difere da revisão testada apenas pelo registro de auditoria. Nenhum contador de aula ou progresso pessoal modificado.

**Estado:** aceite automatizado de responsividade e acessibilidade concluído e publicação confirmada; aceite manual integral ainda pendente. Issue #2 permanece aberta conforme condição do usuário. Próxima ação: examinar em escala integral os componentes e estados restantes, resolver inconclusivos de axe por seletor/contraste efetivo, corrigir estado sem parâmetro u e revalidar alterações de dependência. As regras privadas e públicas de não rolagem permanecem aplicáveis.

| URL | SHA HTML | Resoluções px | Overflow | Violações axe | Regras inconclusivas (320+1280) | Estado |
|---|---|---|---:|---:|---:|---|
| `aulas.html` | `1413bdbc4157fecb7344eecfb473555ab9f23609` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/administracao-publica-ima.html` | `3d8187127c2e517a1d2ab92ade0b51558c15126b` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/algoritmos-oo.html` | `245936ae2e862455b9c6ab9d2c77c771a05ad8a6` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/banco-dados.html` | `3bbef362fdccd0c993d713f34c81c2402be69380` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/engenharia-qualidade.html` | `38aa14460a2d09c58975d3cfafc9d4a05a4590df` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 6 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-11-24.html` | `267ce2061f99997bf3aa3f44514236ac25a0f109` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-11-25.html` | `727287095eaf2e61ee43e4cc7a830a93c26f78c9` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-11-26.html` | `daa0607d4e920ab87a703588ff5506fe5e53998c` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-11-27.html` | `2729ec11efd8db1d4c5945b01c9bf8f7a13aade6` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-11-28.html` | `2035426e7dcb0b96f17f2511d48ee13f90e84850` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-11-29.html` | `8716b491cc20d76463908eae6fa7f2a4c9483d5a` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-07.html` | `2eb97cec5cdcddd398ed8007f37d102a1a36d934` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-08.html` | `40153664e52c0800f348b1a01de9d1e4bfa21752` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-09.html` | `fd20ef50c50de383a8cc64c8b8f908f47c921534` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-10.html` | `3e5e8042eef57f869d47ca1e2a9d871c707676bf` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-11.html` | `56633685b2308eddeaad63949ebebcbdd054f8a6` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-12.html` | `ec199a42e7c03028249b6704d31fcafa39a5d99b` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-14.html` | `e542e58bb6f81407fcb67aa71d7ed95c704ee8f9` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-15.html` | `fe50f88bcd6b0443af06e8951b1531acfcf8f0ef` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-16.html` | `80618579e2eadb52a17bd20f8c35143c014dc9de` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-17.html` | `400e464da8945e0c2ce4c61846c793373925799e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-18.html` | `9513bf8c14a0f346b5bfd130d40a2f536c26ed5d` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-19.html` | `0b28c415f4db741af09cb8c281b4aa1467da8b7a` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-21.html` | `084b6a006d8db6a881c5ddf1e94283bec9eb0efe` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-22.html` | `82d1f80d843beeb2b7b3f759d23831343c99a656` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-23.html` | `5aaf2c70b73a86d7f292c7469772d144fbe86be3` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-24.html` | `b4a38318fc14e93cb233d4d6acd85b364555175d` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-26.html` | `9a1b94c4711acfa3f94bcf73d2f4fb5e12409a11` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-28.html` | `f1a439d874ddfd441a5838a37847b70ddb9c341d` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-29.html` | `08fa5aa5c66326b3dfe67d13af89d66f260487ee` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-30.html` | `559bf9db0d256341993896671ded72a2f2e7a522` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2026-12-31.html` | `a394ff46793bb79b34be6479394b39560b73a219` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-02.html` | `8fbfeb1cb371fa03fbf0a483d0b3ea8dab23b2c6` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-04.html` | `9ef72c4394147e8eb1a27fc19eb289c81b3c0fb0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-05.html` | `659ecf42d63354c1011550565f8aeb132107b111` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-06.html` | `e4129db30c33031c9ec87ee070115662eb52b3b6` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-07.html` | `32baf4e751d87c4d0f1beb0562b7ee0a568a2d88` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-08.html` | `9f4b6695485edd54b24f7b25ffd41e7188f1ffd5` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-09.html` | `6b49577de546d3c99361933e4274cedad038b6ff` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-11.html` | `a15a98e0851c32e688e4777ab3b5143441740df8` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-12.html` | `37899b75e0bb2d8d6ea3f628aecd2a94681509e3` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-13.html` | `bcfdd850345043a7a856bb04db4f48db442c71fa` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-14.html` | `c61ff2f57607624e0a4017b6fb2530effbfef3b8` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-15.html` | `33a1e49e65aa283fdb3ecdfdab153daacaefd2e7` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-16.html` | `f50028650014652251b546180bdeea029e5102fa` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-18.html` | `a661a9f7048aebc705bc93b0ac77ec55a7a9b0a9` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-19.html` | `0466ef4cd6db036148a6a9c4effed482ee1cee23` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/ima-2027-01-20.html` | `68e712ac27dae45b0306146fbaa74fb2b752411b` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/legislacao-ambiental-ima.html` | `d8ca5d2a9333fb440a6a91d5bc04c1513cc9777d` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/legislacao-casan-20-11.html` | `a8e279039428fc98f1250f37b174b507e606f02d` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 4 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-adm-1-1` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-adm-1-2` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-adm-1-3` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-adm-2-1` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-adm-2-2` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-adm-2-3` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-adm-3-1` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-adm-3-2` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-adm-3-3` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-alg-1-1` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-alg-2-1` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-bd-1-1` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-bd-2-1` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-bd-3-1` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-la-1-1` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-la-1-2` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-la-1-3` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-la-2-1` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-la-2-2` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-la-2-3` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-la-3-1` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-la-3-2` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-la-3-3` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-seg-1-2` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/microaula-ima.html?u=ima-seg-2-1` | `ad9881097adf7b35eb2db1bf9b1d78e3ae78d5f0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/portugues-casan-19-11.html` | `ae4f04a21a46b8c7e4fe1e504aa0dd4bd59cb598` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-algoritmos-casan.html` | `bd6a0c19fd03b19b82c74fdd8be3ad80577012e7` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-banco-dados-casan.html` | `b86ef63a4c1ff17553d617bdd4368b089869e35e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-casan-21-11.html` | `742ce6d2efa26b5e849fee649046e4ac648ae1ac` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-engenharia-casan.html` | `26be84376197d8868ad8ccc6cb6c25a2f1ce20e5` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-extra-fundamentos-casan.html` | `1bc87288500d161789a6da2badcfd704be5864c8` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-extra-lacunas-casan.html` | `b2dfd8ee14edc367bccf66c8d46843fea9450d33` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-extra-processos-casan.html` | `8c95af36d0bb761772a8a805831af1df1056dc59` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-extra-revisao-casan.html` | `1bcbe50c8932099bff70416282194248321794b0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-extra-web-legado-casan.html` | `9c6fb5c18d3cdafb246874c8c75c186593aa5f39` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-11-24.html` | `fa35f13ad759e818911fd024dbe19406a7bf16b6` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-11-25.html` | `04e8f3ef4779c281905e0c52d82b6d8cd14c8e68` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-11-26.html` | `a7037c04a18e959f72acb1b15bc4e1cc1279063f` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-11-27.html` | `0be9c3b2188229e0d88f36bf182ceca5bcbb0c9a` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-11-28.html` | `4a908c09cd933fed2f2c4bca53aca0c272f7c318` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-11-29.html` | `02c0e41cd4d2a354d91ceb66491997ae52875ca6` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-07.html` | `0afdc483ca842106ef7975feff1eb0ccdb2ff3ad` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-08.html` | `568cc4f3b6c7c8122b18b03ab412d2b4e7747e9d` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-09.html` | `9a954f2955488e2de2e583717023cc5b9578ab12` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-10.html` | `c8e8a289ce41637b1b752d2ec30d7940c63853f6` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-11.html` | `3eb8c3ce035934dba03cc1699c4c59b63fe3c8b2` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-12.html` | `371ef044744b40d1e6e7d6141824b6628e493749` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-14.html` | `f0785db3550da9afb9a200229bacaec275b04201` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-15.html` | `b51083dabbbce3eb57fcc0724697e90376f2235a` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-16.html` | `cea4215b7b2d8f5ffad56f7fe695ca7840a877e8` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-17.html` | `f234a33b65384a9c3248b4ce5416fa3ab0198fb2` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-18.html` | `341afea80ca3ac546f0dc5bbafa5253bb5228039` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-19.html` | `2c6be89993d182ee352d8cfe59a38314924628c2` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-21.html` | `69318c2807fc3f744576690c7473371f52a22751` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-22.html` | `ee80d6cfad09c801d199b85cae434d0cc942a2d5` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-23.html` | `f85b8531f0965fb8fec2d48286013c63acfb7bfc` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-24.html` | `e459c56fff6819277aa4e7078e1b2ee506a30c15` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-26.html` | `8e81269a2e5ed6ffb7ef83ac737aa0fe33ca6bb5` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-28.html` | `c56f42e12e9166d877ecaf1a10d8684773b64e9a` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-29.html` | `cc4e385b49e49f0f3a549ef5bbcccae89bf8dbc0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-30.html` | `3e948d22c413cf030455ba51e6a23e049611ad57` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2026-12-31.html` | `0a00358ea0367b96ee372b6911f45373b074e3ae` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-02.html` | `a725c0acb94015fee986a59dd9c44398c4abe741` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-04.html` | `21112553b1c91cd09675abe73dfab087cd6688aa` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-05.html` | `9112d3cdfc8fedbb7da455538815f796a8dcb308` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-06.html` | `529e5ffd1bba2aaa00fb7e23c69865df59d88fc5` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-07.html` | `c645864dc44c40f92c8c1b88867e1d75976bb26e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-08.html` | `8a9818324143fc5f6dad289d3011d919d264d4a3` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-09.html` | `f1147cc2ca2695a6dd51c1f68d1f1e457abf70eb` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-11.html` | `cbc2caa38cf8edf54abf5b21da172705bc350a4c` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-12.html` | `5ebc41fcf53cfc6810765ae5a8486d785357236c` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-13.html` | `c4a6e4f237a03299c68393af735860f5d78d7eca` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-14.html` | `8fd8e6a61849270cc3b4e698227f2bad1b0d80c0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-15.html` | `d9e966d2ed121e2d83048296a614212b712482b5` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-16.html` | `15852717eaed605cf58a596ce0ee158e6473b742` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-18.html` | `7f43dd7ec563802e702713db86862a0dac620f86` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-19.html` | `b913713fc82e6f274bd4d61b1a57cbee2c75314e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-2027-01-20.html` | `fcbece045488da728cc397ac519933db0a9da6fc` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima-especificas.html` | `8497aeefe7abb99e812ca2a8bdc11d9474abf40f` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-ima.html` | `5dbf93b38efc2f43c4662c8d73e7e420024037c0` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-legislacao-atualidades-casan.html` | `544bfe418a5a2fb7778a43b9607d09c272b0ab41` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-1` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-2` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-3` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-1` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-2` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-3` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-1` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-2` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-3` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-alg-1-1` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-alg-2-1` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-bd-1-1` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-bd-2-1` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-bd-3-1` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-la-1-1` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-la-1-2` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-la-1-3` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-la-2-1` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-la-2-2` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-la-2-3` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-la-3-1` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-la-3-2` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-la-3-3` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-seg-1-2` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-micro-ima.html?u=ima-seg-2-1` | `ca4fdcbd45a1ef1be35005305347cf8f1deb9a8e` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-portugues-casan.html` | `500524e1ed18f92582b7185d5ee456d1729e14a4` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-rlm-casan.html` | `dfe664fa6273117902734e1a115871cf65539202` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/questoes-seguranca-casan.html` | `11fea91df43085b49a4cfd38346a621353defa58` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `aulas/revisao-casan-ima.html` | `e3608dc7815f7b9239fb5cff488831a8bcc04947` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 3 | verificado automático; inicial visual inspecionada |
| `aulas/rlm.html` | `280e58169a91276501956e77c6f5a3a0e7fb5ead` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 4 | verificado automático; inicial visual inspecionada |
| `aulas/seguranca.html` | `992c3ef56268a18bea12957f6ddc9f6b1f001203` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `conta.html` | `ec7822af79a936c40f8a0a852a8a53dd3d56bbc4` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 0 | verificado automático; inicial visual inspecionada |
| `index.html` | `57595848a565f5ac16dba6082b18f139069f7c8d` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 4 | verificado automático; inicial visual inspecionada |
| `planejamento.html` | `7f37e3ffbb17c5472787d81529f1bad640452822` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 0 | verificado automático; inicial visual inspecionada |
| `progresso.html` | `ec7aa2337549b9e85ae1fc2a45355658b2a53dee` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 2 | verificado automático; inicial visual inspecionada |
| `revisao-casan-ima.html` | `d9714d5d55ea6b08c52441db3d4534b106e76d78` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 0 | verificado automático; inicial visual inspecionada |
| `revisoes.html` | `fedd1abac2d1514669788ae4209b2761afbb8f66` | 320, 360, 390, 430, 768, 1280 | 0 | 0 | 0 | verificado automático; inicial visual inspecionada |

### Manifesto de assets da revisão testada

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
- `assets/lesson-unified.css`: `727ddabc02dedbf1314252e1ce36a0fee58a59ad`
- `assets/lesson-unified.js`: `c22bf693d150412a3ec064c858336fdecae75e8a`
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
- `assets/site.css`: `cd549740febc3f332013232a110c6e28779b719e`
- `assets/site.js`: `9dd95284981c05083f7507ac2632657d34966bb3`
- `assets/sync-config.js`: `50d2802a7cbc7f0de652aef6745a5e93966f655f`
- `assets/sync.js`: `6732d85b0ea9c149eca7649e8a445da1e2d3148f`

O JSON do artefato inclui as dependências diretas por combinação; qualquer mudança posterior em HTML, CSS/JS ou dados relevantes invalida a evidência aplicável. Não confundir este aceite técnico com auditoria curricular.


## 07/12/2026 — retomada de aceite visual e acessibilidade

- Base verificada: revisão `9b651db70b934374395fc8567dfc005cb21f9002`, [CI 47879608465](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47879608465) e [ZIP 16087623831](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47879608465/artifacts/16087623831) efetivamente extraído: **180 URLs, 1.080 combinações, 4.862 verificações, zero erros, zero violações automatizadas**. Os quatro estados vazio/inválido de microaula e questionário possuem agora retorno explícito ao catálogo, sem falsa indicação de carregamento ou ações de estudo. Os 399 resultados de regras inconclusivas incluíam 348 entradas de contraste (2.840 nós), 49 de ARIA (325 nós) e 2 de nome de rótulo (2 nós). Foram detalhados os seletores no JSON. Nenhum dado pessoal foi utilizado.
- Capturas da revisão `7c18aab9c376d1898081fc98b54dfc42b072e7b2` (ZIP 16076158998) permitiram identificar rótulos muito pequenos em diagramas SVG legados, especialmente UML/DER. Foram implementadas 28 alternativas verticais explícitas com conectores e rótulos legíveis, preservando figuras originais no desktop, mais ajuste geométrico de quatro gráficos interativos RLM em `5d66a032d4c09b8452e60025f185dc7067076d29` e `d0d4b626ce66fb8a33665616331be5a6b5e70d78`; Pages dessa segunda revisão aprovado (47881489873), geradores, RLM, quizzes e código publicado aprovados. Testes incluem quantidade e visibilidade das variantes e estados vazios.
- Nova revisão de contraste e ARIA: semântica de grupos em filtros, cartões responsivos, exemplos, fórmulas e outros agrupamentos legados, rótulo visível do botão de tema, eliminação de rótulos ARIA redundantes das 71 etapas RLM, fundos sólidos de contraste auditável e conversão de tabelas com cabeçalhos múltiplos, rowspan/colspan, rodapés e proteção de IDs/controles. Todas as referências versionadas dos assets alterados foram renovadas. Fixture sintética incluída no CI.
- Capturas em escala integral de todos os estados ainda não inspecionadas; os alertas de contraste por imagem, sobreposição e conteúdo não textual ainda exigem avaliação manual. Tentativa de Chromium local com pacote público do Pages bloqueada por política do ambiente (ERR_BLOCKED_BY_ADMINISTRATOR), não conta como teste. Não concluir a issue #2 nem incrementar contadores de aula sem evidência integral. Nenhum registro pessoal foi modificado.

### Inventário de HTMLs após alterações compartilhadas — aguardando CI da nova revisão

A tabela abaixo identifica o blob final de cada HTML; comparar também as dependências e os dados dinâmicos. A árvore de código contém assets `lesson-unified.js=686f2546a557a0fa04eba3eb5fd32264ae87ad86`, `lesson-unified.css=f8dca7dbf4382514e1435f798d8721db2e0178ef`, `site.css=340de94845d3a6ba94adc5dbe804832137ef65c1`.

| Arquivo | SHA HTML | Estado |
|---|---|---|
| `aulas.html` | `67ea45ecb1eebc97eaa34e8794b1e9c4216e4f09` | corrigido, aguardando teste |
| `aulas/administracao-publica-ima.html` | `c05f6997e3b5671400e9355f2a8d767e913f9bba` | corrigido, aguardando teste |
| `aulas/algoritmos-oo.html` | `7f5af39ef65c5e6022bb352cc5f759ce1844785b` | corrigido, aguardando teste |
| `aulas/banco-dados.html` | `a7b77dd04dff9d75353bfc23f9defda3fccf9459` | corrigido, aguardando teste |
| `aulas/engenharia-qualidade.html` | `4cc0326f6707ba81b3162564ac456f3db8fba2a7` | corrigido, aguardando teste |
| `aulas/ima-2026-11-24.html` | `2a2a355f317811af01f9a72c72cbf9cd2381135a` | corrigido, aguardando teste |
| `aulas/ima-2026-11-25.html` | `1642b65582ad3eae8fba71c1626bddc89302947f` | corrigido, aguardando teste |
| `aulas/ima-2026-11-26.html` | `1a43d9825858db8df5563c2359ab4492d12aefbd` | corrigido, aguardando teste |
| `aulas/ima-2026-11-27.html` | `59cccff69fbbd18c7e49ec89a4787974f3f7042c` | corrigido, aguardando teste |
| `aulas/ima-2026-11-28.html` | `da9f615cc1176fe10edbe2a3907bffa8eff210a1` | corrigido, aguardando teste |
| `aulas/ima-2026-11-29.html` | `9b1ae169168eb35ce12841da46a2cb0dd7d39ea9` | corrigido, aguardando teste |
| `aulas/ima-2026-12-07.html` | `9de05e96eba69eeab7b2610f31bd1af92c0a42d1` | corrigido, aguardando teste |
| `aulas/ima-2026-12-08.html` | `42b61af336707bf62517f00cd54b55f98da7cb9d` | corrigido, aguardando teste |
| `aulas/ima-2026-12-09.html` | `e87a68c9310552e3595605c2564a27bcf32c7431` | corrigido, aguardando teste |
| `aulas/ima-2026-12-10.html` | `404f7c21de764ffabb77d5d61aa13b91569ed70f` | corrigido, aguardando teste |
| `aulas/ima-2026-12-11.html` | `5f56cb80a55a786f499823a0ee20498c75b2775d` | corrigido, aguardando teste |
| `aulas/ima-2026-12-12.html` | `9d43130ba4ac7c6cb67be6e9f2f5af41f20f86b5` | corrigido, aguardando teste |
| `aulas/ima-2026-12-14.html` | `a46e9c69e4af7d3b355cd92b1d9207320f00c064` | corrigido, aguardando teste |
| `aulas/ima-2026-12-15.html` | `6c1806be3d1b8f7244666336a8d6a7db600da8c4` | corrigido, aguardando teste |
| `aulas/ima-2026-12-16.html` | `6116aa974d0eed798f6b605d654d86eb07de498f` | corrigido, aguardando teste |
| `aulas/ima-2026-12-17.html` | `1da06a4a62583ca8e4383417c272f26ca58c7e0b` | corrigido, aguardando teste |
| `aulas/ima-2026-12-18.html` | `4dc71cfa18cd9596e700236ca746c5081cc0df38` | corrigido, aguardando teste |
| `aulas/ima-2026-12-19.html` | `fcb540ff2526959eb909c72451f85b120ea8fe13` | corrigido, aguardando teste |
| `aulas/ima-2026-12-21.html` | `d4a06ab4350a80bed583b6020173505f5d1a106c` | corrigido, aguardando teste |
| `aulas/ima-2026-12-22.html` | `339641332e5ce7283df1b9237234dcf357c37b47` | corrigido, aguardando teste |
| `aulas/ima-2026-12-23.html` | `76d5c07b585166baee5a46131db61501b651ab6c` | corrigido, aguardando teste |
| `aulas/ima-2026-12-24.html` | `19f75256a029e49b217561aa83a980151af0d53a` | corrigido, aguardando teste |
| `aulas/ima-2026-12-26.html` | `6ca631ef601fff88ccc95af2e43fdfac724c49de` | corrigido, aguardando teste |
| `aulas/ima-2026-12-28.html` | `bb4732130e4c00d03695912ad08fbd69d96e5835` | corrigido, aguardando teste |
| `aulas/ima-2026-12-29.html` | `7fe9d314e6dacf1a84b4ef89cabc491bccd42399` | corrigido, aguardando teste |
| `aulas/ima-2026-12-30.html` | `d4bae9e8e3a7b05fd83c1b9bbecb223879c9c6c8` | corrigido, aguardando teste |
| `aulas/ima-2026-12-31.html` | `d01c8e828e1ed1fb01ac4882011b9de3bbd9e8bb` | corrigido, aguardando teste |
| `aulas/ima-2027-01-02.html` | `53bd9aa3315da903f99749d12f3589adb0270eef` | corrigido, aguardando teste |
| `aulas/ima-2027-01-04.html` | `18a4307681aa8c7faf0a5e9f1811496186ed5437` | corrigido, aguardando teste |
| `aulas/ima-2027-01-05.html` | `3908ab24bca3ec013ab37bd8f3b717690a4f2b8d` | corrigido, aguardando teste |
| `aulas/ima-2027-01-06.html` | `f0698e641525384df87b3700bd79ca9d5556b39e` | corrigido, aguardando teste |
| `aulas/ima-2027-01-07.html` | `91b410736744df8a06ac945c963676ce70d10a3b` | corrigido, aguardando teste |
| `aulas/ima-2027-01-08.html` | `266669703580639e443397a55464f60ec0692100` | corrigido, aguardando teste |
| `aulas/ima-2027-01-09.html` | `baf1950d9a94b7a96027328e1fa9c3f269dacb5f` | corrigido, aguardando teste |
| `aulas/ima-2027-01-11.html` | `3e4826d65efbb7f200a83c3c4c0b85aa1ce5e68e` | corrigido, aguardando teste |
| `aulas/ima-2027-01-12.html` | `c0827887fc81a788f348b7a9d7772fc4b61cfabb` | corrigido, aguardando teste |
| `aulas/ima-2027-01-13.html` | `518fda482ac5309ae901c896b15a070aed3cb1bc` | corrigido, aguardando teste |
| `aulas/ima-2027-01-14.html` | `2477a69209f4c401820d6ef9c2e1f80a37cc2583` | corrigido, aguardando teste |
| `aulas/ima-2027-01-15.html` | `b269a497893c716e03bd5e9a266461a24ed28335` | corrigido, aguardando teste |
| `aulas/ima-2027-01-16.html` | `edac8e62a536c739c8b521d0c4814b82272cdfe0` | corrigido, aguardando teste |
| `aulas/ima-2027-01-18.html` | `d5625b9b49adf5fd49d3ace69a313ffa31405ffc` | corrigido, aguardando teste |
| `aulas/ima-2027-01-19.html` | `673cccf084b5274ed4b978f1252d9daad1a0c080` | corrigido, aguardando teste |
| `aulas/ima-2027-01-20.html` | `1ede5b609a864fa4b6d68234b06ee3ff5e649657` | corrigido, aguardando teste |
| `aulas/ima-2027-01-21.html` | `d586278eaba8293eac558b321703aa81e66b3050` | corrigido, aguardando teste |
| `aulas/ima-2027-01-22.html` | `e2c062b212dcfdabc9c46a0dcef4aa3beb58206f` | corrigido, aguardando teste |
| `aulas/ima-2027-01-23.html` | `ddd112f678b04dc4e3b39ea6541ae65c747a2f41` | corrigido, aguardando teste |
| `aulas/ima-2027-01-25.html` | `a335a736ef7f40286eff2fe139cc56897c49e997` | corrigido, aguardando teste |
| `aulas/legislacao-ambiental-ima.html` | `664ddec3033368a1b64f50c6130abd181e1f40d1` | corrigido, aguardando teste |
| `aulas/legislacao-casan-20-11.html` | `7d135867282c86dde97a1835b53f873b36cc0da0` | corrigido, aguardando teste |
| `aulas/microaula-ima.html` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | corrigido, aguardando teste |
| `aulas/portugues-casan-19-11.html` | `1619e23368c7f69403aba600e92b4e0a66a2492d` | corrigido, aguardando teste |
| `aulas/questoes-algoritmos-casan.html` | `bcec64ea0af594801d235486083de725a3c9c2f9` | corrigido, aguardando teste |
| `aulas/questoes-banco-dados-casan.html` | `a24cc925ed69e897c7d07b2f88c6619958aacd4e` | corrigido, aguardando teste |
| `aulas/questoes-casan-21-11.html` | `077cb8d2e5591cc92ec09d85c66c7bed6e5fe646` | corrigido, aguardando teste |
| `aulas/questoes-engenharia-casan.html` | `5dd7f2270a66d2f7edfe1dcd4d36dca2a439b772` | corrigido, aguardando teste |
| `aulas/questoes-extra-fundamentos-casan.html` | `1e7fc4dd6d8bf9a0e330d0ea726484f2b834e7fc` | corrigido, aguardando teste |
| `aulas/questoes-extra-lacunas-casan.html` | `4978e16963c0053ee5a24f41defaacb72d534129` | corrigido, aguardando teste |
| `aulas/questoes-extra-processos-casan.html` | `4d6ccd0e77a8d2d8ce32b8cad7a28c47adedf322` | corrigido, aguardando teste |
| `aulas/questoes-extra-revisao-casan.html` | `f97b1f8ed97f4e09001fc1e0a47c3554368df6d0` | corrigido, aguardando teste |
| `aulas/questoes-extra-web-legado-casan.html` | `41ebcfdee8ea6eb09f8fd948c54ccf0efad1688b` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-11-24.html` | `cd26f72b3e8f67bb8eaf9b9536b128ff860251e2` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-11-25.html` | `bbbb7ffc0052f299ea7114830a2293184b6739d6` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-11-26.html` | `8dcebc9387cdb871966225e7f1c7ba5bd9e4cd60` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-11-27.html` | `d11936571b6f07c22e5dcd87f53d114f776d21ab` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-11-28.html` | `eb160d3893225326ce714920645197f4426b068c` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-11-29.html` | `dd55d70aeb053398bac019cf4c68fc2b3835f166` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-07.html` | `f372446e007778278bf8fc1883562d8ead701abf` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-08.html` | `8bf48b2495035c792045e73c02f7a6ff298ee02e` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-09.html` | `d9246c387339259d265378b5b1460d23c8297039` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-10.html` | `3f37f818c429542d3b2ada837e57ecbefa7e8f41` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-11.html` | `c65d20826ad27615fb44327b347f608b1fd70ca2` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-12.html` | `c330dd2990328bd31826343d330e22e75cb72b51` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-14.html` | `b61dfc3c6811b760b429e024917ba0f91c454301` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-15.html` | `58e9479faf9eeea7ac2124ae514504cc15a2ffb2` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-16.html` | `d38c5e1c25b41c00940e2c110f0ae1243745a8d8` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-17.html` | `72e7d026d47ccdfc2529a51198b4dae335a361fc` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-18.html` | `281df6faf452cd36a082a682995a5e5ff58837d6` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-19.html` | `21549f91ad8635d8ad0bec4d220a486bda68a104` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-21.html` | `6a0866590e43b5d299620e4e31a8c0fdf7444317` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-22.html` | `f0373245c3ec34b16068685a2c0d6e77a84538a9` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-23.html` | `57f525a499ad5b90495c2e61e1a4e39ae4a331d9` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-24.html` | `953e7c4a50e7920da4c3a4cc35d946b0bf34184d` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-26.html` | `6b04917af8ea05128ed74310b21fc7731145ba65` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-28.html` | `75a533b8e4478fa8986a7fc2d9eb50cbcf35dea7` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-29.html` | `d604669425ad92ec9760e55127005983461109ef` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-30.html` | `d4af968d64cfb70c814d9e326cd28d5d2bb8cbac` | corrigido, aguardando teste |
| `aulas/questoes-ima-2026-12-31.html` | `e6c33f973cead4625b7bf61079fbcef723be8e70` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-02.html` | `054d0ffaff952b078e119c2187943ecd45ea0c29` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-04.html` | `59d7c8ee2dd53997800218749cee0a3097eae082` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-05.html` | `347e6579bf45699e892403bad651fa67f3bf944f` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-06.html` | `349d549bd57637ff23bf475efad0fb4619cfb225` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-07.html` | `4f7a6bfbffd15dac3f92872eb2b8006dfaf3cc41` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-08.html` | `4bd35ed0f14fcafff09a0cc4c2f5cb32783b02a2` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-09.html` | `da14616c35ce93e81eda345a1c333c61cb2600d7` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-11.html` | `75d205d1facbb9949ddf269d9996c6348c66b156` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-12.html` | `9d0e2aace0d872dc03bdd14118443b3396da5397` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-13.html` | `f2cabe8f0b418d7276d4426d54485db560b0fd7d` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-14.html` | `7d591e1ae3a07b4c7e525d69789eeadc223c2bb8` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-15.html` | `c0e04fbe7e93eaf15c2dcdfc0a2a222c90ac0cb0` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-16.html` | `b7fe5b797c7d315166fa7726688d85c423d0ad22` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-18.html` | `a143213a53702c8bdeb78c72bdda5b75fbe7ea56` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-19.html` | `f76d706954df57011362e481ff45a6e32711db5e` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-20.html` | `b384f28f60a6170f7daa7ce1cfaf38f823be2b03` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-21.html` | `0dfcaaf0467f9535deecca58a54e063a08150320` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-22.html` | `8107413dbdb60e5e6ef7cbd5bed536b044a9bc16` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-23.html` | `a2c0251020d8829508a57590404bfe95a5ba53ac` | corrigido, aguardando teste |
| `aulas/questoes-ima-2027-01-25.html` | `5d1c9c63c4c55d59eaeb7731b42c0eb7a0827feb` | corrigido, aguardando teste |
| `aulas/questoes-ima-especificas.html` | `495d70f75e66e1a9163b599c8b3b6de9c169e85e` | corrigido, aguardando teste |
| `aulas/questoes-ima.html` | `98aa9290876f760b862af636c31f69985503aba8` | corrigido, aguardando teste |
| `aulas/questoes-legislacao-atualidades-casan.html` | `78e183bc6af1479058846d38d383d333b7870bac` | corrigido, aguardando teste |
| `aulas/questoes-micro-ima.html` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | corrigido, aguardando teste |
| `aulas/questoes-portugues-casan.html` | `3a08a86493daa53582382e8480ba3d47b4654db4` | corrigido, aguardando teste |
| `aulas/questoes-rlm-casan.html` | `22f0dbf13dbfcdbf903afac09b387bdc0be10ee7` | corrigido, aguardando teste |
| `aulas/questoes-seguranca-casan.html` | `0bcccef78851491a5f341a8503e61a36177e9c96` | corrigido, aguardando teste |
| `aulas/revisao-casan-ima.html` | `bc2c33563a1feabf6008da484e0bd038626243aa` | corrigido, aguardando teste |
| `aulas/rlm.html` | `aacb4e01a1a18c06c9cfd1b78b5569b811074c46` | corrigido, aguardando teste |
| `aulas/seguranca.html` | `eed4044b3f61c2817f0a95a193846ce65252ed60` | corrigido, aguardando teste |
| `conta.html` | `a6c72be88416067c3a9da90e1f8e74b3d543dc6b` | corrigido, aguardando teste |
| `index.html` | `05fafae19042b1f902e5cd1c9ad77e34b844579c` | corrigido, aguardando teste |
| `planejamento.html` | `56cd4a1a9c4840e836be83f61e1d30233f327f55` | corrigido, aguardando teste |
| `progresso.html` | `ec7aa2337549b9e85ae1fc2a45355658b2a53dee` | corrigido, aguardando teste |
| `revisao-casan-ima.html` | `c4b63d968cd3e21e5b48d1a0442eebf717b16595` | corrigido, aguardando teste |
| `revisoes.html` | `64501ba58a43800bb801e21ffbe565469004a5bb` | corrigido, aguardando teste |


## 07/12/2026 — evidência de revalidação e correções da captura

- Revisão `f90571a4a949723eef8d54f9aa2ebe5c11542517`: [auditoria 47884008256](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47884008256), [artefato 16090517160](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47884008256/artifacts/16090517160) efetivamente extraído. 180 URLs, 1.080 combinações, 4.966 verificações executadas, zero overflow interno/externo, zero violações axe em 360 análises. O workflow reprovou por 17 falhas de captura de componentes RLM a 320/390, não por falhas de geometria ou violações automatizadas. O ZIP contém 1.942 PNGs. 72 entradas de regras inconclusivas, todas contraste, 603 ocorrências de nós (215 bgOverlap, 170 imgNode, 123 nonBmp, 57 elmPartiallyObscured, 37 shortTextContent, 1 elmPartiallyObscuring); não são 603 violações confirmadas. Redução de 399 para 72 entradas inconclusivas após correções de fundos e ARIA. O teste anterior de identidade visual exigia gradiente; correção `7214eaf4e6a5410f15775ef82c453b42f398c596` validada pela navegação 47885826141, geradores 47885825967 e Pages 47885823411, todos sucesso.
- A captura de componentes passa a utilizar CDP com viewport preservada, scroll instantâneo, estabilidade geométrica antes/depois e verificação de dimensões do PNG. Commit `f0bc8aa5cda3b2103dd003109a2ea45ef68a8fcf`; [CI 47889619883](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47889619883) disparado. Não se suprimiu nenhum alvo de captura; falhas de captura continuam bloqueantes.
- Inspeção de capturas em escala integral: figura CASAN 1.1 a 320 px confirma quatro cartões, distinção de competências e nota explicativa legível. Cabeçalho RLM desktop a 1280 px sobrepunha topo do índice porque a altura fixa de 70 px não acomodava os controles que quebraram linha. Correção local RLM com altura automática e offset do índice medido por ResizeObserver, preservando cabeçalho sticky, links, ID e leitura; nova asserção de geometria. Esta alteração requer novo CI e captura visual.
- Não houve certificação WCAG nem inspeção exaustiva em escala integral de cada componente e estado. Issue #2 aberta até aceite integral.


## 07/12/2026 — revisão visual complementar e execução paralela

- Revisão `2439230db2476700b63c9e45c9a0ee0e7044a2dc`: navegação 47890182237, quizzes 47890182148, RLM 47890182281, geradores 47890182360, código publicado 47890182447, Pages 47890180599 — todos aprovados. Auditoria com imagens 47890182285 ainda em execução na consulta.
- Inspeção das capturas RLM desktop do artefato 16090517160: rótulos brancos da árvore de probabilidade sobre #4b9fd0 e #ed8c80 tinham contraste calculado 2,93:1 e 2,42:1; corrigidos fundos #24658c e #89453f, respectivamente 6,34:1 e 7,03:1. Rótulo da média deslocado para evitar sobreposição com a barra de R$10.800. Dez diagramas de símbolos UML de Engenharia ganharam versões verticais preservando geometria, significados e figuras desktop. Revisão `8d84f44f5d210166440338fe6cc83d035aa7cf30` publicada com Pages 47892826600, código publicado, quizzes, RLM e geradores aprovados. As dez variantes foram renderizadas estaticamente com CairoSVG para conferência da geometria dos símbolos (não substitui Chromium); revisados o traço do caso de uso e o rótulo "mesma pessoa" do diagrama administrativo para eliminar cruzamento de texto.
- Capturas agora incluem SVGs com papel de imagem, imagens, tabelas, fórmulas, figuras, cartões e código, não apenas seletores históricos. Execução por seis larguras em matriz fail-fast:false e consolidação obrigatória dos relatórios/PNGs, conferindo revisão, inventário, dimensões, cobertura axe e ausência de erros. Nenhuma largura ou componente visível foi dispensado; falha ou shard ausente bloqueia aceite.
- A conferência manual abrangeu ainda as capturas RLM desktop de fórmulas, tabelas e diagramas e os materiais administrativos/algoritmos/banco de dados; nem todas as imagens de todas as resoluções foram vistas em escala integral. Revalidar as versões alteradas e a issue #2 após CI. Sem incremento de contadores de aula.

## Aceite da issue #2 — 07/12/2026

**Responsividade do site verificada nas seis larguras; aceite visual mobile concluído.** A versão publicada é a revisão de conteúdo `f670623c23043457dafb81c82b9b736992243b4a`, com deploy bem-sucedido [47894609017](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47894609017) (`ea56a94`, somente registro de auditoria diferente). Não houve alteração em identificadores de leitura, questões, respostas, contadores, progresso individual ou dados pessoais nesta etapa de aceite.

- Inventário: 128 HTMLs físicos, mais 50 variantes válidas de microaula/microquiz e dois parâmetros inválidos; total de 180 endereços. Templates sem parâmetro também testados.
- [Navegação e regressão](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47894517361), job 146893334647: 4.973 verificações, 1.080 análises internas/externas (180 × seis larguras), zero ocorrências de overflow. Inclui os 180 endereços a 1280 px, com captura duplicada desativada. Segundo job de navegação/adaptação aprovado. [Geradores 47894517535](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47894517535), [questionários 47894517679](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47894517679) e [código publicado 47894517650](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47894517650) aprovados.
- [Matriz de capturas 47894517390](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47894517390): cinco jobs mobile/tablet aprovados, 5.216 verificações, 900 resultados por endereço/largura e 1.684 capturas PNG íntegras, sem overflow. Os relatórios por largura foram extraídos e comparados, inclusive contagem esperada e dimensões. Não somar as verificações de duas suítes como se fossem objetivos distintos.

| Largura | Endereços | Verificações | PNGs | Artefato |
|---:|---:|---:|---:|---|
| 320 | 180 | 1.056 | 572 | [16093093110](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47894517390/artifacts/16093093110) |
| 360 | 180 | 1.054 | 180 | [16091594143](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47894517390/artifacts/16091594143) |
| 390 | 180 | 1.054 | 572 | [16094118144](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47894517390/artifacts/16094118144) |
| 430 | 180 | 1.054 | 180 | [16093386685](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47894517390/artifacts/16093386685) |
| 768 | 180 | 998 | 180 | [16092992835](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47894517390/artifacts/16092992835) |

**Aceite visual:** as 900 capturas iniciais móveis foram comparadas com as imagens já inspecionadas, por igualdade de conteúdo e revisão visual das diferenças; 784 imagens adicionais de componentes a 320/390 px foram inspecionadas em pranchas, inclusive diagramas, tabelas, fórmulas e código. CASAN Legislação 1.1 aberto integralmente em 320 e 390 px: quatro cartões, distinção entre titularidade, prestação, regulação e fiscalização preservada, sem scroll lateral. Relações UML mantidas, novos layouts verticais com conectores e rótulos; gráficos RLM responsivos e contraste corrigido. Capturas de feedback e navegação cobertas nas regressões funcionais. Inspeção em Chromium emulado, não em dispositivo físico; pranchas de visão geral não equivalem à leitura pixel a pixel de todo conteúdo.

**Limite complementar desktop, não confundido com falha mobile:** a captura extra a 1280 da matriz foi cancelada por limite de execução enquanto capturava RLM; 172 endereços com registro de overflow zero, 173 exames axe sem violações, 13 regras inconclusivas e 506 PNGs íntegros no [artefato parcial 16096460902](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47894517390/artifacts/16096460902). Não há JSON completo desse shard; a consolidação dos seis ZIPs não foi aprovada. A geometria atual dos 180 endereços a 1280 foi aprovada separadamente na regressão 47894517361. O teste anterior [47889619883](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47889619883) concluiu seis larguras, 4.966 verificações e 1.959 imagens, mas não substitui capturas da revisão atual. A captura desktop foi ajustada em `2345c194a3a9841824c19fb19c5f60ab577b0b6d` para usar screenshot nativo com timeout e conferência geométrica; a nova execução ainda não está confirmada. Nenhum HTML, CSS, JS de interface ou dado didático foi alterado nesse ajuste. A matriz continua rejeitando artefatos incompletos; não mascarar a pendência de infraestrutura como sucesso.

**Acessibilidade:** axe 320 px em todos os 180 endereços, zero violações automáticas; 58 regras inconclusivas de contraste (191 nós, inclusive sobreposição/elemento gráfico). Foram conferidos visualmente os componentes, estilos de texto/diagramas, e corrigidos contrastes confirmados de RLM. Alertas inconclusivos não são automaticamente aprovados; não há certificação WCAG integral. O acompanhamento complementar de captura desktop e de acessibilidade manual não invalida o aceite específico de ausência de rolagem lateral.

**Regras permanentes:** confirmadas em `docs/PADRAO_AULAS_E_ROTEIRO.md` e na regra privada `/Concursos/REGRAS_GERAIS_ESTUDO.md`, sem publicar conteúdo privado. Revalidar sempre que os hashes do HTML, dependências ou fontes dinâmicas mudarem. Os critérios de responsividade mobile da issue #2 estão cumpridos.


### Inventário final por endereço (07/12/2026)

Revisão de conteúdo: `f670623c23043457dafb81c82b9b736992243b4a`. Cinco larguras móveis verificadas em todos os endereços: 320, 360, 390, 430 e 768 px. SHA do HTML, grupo de dependências diretas e tipo de componente constam abaixo. Todos os resultados têm zero overflow interno e externo nas larguras móveis. `verificado (mobile)` é o estado de responsividade, não de domínio curricular ou conformidade WCAG integral. Os estados interativos de quiz foram adicionalmente cobertos pelo teste funcional. Os artefatos JSON preservam as dimensões e os resultados por largura; os hashes de dependências devem ser reconferidos após qualquer edição.

| HTML ou variante | SHA HTML | Grupo | Componente verificado / correção relevante | Estado |
|---|---|---:|---|---|
| `aulas.html` | `67ea45ecb1eebc97eaa34e8794b1e9c4216e4f09` | 1 | Catálogo: navegação, cartões, filtros | verificado (mobile) |
| `aulas/administracao-publica-ima.html` | `09b74df667340a50c7f247d6374154083bc7c12c` | 2 | Aulas legais: diagramas e índice | verificado (mobile) |
| `aulas/algoritmos-oo.html` | `7f5af39ef65c5e6022bb352cc5f759ce1844785b` | 3 | TI legada: diagramas, tabelas, código | verificado (mobile) |
| `aulas/banco-dados.html` | `a7b77dd04dff9d75353bfc23f9defda3fccf9459` | 3 | TI legada: diagramas, tabelas, código | verificado (mobile) |
| `aulas/engenharia-qualidade.html` | `f185a5990b02d517cd38e1bc8acc8bc80b964355` | 4 | Engenharia: UML vertical e tabelas | verificado (mobile) |
| `aulas/ima-2026-11-24.html` | `2a2a355f317811af01f9a72c72cbf9cd2381135a` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-11-25.html` | `1642b65582ad3eae8fba71c1626bddc89302947f` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-11-26.html` | `1a43d9825858db8df5563c2359ab4492d12aefbd` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-11-27.html` | `59cccff69fbbd18c7e49ec89a4787974f3f7042c` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-11-28.html` | `da9f615cc1176fe10edbe2a3907bffa8eff210a1` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-11-29.html` | `9b1ae169168eb35ce12841da46a2cb0dd7d39ea9` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-07.html` | `9de05e96eba69eeab7b2610f31bd1af92c0a42d1` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-08.html` | `42b61af336707bf62517f00cd54b55f98da7cb9d` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-09.html` | `e87a68c9310552e3595605c2564a27bcf32c7431` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-10.html` | `404f7c21de764ffabb77d5d61aa13b91569ed70f` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-11.html` | `5f56cb80a55a786f499823a0ee20498c75b2775d` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-12.html` | `9d43130ba4ac7c6cb67be6e9f2f5af41f20f86b5` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-14.html` | `a46e9c69e4af7d3b355cd92b1d9207320f00c064` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-15.html` | `6c1806be3d1b8f7244666336a8d6a7db600da8c4` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-16.html` | `6116aa974d0eed798f6b605d654d86eb07de498f` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-17.html` | `1da06a4a62583ca8e4383417c272f26ca58c7e0b` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-18.html` | `4dc71cfa18cd9596e700236ca746c5081cc0df38` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-19.html` | `fcb540ff2526959eb909c72451f85b120ea8fe13` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-21.html` | `d4a06ab4350a80bed583b6020173505f5d1a106c` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-22.html` | `339641332e5ce7283df1b9237234dcf357c37b47` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-23.html` | `76d5c07b585166baee5a46131db61501b651ab6c` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-24.html` | `19f75256a029e49b217561aa83a980151af0d53a` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-26.html` | `6ca631ef601fff88ccc95af2e43fdfac724c49de` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-28.html` | `bb4732130e4c00d03695912ad08fbd69d96e5835` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-29.html` | `7fe9d314e6dacf1a84b4ef89cabc491bccd42399` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-30.html` | `d4bae9e8e3a7b05fd83c1b9bbecb223879c9c6c8` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2026-12-31.html` | `d01c8e828e1ed1fb01ac4882011b9de3bbd9e8bb` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-02.html` | `53bd9aa3315da903f99749d12f3589adb0270eef` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-04.html` | `18a4307681aa8c7faf0a5e9f1811496186ed5437` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-05.html` | `3908ab24bca3ec013ab37bd8f3b717690a4f2b8d` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-06.html` | `f0698e641525384df87b3700bd79ca9d5556b39e` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-07.html` | `91b410736744df8a06ac945c963676ce70d10a3b` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-08.html` | `266669703580639e443397a55464f60ec0692100` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-09.html` | `baf1950d9a94b7a96027328e1fa9c3f269dacb5f` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-11.html` | `3e4826d65efbb7f200a83c3c4c0b85aa1ce5e68e` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-12.html` | `c0827887fc81a788f348b7a9d7772fc4b61cfabb` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-13.html` | `518fda482ac5309ae901c896b15a070aed3cb1bc` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-14.html` | `2477a69209f4c401820d6ef9c2e1f80a37cc2583` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-15.html` | `b269a497893c716e03bd5e9a266461a24ed28335` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-16.html` | `edac8e62a536c739c8b521d0c4814b82272cdfe0` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-18.html` | `d5625b9b49adf5fd49d3ace69a313ffa31405ffc` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-19.html` | `673cccf084b5274ed4b978f1252d9daad1a0c080` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-20.html` | `1ede5b609a864fa4b6d68234b06ee3ff5e649657` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-21.html` | `d586278eaba8293eac558b321703aa81e66b3050` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-22.html` | `e2c062b212dcfdabc9c46a0dcef4aa3beb58206f` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-23.html` | `ddd112f678b04dc4e3b39ea6541ae65c747a2f41` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/ima-2027-01-25.html` | `a335a736ef7f40286eff2fe139cc56897c49e997` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/legislacao-ambiental-ima.html` | `664ddec3033368a1b64f50c6130abd181e1f40d1` | 2 | Aulas legais: diagramas e índice | verificado (mobile) |
| `aulas/legislacao-casan-20-11.html` | `7d135867282c86dde97a1835b53f873b36cc0da0` | 6 | CASAN 1.1: quatro cartões verticais e competências | verificado (mobile) |
| `aulas/microaula-ima.html` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; ausência de parâmetro tratada | verificado (mobile) |
| `aulas/microaula-ima.html?u=__invalida__` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; parâmetro inválido tratado | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-adm-1-1` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-adm-1-2` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-adm-1-3` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-adm-2-1` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-adm-2-2` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-adm-2-3` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-adm-3-1` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-adm-3-2` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-adm-3-3` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-alg-1-1` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/algoritmos-oo.html` (`7f5af39ef65c5e6022bb352cc5f759ce1844785b`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-alg-2-1` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/algoritmos-oo.html` (`7f5af39ef65c5e6022bb352cc5f759ce1844785b`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-bd-1-1` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/banco-dados.html` (`a7b77dd04dff9d75353bfc23f9defda3fccf9459`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-bd-2-1` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/banco-dados.html` (`a7b77dd04dff9d75353bfc23f9defda3fccf9459`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-bd-3-1` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/banco-dados.html` (`a7b77dd04dff9d75353bfc23f9defda3fccf9459`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-la-1-1` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-la-1-2` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-la-1-3` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-la-2-1` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-la-2-2` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-la-2-3` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-la-3-1` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-la-3-2` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-la-3-3` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-seg-1-2` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/seguranca.html` (`eed4044b3f61c2817f0a95a193846ce65252ed60`) | verificado (mobile) |
| `aulas/microaula-ima.html?u=ima-seg-2-1` | `3b7c7c3b399ec4d5a7725becac69bae631a00651` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/seguranca.html` (`eed4044b3f61c2817f0a95a193846ce65252ed60`) | verificado (mobile) |
| `aulas/portugues-casan-19-11.html` | `1619e23368c7f69403aba600e92b4e0a66a2492d` | 8 | Português/RLM: tabelas, fórmulas, gráficos e contraste | verificado (mobile) |
| `aulas/questoes-algoritmos-casan.html` | `bcec64ea0af594801d235486083de725a3c9c2f9` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-banco-dados-casan.html` | `a24cc925ed69e897c7d07b2f88c6619958aacd4e` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-casan-21-11.html` | `077cb8d2e5591cc92ec09d85c66c7bed6e5fe646` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-engenharia-casan.html` | `5dd7f2270a66d2f7edfe1dcd4d36dca2a439b772` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-extra-fundamentos-casan.html` | `1e7fc4dd6d8bf9a0e330d0ea726484f2b834e7fc` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-extra-lacunas-casan.html` | `4978e16963c0053ee5a24f41defaacb72d534129` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-extra-processos-casan.html` | `4d6ccd0e77a8d2d8ce32b8cad7a28c47adedf322` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-extra-revisao-casan.html` | `f97b1f8ed97f4e09001fc1e0a47c3554368df6d0` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-extra-web-legado-casan.html` | `41ebcfdee8ea6eb09f8fd948c54ccf0efad1688b` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-11-24.html` | `cd26f72b3e8f67bb8eaf9b9536b128ff860251e2` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-11-25.html` | `bbbb7ffc0052f299ea7114830a2293184b6739d6` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-11-26.html` | `8dcebc9387cdb871966225e7f1c7ba5bd9e4cd60` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-11-27.html` | `d11936571b6f07c22e5dcd87f53d114f776d21ab` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-11-28.html` | `eb160d3893225326ce714920645197f4426b068c` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-11-29.html` | `dd55d70aeb053398bac019cf4c68fc2b3835f166` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-07.html` | `f372446e007778278bf8fc1883562d8ead701abf` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-08.html` | `8bf48b2495035c792045e73c02f7a6ff298ee02e` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-09.html` | `d9246c387339259d265378b5b1460d23c8297039` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-10.html` | `3f37f818c429542d3b2ada837e57ecbefa7e8f41` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-11.html` | `c65d20826ad27615fb44327b347f608b1fd70ca2` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-12.html` | `c330dd2990328bd31826343d330e22e75cb72b51` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-14.html` | `b61dfc3c6811b760b429e024917ba0f91c454301` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-15.html` | `58e9479faf9eeea7ac2124ae514504cc15a2ffb2` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-16.html` | `d38c5e1c25b41c00940e2c110f0ae1243745a8d8` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-17.html` | `72e7d026d47ccdfc2529a51198b4dae335a361fc` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-18.html` | `281df6faf452cd36a082a682995a5e5ff58837d6` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-19.html` | `21549f91ad8635d8ad0bec4d220a486bda68a104` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-21.html` | `6a0866590e43b5d299620e4e31a8c0fdf7444317` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-22.html` | `f0373245c3ec34b16068685a2c0d6e77a84538a9` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-23.html` | `57f525a499ad5b90495c2e61e1a4e39ae4a331d9` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-24.html` | `953e7c4a50e7920da4c3a4cc35d946b0bf34184d` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-26.html` | `6b04917af8ea05128ed74310b21fc7731145ba65` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-28.html` | `75a533b8e4478fa8986a7fc2d9eb50cbcf35dea7` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-29.html` | `d604669425ad92ec9760e55127005983461109ef` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-30.html` | `d4af968d64cfb70c814d9e326cd28d5d2bb8cbac` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2026-12-31.html` | `e6c33f973cead4625b7bf61079fbcef723be8e70` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-02.html` | `054d0ffaff952b078e119c2187943ecd45ea0c29` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-04.html` | `59d7c8ee2dd53997800218749cee0a3097eae082` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-05.html` | `347e6579bf45699e892403bad651fa67f3bf944f` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-06.html` | `349d549bd57637ff23bf475efad0fb4619cfb225` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-07.html` | `4f7a6bfbffd15dac3f92872eb2b8006dfaf3cc41` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-08.html` | `4bd35ed0f14fcafff09a0cc4c2f5cb32783b02a2` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-09.html` | `da14616c35ce93e81eda345a1c333c61cb2600d7` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-11.html` | `75d205d1facbb9949ddf269d9996c6348c66b156` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-12.html` | `9d0e2aace0d872dc03bdd14118443b3396da5397` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-13.html` | `f2cabe8f0b418d7276d4426d54485db560b0fd7d` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-14.html` | `7d591e1ae3a07b4c7e525d69789eeadc223c2bb8` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-15.html` | `c0e04fbe7e93eaf15c2dcdfc0a2a222c90ac0cb0` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-16.html` | `b7fe5b797c7d315166fa7726688d85c423d0ad22` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-18.html` | `a143213a53702c8bdeb78c72bdda5b75fbe7ea56` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-19.html` | `f76d706954df57011362e481ff45a6e32711db5e` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-20.html` | `b384f28f60a6170f7daa7ce1cfaf38f823be2b03` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-21.html` | `0dfcaaf0467f9535deecca58a54e063a08150320` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-22.html` | `8107413dbdb60e5e6ef7cbd5bed536b044a9bc16` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-23.html` | `a2c0251020d8829508a57590404bfe95a5ba53ac` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-2027-01-25.html` | `5d1c9c63c4c55d59eaeb7731b42c0eb7a0827feb` | 10 | Questionários diários: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-ima-especificas.html` | `495d70f75e66e1a9163b599c8b3b6de9c169e85e` | 11 | Questionários específicos: alternativas, feedback | verificado (mobile) |
| `aulas/questoes-ima.html` | `98aa9290876f760b862af636c31f69985503aba8` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-legislacao-atualidades-casan.html` | `78e183bc6af1479058846d38d383d333b7870bac` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-micro-ima.html` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação; ausência de parâmetro tratada | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=__invalida__` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação; parâmetro inválido tratado | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-1` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-2` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-3` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-1` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-2` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-3` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-1` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-2` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-3` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-alg-1-1` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-alg-2-1` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-bd-1-1` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-bd-2-1` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-bd-3-1` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-la-1-1` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-la-1-2` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-la-1-3` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-la-2-1` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-la-2-2` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-la-2-3` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-la-3-1` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-la-3-2` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-la-3-3` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-seg-1-2` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-micro-ima.html?u=ima-seg-2-1` | `6092e7a5a48b644cb951ff861c5558b8a4730f38` | 12 | Microquizzes: estados vazios e navegação | verificado (mobile) |
| `aulas/questoes-portugues-casan.html` | `3a08a86493daa53582382e8480ba3d47b4654db4` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-rlm-casan.html` | `22f0dbf13dbfcdbf903afac09b387bdc0be10ee7` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/questoes-seguranca-casan.html` | `0bcccef78851491a5f341a8503e61a36177e9c96` | 9 | Questionários legados: alternativas, feedback, controles | verificado (mobile) |
| `aulas/revisao-casan-ima.html` | `bc2c33563a1feabf6008da484e0bd038626243aa` | 5 | Aula diária/revisão: índice, componentes, exemplos | verificado (mobile) |
| `aulas/rlm.html` | `4621837a04f0aff7ac58916d463e2154a09c5772` | 8 | Português/RLM: tabelas, fórmulas, gráficos e contraste | verificado (mobile) |
| `aulas/seguranca.html` | `eed4044b3f61c2817f0a95a193846ce65252ed60` | 3 | TI legada: diagramas, tabelas, código | verificado (mobile) |
| `conta.html` | `a6c72be88416067c3a9da90e1f8e74b3d543dc6b` | 13 | Conta: formulários e layout | verificado (mobile) |
| `index.html` | `05fafae19042b1f902e5cd1c9ad77e34b844579c` | 14 | Painel: navegação, cartões, agenda | verificado (mobile) |
| `planejamento.html` | `56cd4a1a9c4840e836be83f61e1d30233f327f55` | 15 | Planejamento: agenda, tabelas e cartões | verificado (mobile) |
| `progresso.html` | `ec7aa2337549b9e85ae1fc2a45355658b2a53dee` | 16 | Redirecionamento: destino e layout | verificado (mobile) |
| `revisao-casan-ima.html` | `c4b63d968cd3e21e5b48d1a0442eebf717b16595` | 17 | Revisão legada: navegação | verificado (mobile) |
| `revisoes.html` | `64501ba58a43800bb801e21ffbe565469004a5bb` | 18 | Revisões: cartões, alternativas, feedback | verificado (mobile) |

**Grupos de dependências diretas (todos sob `assets/`):**

- G1: site.css,site.js,sync-config.js,sync.js,adaptive.css,curriculum-study.js,adaptive.js,auditoria-aulas.js.
- G2: new-lesson.css,lesson-unified.css,new-lesson.js,lesson-unified.js,sync-config.js,sync.js,quiz.js,reader-focus.js,diagramas-mobile.css,diagramas-mobile.js.
- G3: new-lesson.css,new-lesson.js,sync-config.js,sync.js,lesson-unified.css,lesson-unified.js,reader-focus.js,diagramas-mobile.css,diagramas-mobile.js.
- G4: sync-config.js,sync.js,lesson-enhancements.css,lesson-end-reading.js,lesson-unified.css,lesson-unified.js,reader-focus.js,diagramas-mobile.css,diagramas-mobile.js.
- G5: new-lesson.css,lesson-unified.css,componentes-didaticos.css,curriculum-study.js,new-lesson.js,lesson-unified.js,sync-config.js,sync.js,reader-focus.js.
- G6: new-lesson.css,lesson-unified.css,new-lesson.js,lesson-unified.js,sync-config.js,sync.js,reader-focus.js.
- G7: new-lesson.css,lesson-unified.css,lesson-unified.js,ima-micro.js,sync-config.js,sync.js,diagramas-mobile.css,diagramas-mobile.js.
- G8: sync-config.js,sync.js,lesson-enhancements.css,lesson-end-reading.js,lesson-unified.css,lesson-unified.js,quiz.js,reader-focus.js,diagramas-mobile.css,diagramas-mobile.js.
- G9: new-lesson.css,lesson-unified.css,practice-auto.css,quiz.js,practice-auto.js,sync-config.js,sync.js.
- G10: new-lesson.css,lesson-unified.css,componentes-didaticos.css,quiz.js,lesson-unified.js,sync-config.js,sync.js.
- G11: new-lesson.css,lesson-unified.css,practice-auto.css,cobranca-dados.js,quiz.js,practice-auto.js,sync-config.js,sync.js.
- G12: new-lesson.css,lesson-unified.css,practice-auto.css,cobranca-dados.js,quiz.js,practice-auto.js,ima-micro-next.js,sync-config.js,sync.js.
- G13: site.css,site.js,sync-config.js,sync.js.
- G14: site.css,site.js,planner.js,sync-config.js,sync.js,adaptive.css,curriculum-study.js,adaptive.js,edital-pace.css,edital-pace.js.
- G15: site.css,planner.css,planner.js,cobertura-casan.js,cobertura-ima.js,ima-study-cycle.js,sync-config.js,sync.js,adaptive.css,curriculum-study.js,adaptive.js,edital-pace.css,edital-pace.js.
- G16: nenhuma (redirecionamento).
- G17: site.css.
- G18: site.css,planner.css,practice-auto.css,sync-config.js,sync.js,quiz.js,practice-auto.js.

| Dependência | SHA |
|---|---|
| `assets/adaptive.css` | `1bbe43f074c8eb2c58cff2721f48498041e2554b` |
| `assets/adaptive.js` | `168986d430c0f901e0ffd282d5b3c2e9d5d41db4` |
| `assets/auditoria-aulas.js` | `51c07a710b8cc9edd0995c56bf98e21798e835b8` |
| `assets/cobertura-casan.js` | `5b3c28d1f7b4168460b48580d55bfcef5bcdbec9` |
| `assets/cobertura-ima.js` | `a885fa29cb8c04295498f6da13b97ee338ebafb4` |
| `assets/cobranca-dados.js` | `9a44a648c77707bc5a9e99a5b24d3638b5aed70b` |
| `assets/componentes-didaticos.css` | `07ee79ac4e4b8d0b4d5e7c7523a093f65fd64443` |
| `assets/curriculum-study.js` | `ff31c16d62c574bbf99bca1185429a9feeb6583d` |
| `assets/diagramas-mobile.css` | `c79c59218f500c507964b7a3cfbc11dee0eed2f9` |
| `assets/diagramas-mobile.js` | `c9c8c52d09553e16ddd933296516b6b87bf7e707` |
| `assets/edital-pace.css` | `7ee762a94b5bd58f5becef17e4ee9e465ce9fe6e` |
| `assets/edital-pace.js` | `84d13a308c7e24257085a1296327a7c31a20fd71` |
| `assets/ima-micro-next.js` | `d59a81ef1a3c531644a5d6ed94253cd13fd40f9e` |
| `assets/ima-micro.js` | `e42f93fe9d3aee34b535b02489dfcaec7ea7d432` |
| `assets/ima-study-cycle.js` | `7961f41d191b61f18e0e38e283361448efd0c36b` |
| `assets/lesson-end-reading.js` | `515ee9aacde0faff7e18c92de3695f846771f9ef` |
| `assets/lesson-enhancements.css` | `9cf1cc316a5e00818edb5f09a9a61c9bcac50f6f` |
| `assets/lesson-unified.css` | `f8dca7dbf4382514e1435f798d8721db2e0178ef` |
| `assets/lesson-unified.js` | `686f2546a557a0fa04eba3eb5fd32264ae87ad86` |
| `assets/new-lesson.css` | `753d9fc97a7d488c47e814194ecc2a3f1300922c` |
| `assets/new-lesson.js` | `ddc386bbabac98a89b3ebe18690012ee05237d7e` |
| `assets/planner.css` | `6c923eb4276e3e2dd6fb1315ab86230e98b9950a` |
| `assets/planner.js` | `1bb65d36d64220294b5b296944af30ba90fc1ffe` |
| `assets/practice-auto.css` | `2aed520bac0604a1d0144c8ba0708306d1062dac` |
| `assets/practice-auto.js` | `3407363b93df34568e680c64df78c2d1a7956ee8` |
| `assets/quiz.js` | `dfdee3a52d7ee549a8829f615f727bdeecafb896` |
| `assets/reader-focus.js` | `14dadf68a1e9fb1c57ff64fa3682388f0c73f7a4` |
| `assets/site.css` | `340de94845d3a6ba94adc5dbe804832137ef65c1` |
| `assets/site.js` | `9dd95284981c05083f7507ac2632657d34966bb3` |
| `assets/sync-config.js` | `50d2802a7cbc7f0de652aef6745a5e93966f655f` |
| `assets/sync.js` | `6732d85b0ea9c149eca7649e8a445da1e2d3148f` |

Dependências dinâmicas: todos os dados e fontes de conteúdo pertencem à revisão indicada; em particular `dados/microaulas-ima.json` (`63a0ab17f11c595d2eea3f77c92d931e7b5d0410`) e `dados/questoes-ima-micro.json` (`6321e92b55941535c9581730a1432900540ec53a`). O manifesto completo de cada teste permanece nos ZIPs da execução 47894517390.

## Aceite final da matriz completa — 07/12/2026

Revisão testada: `a7a1440af94875f8c951a4197f86278d4f088619`. Este registro substitui o aceite anterior para os mesmos arquivos e mantém seu histórico. [Matriz consolidada 47914993258](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47914993258): seis shards e consolidação concluídos com sucesso, 128 HTMLs distintos, 180 URLs e estados, 1.080 análises geométricas, 6.053 verificações, zero overflow interno/externo, 2.274 PNGs. ZIP consolidado 16102823511 extraído e CRC conferido, SHA256 `4de2655c7385dce3aaa27840930e6641abbf521591466348d1c8072074aff951`. Manifesto JSON por URL, viewport, arquivo e dependências dentro do ZIP.

| Largura (px) | URLs | PNGs | Overflow |
|---:|---:|---:|---:|
| 320 | 180 | 580 | 0 |
| 360 | 180 | 180 | 0 |
| 390 | 180 | 580 | 0 |
| 430 | 180 | 180 | 0 |
| 768 | 180 | 180 | 0 |
| 1280 | 180 | 574 | 0 |

Correções adicionais: em `61dffc5`, rótulo Fora dos dois no Venn da RLM reposicionado, nó Vermelha alargado, linha da média com contorno contrastante; em `5bc5ef3`, barra de leitura opaca e cache de 121 HTMLs atualizado, eliminando 56 alertas repetidos do texto da barra; em `a7a1440`, captura de componentes RLM altos por faixas na viewport original (69 imagens em cada uma das larguras 320 e 390, com checagem de geometria e restauração de overlays). Falhas de captura anteriores resolvidas, sem remover conteúdo nem suprimir a validação geométrica ou axe. Revisão visual de pranchas e componentes, figuras RLM corrigidas e barra opaca conferidas. CASAN 1.1 já inspecionado integralmente nas duas larguras críticas. Não houve alteração de estados pessoais, IDs de leitura ou contadores de aulas.

Acessibilidade: 360 análises axe (320 e 1280), zero violações automatizadas. Permanecem 135 nós inconclusivos de contraste a 320 e 414 a 1280, concentrados em SVG, símbolos, sobreposições e textos curtos; não são violações confirmadas nem foram descartados. Revisão agrupada e checagens de pares de cores realizadas (ex.: barra 12,76:1, nó Vermelha 7,03:1, nó Azul 6,33:1). Não houve inspeção individual exaustiva de todos os 549 nós nem teste com leitor de tela ou dispositivo físico; não constitui certificação WCAG integral. A limitação de navegação local não impediu o teste em Chromium no CI e a análise de PNGs.

Regressões aprovadas: navegação 47914993030, geradores 47914993261, questionários 47914523729, IMA 32–34 47914523618, RLM 47914523556, código público 47914523510. [Deploy 47915063856](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47915063856) concluído com sucesso, artefato Pages 16101318018: 128 HTMLs e 31 dependências diretas CSS/JS comparadas com o manifesto de teste por blob SHA, zero divergências. Revisão publicada `fde37ee0b237c6c720c3521bc5b54b07867adf64` (mesma interface testada). Aceite da issue #2 restrito aos critérios de responsividade, captura, regressão e publicação, não à certificação integral de acessibilidade.

### Inventário final por URL e revisão

Data 07/12/2026; resoluções 320/360/390/430/768/1280; cada linha verificada por CI 47914993258; grupos e componentes suspeitos conforme histórico acima, com hashes atualizados. Alteração posterior no HTML ou em dependência relevante exige revalidação.

| URL | SHA do HTML | Grupo | Componentes examinados | Estado |
|---|---|---:|---|---|
| `aulas.html` | `f009ad28fbf96c924873292897432c41c9d6da48` | 1 | Catálogo: navegação, cartões, filtros | Verificado (6 larguras) |
| `aulas/administracao-publica-ima.html` | `d029e67d9227b77d6e816db345ce267a6c65dea6` | 2 | Aulas legais: diagramas e índice | Verificado (6 larguras) |
| `aulas/algoritmos-oo.html` | `fee7f6872ff00bf87db6a0514dd61a1aa8dd99c1` | 3 | TI legada: diagramas, tabelas, código | Verificado (6 larguras) |
| `aulas/banco-dados.html` | `2e7ac37413e748390b49a634d4a9b6bd0f094585` | 3 | TI legada: diagramas, tabelas, código | Verificado (6 larguras) |
| `aulas/engenharia-qualidade.html` | `6f1798d3c3e06ce4e8d2bfe8bbe69a9caf61e759` | 4 | Engenharia: UML vertical e tabelas | Verificado (6 larguras) |
| `aulas/ima-2026-11-24.html` | `5becfc82912470d3028d051530fa0d9bdc5d1b6c` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-11-25.html` | `4407b0b922969cef51bb70be15b1b9dd40f44d40` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-11-26.html` | `0139e8c892820107382b6cfc0cbcebc834e34c2d` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-11-27.html` | `8e2443bd5b4b5374b3ae6a05bc5b4714bc866baf` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-11-28.html` | `3a586e189aed96d281e99c160c0edb6e488dc378` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-11-29.html` | `c035debdfa24a6f1d6ad23f67c7d10ca32f0171e` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-07.html` | `054a194145dbaceb7315cad7bb8ec640d810138c` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-08.html` | `a69849a686742b40dad9a1278a85596c1407db77` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-09.html` | `b84c17f07db3b7f0c708e0fcf5b2a9256a64ad0d` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-10.html` | `55a6ece386494297ef5b221733c321402d294aaa` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-11.html` | `5082cb8c72df7a08cadc28b793b9b9d73b8fc23f` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-12.html` | `ce19c064c937c20f1016b1737326caf700b0cea7` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-14.html` | `d24be0f9669aa4f288137c3c5a27c1402474dd05` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-15.html` | `7390489ce63cb99fc0c75f97c7c9ea11fe0c78a7` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-16.html` | `c58e0e9d120b5732561bdd6fc5aa1762ec3393ce` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-17.html` | `0c2324c816028cd39c1343d1f49cc6129a469268` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-18.html` | `6755d49124cc25934c97279da40276a5be54d00f` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-19.html` | `20ebeda78d0122d7bcb4d48400e1facea36f8fdc` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-21.html` | `50ba46393c62cd60ac9f0a16065e29bcca4a2e7c` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-22.html` | `81d0dad254365cdaf38519474f936792b4350a0d` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-23.html` | `31d881720facb4d2a0dc651653217bb2e96cd326` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-24.html` | `ddebd508f9b5bba1bdc360a1c22b02ecda7d3b49` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-26.html` | `5ef7901c662dbbdefe90b8a0beeeb8917f8814c7` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-28.html` | `ea58a1906f76fb2074e39712aa9d3b2d8c7499a0` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-29.html` | `edf063d5329231516f37404315a278ea796da3f2` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-30.html` | `e5a44329b6de1029443367592b14c2f073ca9034` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2026-12-31.html` | `509152f2d9501c944b5ce5eb22ba2c99d53e3b58` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-02.html` | `de2feb702f6db6a021b6fa6d5048b1859a33169b` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-04.html` | `8a4b577d8533668e8d0e0e19ef98d98e18ace714` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-05.html` | `41e47dc74ccbafea2a6ca060cab3a24c4ba8c677` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-06.html` | `6c9fa8ec47753926c2f435bdd27c566edd4dd902` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-07.html` | `76763ae4cc5b7dd55e0b150acdbc01b9c49618c0` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-08.html` | `f8bd989342d864d114ee25470faea382232bac1a` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-09.html` | `4beeacaed2a1a615115cda3038603410805e3271` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-11.html` | `68208dbf18599171184f86e798676a0e1c0f9edc` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-12.html` | `27d91b0a64caad6328329f402bf61e802eba08b4` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-13.html` | `c7485504d7e8de32f75fa464fba9b988425e178c` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-14.html` | `7258d693fb08920b7dd7c100167e32ae500c7a6a` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-15.html` | `1cc9564affb8d7e35b3abed65a230489808459be` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-16.html` | `b6573c849e9d3b546eab967cd0f03375e791fc8a` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-18.html` | `d8211fded01a73d1851a9cedabf112ca9f99abf8` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-19.html` | `eb93f3de3f29db9cba0a4e2c902efd66f502062f` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-20.html` | `39e1d7873b637a24eb96193fb72e8c0e8334263c` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-21.html` | `348983064f409ebbc07428a01f97987cac30e9ec` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-22.html` | `7cde0e8e7a8c3ced9f16bed250faa1ac3e4741f6` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-23.html` | `70ca8e603f366551b8fbe3f33afbeb087cb82a00` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/ima-2027-01-25.html` | `c800a7badf2f7e459e4908623e49a1ce8de08ab7` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/legislacao-ambiental-ima.html` | `42433032df28771c3674493a6b1298c1f2529e76` | 2 | Aulas legais: diagramas e índice | Verificado (6 larguras) |
| `aulas/legislacao-casan-20-11.html` | `f28ffb189a76f6f3b85ada45b5a5c347a9c682b0` | 6 | CASAN 1.1: quatro cartões verticais e competências | Verificado (6 larguras) |
| `aulas/microaula-ima.html` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; ausência de parâmetro tratada | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=__invalida__` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; parâmetro inválido tratado | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-adm-1-1` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-adm-1-2` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-adm-1-3` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-adm-2-1` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-adm-2-2` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-adm-2-3` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-adm-3-1` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-adm-3-2` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-adm-3-3` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/administracao-publica-ima.html` (`09b74df667340a50c7f247d6374154083bc7c12c`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-alg-1-1` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/algoritmos-oo.html` (`7f5af39ef65c5e6022bb352cc5f759ce1844785b`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-alg-2-1` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/algoritmos-oo.html` (`7f5af39ef65c5e6022bb352cc5f759ce1844785b`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-bd-1-1` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/banco-dados.html` (`a7b77dd04dff9d75353bfc23f9defda3fccf9459`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-bd-2-1` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/banco-dados.html` (`a7b77dd04dff9d75353bfc23f9defda3fccf9459`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-bd-3-1` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/banco-dados.html` (`a7b77dd04dff9d75353bfc23f9defda3fccf9459`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-la-1-1` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-la-1-2` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-la-1-3` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-la-2-1` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-la-2-2` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-la-2-3` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-la-3-1` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-la-3-2` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-la-3-3` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/legislacao-ambiental-ima.html` (`664ddec3033368a1b64f50c6130abd181e1f40d1`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-seg-1-2` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/seguranca.html` (`eed4044b3f61c2817f0a95a193846ce65252ed60`) | Verificado (6 larguras) |
| `aulas/microaula-ima.html?u=ima-seg-2-1` | `6c7e4c7785500a6d1774f661e46eead0244fb498` | 7 | Microaulas: estados vazios, diagrama e navegação; fonte `aulas/seguranca.html` (`eed4044b3f61c2817f0a95a193846ce65252ed60`) | Verificado (6 larguras) |
| `aulas/portugues-casan-19-11.html` | `fa6186564715721e7590c3ea9ad76fb44e0f8c2d` | 8 | Português/RLM: tabelas, fórmulas, gráficos e contraste | Verificado (6 larguras) |
| `aulas/questoes-algoritmos-casan.html` | `2b62dec0b7106b72e77d20c152dd85803230c0dd` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-banco-dados-casan.html` | `3e57c038324165421d7ae3423316da355e92d626` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-casan-21-11.html` | `0aeebf868f219632375a35960bbd63dd05b4b873` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-engenharia-casan.html` | `bea6ba0eddc385cc9e870a6a120eeeb46d023491` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-extra-fundamentos-casan.html` | `3a7ee8def26f4f094ac8eacf278451a012743730` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-extra-lacunas-casan.html` | `ff30552b385e5691c29ded13a7afaa3035fdc81d` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-extra-processos-casan.html` | `5ad9da6f5357ff54949074f0c5b7af422f422aca` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-extra-revisao-casan.html` | `5bacab78bd8a85de8f57c40d1c3a5d8378d3bf13` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-extra-web-legado-casan.html` | `f67aca07fbfb7be1610ba864bf5beabd9c178326` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-11-24.html` | `3ecba438c9e5ebe9138d0e5a45e7c03dcb2e48b6` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-11-25.html` | `b8a5eb3dd998a37805cf6a1295732e7fe3be8ede` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-11-26.html` | `e33a031dafddf93c92bc972ff6139382a84e965a` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-11-27.html` | `18b4cc744c72bb10f65c98013ee42d64abb0ba76` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-11-28.html` | `7d52ed8525ec7de6299d1218af2403b6c15a4fdd` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-11-29.html` | `6a4a636b45a8e02b94d3b3c9704e67571f095cd9` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-07.html` | `a7d36c0dec18c174d2c292d8b7f52afc726ecb10` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-08.html` | `b74f4f04d227c566659a927315b715d0115bcffb` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-09.html` | `1a86ff1d8178b265fd650a7008747b894e5179f8` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-10.html` | `273da484ee0d8c89bffb5216677651ca7336f930` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-11.html` | `be7289500bc12010a7c586c892c79a62dcd3896e` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-12.html` | `bc61e5c289a027b95e4b9a4189ae70e276479021` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-14.html` | `51f03b429a7705467ea08cb1ca976c62f8f88f82` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-15.html` | `e9657c111fa87855319a06cc67f6b747c824209c` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-16.html` | `db6b1f9ffccb8e666ded43247986dfd795876904` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-17.html` | `5efce95a1b9748458be00a5ea32f87c0164ae771` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-18.html` | `262ecee2e0970b9f9b377541d7f5881e7a33ba82` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-19.html` | `62b854fdefa300953ce035b4bb7941bc687dcb64` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-21.html` | `e0a26adefc8405feac6dcaa4149c5d08ffca3626` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-22.html` | `d10761087ac17313d79169febe035314b9753fc3` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-23.html` | `60cc8a8bcfacb261e822c70fb7604d4f64910c45` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-24.html` | `962d5743e7b76bcba46594f5195886c2addf27fb` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-26.html` | `5ac24a39b05e606fcf57a2daf726efbe710545b6` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-28.html` | `6ca80e272f6716cf66ea0bddc0ae278302c3575e` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-29.html` | `0a61b765b537ae9fa9ac6aee4a1480056ab65876` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-30.html` | `348f709c9c02bda11125975ebf920df6a2365506` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2026-12-31.html` | `05e70530d436434b3c17f4f19f394083938d0d4b` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-02.html` | `20d09833914c8fb28ab8c5df4e0752a0442a5fa6` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-04.html` | `6c1f38967a49c0f3144dadf225212062f8b0de0e` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-05.html` | `cc51d5ceb4f48f7cf2019b55897b639377a1be10` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-06.html` | `2e2de4d5296d785e470d031134cb3706aed1bbf8` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-07.html` | `b978fb94f8d3d54f71d2b43478902534046e6c7f` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-08.html` | `37518ce7832ccee02b394370687f84e28cf25ef7` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-09.html` | `19c13b08bca9af4cb81dc0337f1f436eca4aa3d5` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-11.html` | `3c26ba212707fe6bc10d21189cdd98735a833f9f` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-12.html` | `61bc5d4283e515f9146d041c3ea8edc8f046bf2c` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-13.html` | `f73194c7c8f708e2d04072dc163cde248d59ba55` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-14.html` | `0d632a93085d4b50efcbc79ff6cf83a6a3c1b0fa` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-15.html` | `8b85bd3c21eec9c9630468e1d7a463328f402d42` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-16.html` | `f800d76ff6bb9f7a62591a450da1ce098cd021d1` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-18.html` | `4edaf7bef2c9d5ac1027e5cb391d3b9ed6611915` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-19.html` | `047247dd8ebccf3dffe753a392ac5f372673d8b3` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-20.html` | `b1ae4ccbbb2412981a2026041ffc7aedf246f4ac` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-21.html` | `3f435d39e84373d02c38982c98f6dc38cfc61ba6` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-22.html` | `2d3cc9827442af8886ebd0a9e335b3689e60751f` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-23.html` | `f54214c388e10da9b195638d7e1faaf2233d8f6f` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-2027-01-25.html` | `064b15e69ca2a98e2b4c554a48854429206cbaed` | 10 | Questionários diários: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-ima-especificas.html` | `e15630c69d0017c0bfac1177c67a59aa3674d82a` | 11 | Questionários específicos: alternativas, feedback | Verificado (6 larguras) |
| `aulas/questoes-ima.html` | `7542f1ea8d0e72a734bd02c8282ddea92509b56c` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-legislacao-atualidades-casan.html` | `f20ee16eeae30b46f5a0ad42fe4555e1547893ab` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação; ausência de parâmetro tratada | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=__invalida__` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação; parâmetro inválido tratado | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-3` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-3` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-3` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-alg-1-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-alg-2-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-bd-1-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-bd-2-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-bd-3-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-la-1-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-la-1-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-la-1-3` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-la-2-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-la-2-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-la-2-3` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-la-3-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-la-3-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-la-3-3` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-seg-1-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-micro-ima.html?u=ima-seg-2-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 12 | Microquizzes: estados vazios e navegação | Verificado (6 larguras) |
| `aulas/questoes-portugues-casan.html` | `e09d0d3559f700e469cd939cb99bf9fdeb67c16f` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-rlm-casan.html` | `d18366046f5d4269c60205cec3df15e6ab53f06c` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/questoes-seguranca-casan.html` | `c520a4ffa233b5aef6f4d8d39194d7a391b386ee` | 9 | Questionários legados: alternativas, feedback, controles | Verificado (6 larguras) |
| `aulas/revisao-casan-ima.html` | `36839bf09bde69cb60592680c0861ff59d850f11` | 5 | Aula diária/revisão: índice, componentes, exemplos | Verificado (6 larguras) |
| `aulas/rlm.html` | `0c5d49f95efb94c09c1f44f940404b6936c004e9` | 8 | Português/RLM: tabelas, fórmulas, gráficos e contraste | Verificado (6 larguras) |
| `aulas/seguranca.html` | `e3c53983c2936f545ef8df171c28273b98af5d8e` | 3 | TI legada: diagramas, tabelas, código | Verificado (6 larguras) |
| `conta.html` | `a6c72be88416067c3a9da90e1f8e74b3d543dc6b` | 13 | Conta: formulários e layout | Verificado (6 larguras) |
| `index.html` | `05fafae19042b1f902e5cd1c9ad77e34b844579c` | 14 | Painel: navegação, cartões, agenda | Verificado (6 larguras) |
| `planejamento.html` | `56cd4a1a9c4840e836be83f61e1d30233f327f55` | 15 | Planejamento: agenda, tabelas e cartões | Verificado (6 larguras) |
| `progresso.html` | `ec7aa2337549b9e85ae1fc2a45355658b2a53dee` | 16 | Redirecionamento: destino e layout | Verificado (6 larguras) |
| `revisao-casan-ima.html` | `c4b63d968cd3e21e5b48d1a0442eebf717b16595` | 17 | Revisão legada: navegação | Verificado (6 larguras) |
| `revisoes.html` | `64501ba58a43800bb801e21ffbe565469004a5bb` | 18 | Revisões: cartões, alternativas, feedback | Verificado (6 larguras) |

### Dependências diretas atualizadas

Grupos G1–G18 definidos no inventário anterior; o manifesto JSON preserva dependências por URL.

| Arquivo | SHA |
|---|---|
| `assets/adaptive.css` | `1bbe43f074c8eb2c58cff2721f48498041e2554b` |
| `assets/adaptive.js` | `5748e8b193b956c15fec39524aedd8a89de922c1` |
| `assets/auditoria-aulas.js` | `51c07a710b8cc9edd0995c56bf98e21798e835b8` |
| `assets/cobertura-casan.js` | `5b3c28d1f7b4168460b48580d55bfcef5bcdbec9` |
| `assets/cobertura-ima.js` | `a885fa29cb8c04295498f6da13b97ee338ebafb4` |
| `assets/cobranca-dados.js` | `9a44a648c77707bc5a9e99a5b24d3638b5aed70b` |
| `assets/componentes-didaticos.css` | `07ee79ac4e4b8d0b4d5e7c7523a093f65fd64443` |
| `assets/curriculum-study.js` | `ff31c16d62c574bbf99bca1185429a9feeb6583d` |
| `assets/diagramas-mobile.css` | `c79c59218f500c507964b7a3cfbc11dee0eed2f9` |
| `assets/diagramas-mobile.js` | `c9c8c52d09553e16ddd933296516b6b87bf7e707` |
| `assets/edital-pace.css` | `7ee762a94b5bd58f5becef17e4ee9e465ce9fe6e` |
| `assets/edital-pace.js` | `84d13a308c7e24257085a1296327a7c31a20fd71` |
| `assets/ima-micro-next.js` | `d59a81ef1a3c531644a5d6ed94253cd13fd40f9e` |
| `assets/ima-micro.js` | `e42f93fe9d3aee34b535b02489dfcaec7ea7d432` |
| `assets/ima-study-cycle.js` | `7961f41d191b61f18e0e38e283361448efd0c36b` |
| `assets/lesson-end-reading.js` | `515ee9aacde0faff7e18c92de3695f846771f9ef` |
| `assets/lesson-enhancements.css` | `9cf1cc316a5e00818edb5f09a9a61c9bcac50f6f` |
| `assets/lesson-unified.css` | `eab71719dabb3330362d78def8940483cc2b9f3c` |
| `assets/lesson-unified.js` | `686f2546a557a0fa04eba3eb5fd32264ae87ad86` |
| `assets/new-lesson.css` | `753d9fc97a7d488c47e814194ecc2a3f1300922c` |
| `assets/new-lesson.js` | `ddc386bbabac98a89b3ebe18690012ee05237d7e` |
| `assets/planner.css` | `6c923eb4276e3e2dd6fb1315ab86230e98b9950a` |
| `assets/planner.js` | `08e4d0d9a1bdd17fd8179e476f1151bd199e514a` |
| `assets/practice-auto.css` | `2aed520bac0604a1d0144c8ba0708306d1062dac` |
| `assets/practice-auto.js` | `3407363b93df34568e680c64df78c2d1a7956ee8` |
| `assets/quiz.js` | `994bffaf6f70bb0bdb0cc418ee7483c327532dff` |
| `assets/reader-focus.js` | `14dadf68a1e9fb1c57ff64fa3682388f0c73f7a4` |
| `assets/site.css` | `340de94845d3a6ba94adc5dbe804832137ef65c1` |
| `assets/site.js` | `9dd95284981c05083f7507ac2632657d34966bb3` |
| `assets/sync-config.js` | `50d2802a7cbc7f0de652aef6745a5e93966f655f` |
| `assets/sync.js` | `6732d85b0ea9c149eca7649e8a445da1e2d3148f` |


## 07/12/2026 — Aceite técnico complementar: contraste individual, SVGs e captura isolada

A issue #2 já estava fechada. Esta rodada adicional resolve os achados concretos dos 549 nós inconclusivos do axe no artefato 16102823511 (matriz 47914993258), sem confundir inconclusão automática com violação. Nenhum ID, conteúdo avaliativo, chave de leitura ou progresso pessoal foi alterado. As reservas curriculares preexistentes foram preservadas.

### Evidências e método

- Reprodução offline em Chromium do pacote estático Pages 16102224916, verificando SHA dos HTMLs, CSS e JS locais, com armazenamento vazio e fetch local. A navegação pública direta deste ambiente é bloqueada pelo administrador: não se alega que essa reprodução seja acesso HTTP ao site publicado. O CI executou a navegação real do seu próprio ambiente.
- 549 nós individualmente localizados, com cálculo de luminância relativa da cor computada do texto e do fundo amostrado por captura diferencial. O texto foi temporariamente ocultado APENAS na segunda imagem diagnóstica, restaurado depois; o site não recebeu essa ocultação. 545 nós satisfizeram o limiar indicado pelo axe (3:1 ou 4,5:1); três apresentaram contraste/posicionamento e um corte horizontal de rótulo. A tabela discrimina o universo inicial, não uma amostra.
- Corrigidos os rótulos Java/Python do Venn móvel (6,167:1 / 5,834:1 após ajuste), a legenda finalizar da máquina de estados (15,126:1), o ponto do índice ativo de Engenharia (8,677:1) e o gráfico percentual RLM (rótulos antes/depois acima das barras: 10,085:1). Alteração em fa83fbf3be7d1b38c419dcea4014e32c9f4ace73, cache atualizado.
- Revisão adicional dos 6 SVGs externos em 200/260/320/650 px: 156 instâncias de texto. Duas legendas do BPMN da revisão CASAN reposicionadas para não tocar as setas (13,735:1 no reteste). 156/156 aprovadas. 1.006 instâncias de texto SVG inline em 35 URLs nas seis larguras sem corte. Simuladores: 444 combinações (108 de percentual e 336 de juros, progressões e produção) aprovadas na reprodução local. A regressão permanente passou a conferir limites de texto SVG inline, SVGs externos e os 108 estados de percentual.
- A primeira matriz posterior (47920141816, artefato 16103784936) aprovou 6.161 verificações. Das 2.274 imagens, 2.201 são byte a byte iguais à base e 73 diferentes foram inspecionadas em folhas de revisão. Detectada obstrução de alguns recortes de Engenharia por barra sticky/fixa: não era corte horizontal da página, mas evidência de componente incompleta. A captura isolada agora remove temporariamente apenas overlays externos ao componente, restaura em finally, não altera interface publicada nem as capturas iniciais, geometria ou axe. Commit b7e8e7927784c43f97d1f5ef5e1b6e17c598740d é exclusivamente infraestrutura de teste.
- Matriz FINAL [47922751639](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47922751639): 6 larguras (320, 360, 390, 430, 768, 1280), 180 páginas/variantes, 1.080 análises, **6.203 verificações**, zero erro/overflow interno/externo. Seis jobs e consolidação concluíram com sucesso. Artefato consolidado 16107350538, SHA256 fe636484a41239f66fbed568725e05e43abacb89b408f5d060dbb794a7a25f56. 2.274 PNGs íntegros, dimensões verificadas, 1.192 recortes de componentes com overlaysIsolated=true. Reabertos os recortes corrigidos de Engenharia em 320 e 390 px, sem barra obstruindo o conteúdo.
- 360 análises axe finais sem violação confirmada; 547 nós continuam marcados como inconclusivos pelo algoritmo, sem ocultá-los nem desativar a regra. Comparação por URL/largura/seletor: 9 seletores anteriores removidos e 7 novos/alterados. Os 7 foram novamente medidos individualmente e aprovados (5,834; 15,126; 10,085; 10,085; 9,222; 11,120; 11,120:1). Os seletores remanescentes têm evidência de revisão anterior, incluindo o reteste do marcador ativo. Não equivale a certificação WCAG.
- Publicação confirmada pelo deploy 47921259849 (commit a22c7ae4fba5d5d86d5bd5c10ca98b949c933e9b). Artefato Pages 16103673579, SHA256 3557b27b2654ca974b44178016e033565693a8522f0821b874d431d6de2f351b. Os 128 HTMLs, 31 dependências diretas e 6 SVGs externos (165 arquivos) coincidem byte a byte com o pacote corrigido testado. O commit de captura não altera conteúdo de produção. Geradores, quizzes, regressão dirigida, código público e navegação da revisão de conteúdo aprovados. A repetição smoke-mobile da revisão somente de testes é acompanhada no run 47922751752.
- Limites: não se alega inspeção humana exaustiva em escala nativa de todas as 2.274 imagens, certificação integral WCAG, testes com leitores de tela ou dispositivos físicos. As medições de contraste e os resultados automatizados são evidências específicas, não prova de conformidade universal.

| Página/variante (em aulas/) | px | Nós | Aprovados antes do ajuste | Menor razão entre aprovados |
|---|---:|---:|---:|---:|
| `administracao-publica-ima.html` | 320 | 1 | 1 | 9.056:1 |
| `administracao-publica-ima.html` | 1280 | 15 | 15 | 10.053:1 |
| `algoritmos-oo.html` | 1280 | 28 | 28 | 10.053:1 |
| `banco-dados.html` | 320 | 1 | 1 | 9.056:1 |
| `banco-dados.html` | 1280 | 15 | 15 | 10.053:1 |
| `engenharia-qualidade.html` | 320 | 85 | 85 | 5.469:1 |
| `engenharia-qualidade.html` | 1280 | 135 | 133 | 5.469:1 |
| `legislacao-ambiental-ima.html` | 1280 | 14 | 14 | 10.053:1 |
| `microaula-ima.html?u=ima-adm-1-2` | 1280 | 8 | 8 | 10.053:1 |
| `microaula-ima.html?u=ima-adm-2-2` | 320 | 1 | 1 | 9.056:1 |
| `microaula-ima.html?u=ima-adm-2-2` | 1280 | 7 | 7 | 10.053:1 |
| `microaula-ima.html?u=ima-alg-2-1` | 1280 | 8 | 8 | 10.053:1 |
| `microaula-ima.html?u=ima-bd-1-1` | 320 | 1 | 1 | 9.056:1 |
| `microaula-ima.html?u=ima-bd-1-1` | 1280 | 6 | 6 | 10.053:1 |
| `microaula-ima.html?u=ima-la-1-2` | 1280 | 7 | 7 | 10.053:1 |
| `microaula-ima.html?u=ima-la-2-2` | 1280 | 7 | 7 | 10.053:1 |
| `portugues-casan-19-11.html` | 1280 | 17 | 17 | 6.743:1 |
| `rlm.html` | 320 | 46 | 45 | 4.649:1 |
| `rlm.html` | 1280 | 133 | 132 | 3.519:1 |
| `seguranca.html` | 1280 | 14 | 14 | 10.053:1 |

### Inventário final por URL, SHA e resultado (matriz 47922751639)

| URL | SHA HTML testado | Larguras aprovadas | Overflow interno / externo |
|---|---|---:|---:|
| `aulas.html` | `f009ad28fbf96c924873292897432c41c9d6da48` | 6/6 | 0 / 0 |
| `aulas/administracao-publica-ima.html` | `db44e79129348fbd3973c24155b0730269cfdcb2` | 6/6 | 0 / 0 |
| `aulas/algoritmos-oo.html` | `8c44833745603c6c70f63feb5f29e992f43bd415` | 6/6 | 0 / 0 |
| `aulas/banco-dados.html` | `edb3b09f946f46ed7a64b545286a095b46b64759` | 6/6 | 0 / 0 |
| `aulas/engenharia-qualidade.html` | `0950a827c51332be7d2faa28fd482263916486ce` | 6/6 | 0 / 0 |
| `aulas/ima-2026-11-24.html` | `5becfc82912470d3028d051530fa0d9bdc5d1b6c` | 6/6 | 0 / 0 |
| `aulas/ima-2026-11-25.html` | `4407b0b922969cef51bb70be15b1b9dd40f44d40` | 6/6 | 0 / 0 |
| `aulas/ima-2026-11-26.html` | `0139e8c892820107382b6cfc0cbcebc834e34c2d` | 6/6 | 0 / 0 |
| `aulas/ima-2026-11-27.html` | `8e2443bd5b4b5374b3ae6a05bc5b4714bc866baf` | 6/6 | 0 / 0 |
| `aulas/ima-2026-11-28.html` | `3a586e189aed96d281e99c160c0edb6e488dc378` | 6/6 | 0 / 0 |
| `aulas/ima-2026-11-29.html` | `c035debdfa24a6f1d6ad23f67c7d10ca32f0171e` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-07.html` | `054a194145dbaceb7315cad7bb8ec640d810138c` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-08.html` | `a69849a686742b40dad9a1278a85596c1407db77` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-09.html` | `b84c17f07db3b7f0c708e0fcf5b2a9256a64ad0d` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-10.html` | `55a6ece386494297ef5b221733c321402d294aaa` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-11.html` | `5082cb8c72df7a08cadc28b793b9b9d73b8fc23f` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-12.html` | `ce19c064c937c20f1016b1737326caf700b0cea7` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-14.html` | `d24be0f9669aa4f288137c3c5a27c1402474dd05` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-15.html` | `7390489ce63cb99fc0c75f97c7c9ea11fe0c78a7` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-16.html` | `c58e0e9d120b5732561bdd6fc5aa1762ec3393ce` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-17.html` | `0c2324c816028cd39c1343d1f49cc6129a469268` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-18.html` | `6755d49124cc25934c97279da40276a5be54d00f` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-19.html` | `20ebeda78d0122d7bcb4d48400e1facea36f8fdc` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-21.html` | `50ba46393c62cd60ac9f0a16065e29bcca4a2e7c` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-22.html` | `81d0dad254365cdaf38519474f936792b4350a0d` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-23.html` | `31d881720facb4d2a0dc651653217bb2e96cd326` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-24.html` | `ddebd508f9b5bba1bdc360a1c22b02ecda7d3b49` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-26.html` | `5ef7901c662dbbdefe90b8a0beeeb8917f8814c7` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-28.html` | `ea58a1906f76fb2074e39712aa9d3b2d8c7499a0` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-29.html` | `edf063d5329231516f37404315a278ea796da3f2` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-30.html` | `e5a44329b6de1029443367592b14c2f073ca9034` | 6/6 | 0 / 0 |
| `aulas/ima-2026-12-31.html` | `509152f2d9501c944b5ce5eb22ba2c99d53e3b58` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-02.html` | `de2feb702f6db6a021b6fa6d5048b1859a33169b` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-04.html` | `8a4b577d8533668e8d0e0e19ef98d98e18ace714` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-05.html` | `41e47dc74ccbafea2a6ca060cab3a24c4ba8c677` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-06.html` | `6c9fa8ec47753926c2f435bdd27c566edd4dd902` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-07.html` | `76763ae4cc5b7dd55e0b150acdbc01b9c49618c0` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-08.html` | `f8bd989342d864d114ee25470faea382232bac1a` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-09.html` | `4beeacaed2a1a615115cda3038603410805e3271` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-11.html` | `68208dbf18599171184f86e798676a0e1c0f9edc` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-12.html` | `27d91b0a64caad6328329f402bf61e802eba08b4` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-13.html` | `c7485504d7e8de32f75fa464fba9b988425e178c` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-14.html` | `7258d693fb08920b7dd7c100167e32ae500c7a6a` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-15.html` | `1cc9564affb8d7e35b3abed65a230489808459be` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-16.html` | `b6573c849e9d3b546eab967cd0f03375e791fc8a` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-18.html` | `d8211fded01a73d1851a9cedabf112ca9f99abf8` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-19.html` | `eb93f3de3f29db9cba0a4e2c902efd66f502062f` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-20.html` | `39e1d7873b637a24eb96193fb72e8c0e8334263c` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-21.html` | `348983064f409ebbc07428a01f97987cac30e9ec` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-22.html` | `7cde0e8e7a8c3ced9f16bed250faa1ac3e4741f6` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-23.html` | `70ca8e603f366551b8fbe3f33afbeb087cb82a00` | 6/6 | 0 / 0 |
| `aulas/ima-2027-01-25.html` | `c800a7badf2f7e459e4908623e49a1ce8de08ab7` | 6/6 | 0 / 0 |
| `aulas/legislacao-ambiental-ima.html` | `3cd57d1db0aec78d211ed194830280ced05e6b97` | 6/6 | 0 / 0 |
| `aulas/legislacao-casan-20-11.html` | `f28ffb189a76f6f3b85ada45b5a5c347a9c682b0` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=__invalida__` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-adm-1-1` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-adm-1-2` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-adm-1-3` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-adm-2-1` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-adm-2-2` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-adm-2-3` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-adm-3-1` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-adm-3-2` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-adm-3-3` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-alg-1-1` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-alg-2-1` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-bd-1-1` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-bd-2-1` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-bd-3-1` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-la-1-1` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-la-1-2` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-la-1-3` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-la-2-1` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-la-2-2` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-la-2-3` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-la-3-1` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-la-3-2` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-la-3-3` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-seg-1-2` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/microaula-ima.html?u=ima-seg-2-1` | `31cabbf5cb9617b7a27950f7e74181a0f7123ba5` | 6/6 | 0 / 0 |
| `aulas/portugues-casan-19-11.html` | `10e5eda6bf07e063ea8e26826b153b36d9b8d849` | 6/6 | 0 / 0 |
| `aulas/questoes-algoritmos-casan.html` | `2b62dec0b7106b72e77d20c152dd85803230c0dd` | 6/6 | 0 / 0 |
| `aulas/questoes-banco-dados-casan.html` | `3e57c038324165421d7ae3423316da355e92d626` | 6/6 | 0 / 0 |
| `aulas/questoes-casan-21-11.html` | `0aeebf868f219632375a35960bbd63dd05b4b873` | 6/6 | 0 / 0 |
| `aulas/questoes-engenharia-casan.html` | `bea6ba0eddc385cc9e870a6a120eeeb46d023491` | 6/6 | 0 / 0 |
| `aulas/questoes-extra-fundamentos-casan.html` | `3a7ee8def26f4f094ac8eacf278451a012743730` | 6/6 | 0 / 0 |
| `aulas/questoes-extra-lacunas-casan.html` | `ff30552b385e5691c29ded13a7afaa3035fdc81d` | 6/6 | 0 / 0 |
| `aulas/questoes-extra-processos-casan.html` | `5ad9da6f5357ff54949074f0c5b7af422f422aca` | 6/6 | 0 / 0 |
| `aulas/questoes-extra-revisao-casan.html` | `5bacab78bd8a85de8f57c40d1c3a5d8378d3bf13` | 6/6 | 0 / 0 |
| `aulas/questoes-extra-web-legado-casan.html` | `f67aca07fbfb7be1610ba864bf5beabd9c178326` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-11-24.html` | `3ecba438c9e5ebe9138d0e5a45e7c03dcb2e48b6` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-11-25.html` | `b8a5eb3dd998a37805cf6a1295732e7fe3be8ede` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-11-26.html` | `e33a031dafddf93c92bc972ff6139382a84e965a` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-11-27.html` | `18b4cc744c72bb10f65c98013ee42d64abb0ba76` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-11-28.html` | `7d52ed8525ec7de6299d1218af2403b6c15a4fdd` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-11-29.html` | `6a4a636b45a8e02b94d3b3c9704e67571f095cd9` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-07.html` | `a7d36c0dec18c174d2c292d8b7f52afc726ecb10` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-08.html` | `b74f4f04d227c566659a927315b715d0115bcffb` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-09.html` | `1a86ff1d8178b265fd650a7008747b894e5179f8` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-10.html` | `273da484ee0d8c89bffb5216677651ca7336f930` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-11.html` | `be7289500bc12010a7c586c892c79a62dcd3896e` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-12.html` | `bc61e5c289a027b95e4b9a4189ae70e276479021` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-14.html` | `51f03b429a7705467ea08cb1ca976c62f8f88f82` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-15.html` | `e9657c111fa87855319a06cc67f6b747c824209c` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-16.html` | `db6b1f9ffccb8e666ded43247986dfd795876904` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-17.html` | `5efce95a1b9748458be00a5ea32f87c0164ae771` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-18.html` | `262ecee2e0970b9f9b377541d7f5881e7a33ba82` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-19.html` | `62b854fdefa300953ce035b4bb7941bc687dcb64` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-21.html` | `e0a26adefc8405feac6dcaa4149c5d08ffca3626` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-22.html` | `d10761087ac17313d79169febe035314b9753fc3` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-23.html` | `60cc8a8bcfacb261e822c70fb7604d4f64910c45` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-24.html` | `962d5743e7b76bcba46594f5195886c2addf27fb` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-26.html` | `5ac24a39b05e606fcf57a2daf726efbe710545b6` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-28.html` | `6ca80e272f6716cf66ea0bddc0ae278302c3575e` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-29.html` | `0a61b765b537ae9fa9ac6aee4a1480056ab65876` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-30.html` | `348f709c9c02bda11125975ebf920df6a2365506` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2026-12-31.html` | `05e70530d436434b3c17f4f19f394083938d0d4b` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-02.html` | `20d09833914c8fb28ab8c5df4e0752a0442a5fa6` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-04.html` | `6c1f38967a49c0f3144dadf225212062f8b0de0e` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-05.html` | `cc51d5ceb4f48f7cf2019b55897b639377a1be10` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-06.html` | `2e2de4d5296d785e470d031134cb3706aed1bbf8` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-07.html` | `b978fb94f8d3d54f71d2b43478902534046e6c7f` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-08.html` | `37518ce7832ccee02b394370687f84e28cf25ef7` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-09.html` | `19c13b08bca9af4cb81dc0337f1f436eca4aa3d5` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-11.html` | `3c26ba212707fe6bc10d21189cdd98735a833f9f` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-12.html` | `61bc5d4283e515f9146d041c3ea8edc8f046bf2c` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-13.html` | `f73194c7c8f708e2d04072dc163cde248d59ba55` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-14.html` | `0d632a93085d4b50efcbc79ff6cf83a6a3c1b0fa` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-15.html` | `8b85bd3c21eec9c9630468e1d7a463328f402d42` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-16.html` | `f800d76ff6bb9f7a62591a450da1ce098cd021d1` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-18.html` | `4edaf7bef2c9d5ac1027e5cb391d3b9ed6611915` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-19.html` | `047247dd8ebccf3dffe753a392ac5f372673d8b3` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-20.html` | `b1ae4ccbbb2412981a2026041ffc7aedf246f4ac` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-21.html` | `3f435d39e84373d02c38982c98f6dc38cfc61ba6` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-22.html` | `2d3cc9827442af8886ebd0a9e335b3689e60751f` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-23.html` | `f54214c388e10da9b195638d7e1faaf2233d8f6f` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-2027-01-25.html` | `064b15e69ca2a98e2b4c554a48854429206cbaed` | 6/6 | 0 / 0 |
| `aulas/questoes-ima-especificas.html` | `e15630c69d0017c0bfac1177c67a59aa3674d82a` | 6/6 | 0 / 0 |
| `aulas/questoes-ima.html` | `7542f1ea8d0e72a734bd02c8282ddea92509b56c` | 6/6 | 0 / 0 |
| `aulas/questoes-legislacao-atualidades-casan.html` | `f20ee16eeae30b46f5a0ad42fe4555e1547893ab` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=__invalida__` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-adm-1-3` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-adm-2-3` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-adm-3-3` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-alg-1-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-alg-2-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-bd-1-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-bd-2-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-bd-3-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-la-1-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-la-1-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-la-1-3` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-la-2-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-la-2-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-la-2-3` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-la-3-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-la-3-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-la-3-3` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-seg-1-2` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-micro-ima.html?u=ima-seg-2-1` | `1c8e74b12e0d0c2f73cab70f6031570e489e7e47` | 6/6 | 0 / 0 |
| `aulas/questoes-portugues-casan.html` | `e09d0d3559f700e469cd939cb99bf9fdeb67c16f` | 6/6 | 0 / 0 |
| `aulas/questoes-rlm-casan.html` | `d18366046f5d4269c60205cec3df15e6ab53f06c` | 6/6 | 0 / 0 |
| `aulas/questoes-seguranca-casan.html` | `c520a4ffa233b5aef6f4d8d39194d7a391b386ee` | 6/6 | 0 / 0 |
| `aulas/revisao-casan-ima.html` | `36839bf09bde69cb60592680c0861ff59d850f11` | 6/6 | 0 / 0 |
| `aulas/rlm.html` | `0ca3f2769004a644f8de9d136e92722de9175ea1` | 6/6 | 0 / 0 |
| `aulas/seguranca.html` | `748123ad3eced853da6c29083a067c10093f249e` | 6/6 | 0 / 0 |
| `conta.html` | `a6c72be88416067c3a9da90e1f8e74b3d543dc6b` | 6/6 | 0 / 0 |
| `index.html` | `05fafae19042b1f902e5cd1c9ad77e34b844579c` | 6/6 | 0 / 0 |
| `planejamento.html` | `56cd4a1a9c4840e836be83f61e1d30233f327f55` | 6/6 | 0 / 0 |
| `progresso.html` | `ec7aa2337549b9e85ae1fc2a45355658b2a53dee` | 6/6 | 0 / 0 |
| `revisao-casan-ima.html` | `c4b63d968cd3e21e5b48d1a0442eebf717b16595` | 6/6 | 0 / 0 |
| `revisoes.html` | `64501ba58a43800bb801e21ffbe565469004a5bb` | 6/6 | 0 / 0 |

### Manifesto de assets de estilo, scripts e diagramas na revisão testada

As dependências específicas por página permanecem no JSON do artefato 16107350538; a tabela abaixo identifica os assets da árvore testada.

| Arquivo | SHA |
|---|---|
| `assets/adaptive.css` | `1bbe43f074c8eb2c58cff2721f48498041e2554b` |
| `assets/adaptive.js` | `5748e8b193b956c15fec39524aedd8a89de922c1` |
| `assets/auditoria-aulas.js` | `51c07a710b8cc9edd0995c56bf98e21798e835b8` |
| `assets/cobertura-casan.js` | `5b3c28d1f7b4168460b48580d55bfcef5bcdbec9` |
| `assets/cobertura-ima.js` | `a885fa29cb8c04295498f6da13b97ee338ebafb4` |
| `assets/cobranca-dados.js` | `9a44a648c77707bc5a9e99a5b24d3638b5aed70b` |
| `assets/cobranca-na-pratica.js` | `b0b7209c7a2396e9bec11b051e19c2720fc3b8d6` |
| `assets/componentes-didaticos.css` | `07ee79ac4e4b8d0b4d5e7c7523a093f65fd64443` |
| `assets/curriculum-study.js` | `ff31c16d62c574bbf99bca1185429a9feeb6583d` |
| `assets/diagramas-mobile.css` | `c79c59218f500c507964b7a3cfbc11dee0eed2f9` |
| `assets/diagramas-mobile.js` | `f97c364949eca2b1cca09178bf4955fefab525a3` |
| `assets/diagramas/bpmn-ima-gateway.svg` | `4395c1167b5f2451a0577c83c45dd18d85bb49f2` |
| `assets/diagramas/casan-revisao-bpmn.svg` | `2997e6262f5b8f3a043d1d01f0af5b4d646bb7e3` |
| `assets/diagramas/casan-revisao-sequencia.svg` | `1010401b217e2d2daaf6553c88c37f1fd8e782a1` |
| `assets/diagramas/ima-der-cliente-pedido.svg` | `6fc5cda907779de7bee03edcdc993c1a44f79e9c` |
| `assets/diagramas/ima-rlm-eixo-truncado.svg` | `360374229b8738b978a6066dd36e53d4dacee1de` |
| `assets/diagramas/ima-rlm-venn-dois-conjuntos.svg` | `2da2f23b0d1fd843f539a52a7b6ddf77eb7a977d` |
| `assets/edital-pace.css` | `7ee762a94b5bd58f5becef17e4ee9e465ce9fe6e` |
| `assets/edital-pace.js` | `84d13a308c7e24257085a1296327a7c31a20fd71` |
| `assets/ima-micro-next.js` | `d59a81ef1a3c531644a5d6ed94253cd13fd40f9e` |
| `assets/ima-micro.js` | `e42f93fe9d3aee34b535b02489dfcaec7ea7d432` |
| `assets/ima-study-cycle.js` | `7961f41d191b61f18e0e38e283361448efd0c36b` |
| `assets/lesson-end-reading.js` | `515ee9aacde0faff7e18c92de3695f846771f9ef` |
| `assets/lesson-enhancements.css` | `9cf1cc316a5e00818edb5f09a9a61c9bcac50f6f` |
| `assets/lesson-unified.css` | `eab71719dabb3330362d78def8940483cc2b9f3c` |
| `assets/lesson-unified.js` | `686f2546a557a0fa04eba3eb5fd32264ae87ad86` |
| `assets/new-lesson.css` | `753d9fc97a7d488c47e814194ecc2a3f1300922c` |
| `assets/new-lesson.js` | `ddc386bbabac98a89b3ebe18690012ee05237d7e` |
| `assets/planner.css` | `6c923eb4276e3e2dd6fb1315ab86230e98b9950a` |
| `assets/planner.js` | `08e4d0d9a1bdd17fd8179e476f1151bd199e514a` |
| `assets/practice-auto.css` | `2aed520bac0604a1d0144c8ba0708306d1062dac` |
| `assets/practice-auto.js` | `3407363b93df34568e680c64df78c2d1a7956ee8` |
| `assets/quiz.js` | `994bffaf6f70bb0bdb0cc418ee7483c327532dff` |
| `assets/reader-focus.js` | `14dadf68a1e9fb1c57ff64fa3682388f0c73f7a4` |
| `assets/reading.css` | `54f849d9e5f090d9f53694c858b7603567cd705b` |
| `assets/reading.js` | `79952bc541a77ef8de3a93e6280ec9f40742738b` |
| `assets/registration.css` | `33e5c8aef8b19b49f3d99c2dca65e921b647e0b4` |
| `assets/registration.js` | `e4cba0ff150587065cb83de224e2338ece113946` |
| `assets/site.css` | `340de94845d3a6ba94adc5dbe804832137ef65c1` |
| `assets/site.js` | `9dd95284981c05083f7507ac2632657d34966bb3` |
| `assets/sync-config.js` | `50d2802a7cbc7f0de652aef6745a5e93966f655f` |
| `assets/sync.js` | `6732d85b0ea9c149eca7649e8a445da1e2d3148f` |

**Encerramento:** smoke-mobile e smoke-adaptive da revisão final [47922751752](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47922751752) concluíram com sucesso. Nenhuma pendência técnica concreta desta rodada. Permanecem os limites de inspeção humana exaustiva, dispositivos físicos e leitores de tela explicitados acima.


## Retomada de 07/12/2026 — rastreabilidade transitiva (aceite em aberto)

Checkpoint de origem: [7503619423](https://github.com/andrewmoreira02/concurso-estudos/issues/2#issuecomment-7503619423), que preserva a evidência histórica de 7503010456/47964305889. Matriz intermediária [47968698235](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47968698235), revisão c5ff2c4a2ff5d0aa7d01a3ce190656f85d8b624f, confirmada como concluída com sucesso: 185 URLs × 6, 6323 asserções e zero overflow. Segundo o checkpoint, 2319 PNGs íntegros, 2065 idênticos à base ff41de523, 209 alterados, 45 novos; cinco títulos inspecionados com quebra indevida, 249 ainda não examinados individualmente. 370 análises axe, zero violações, 547 nós inconclusivos; o aceite histórico não se transfere automaticamente.

Nesta retomada: commit 4899a2aaddc72462cd26b85b092f3126bd9804d2 integrou coletor recursivo de referências locais, manifesto conservador de arquivos públicos rastreados, monitoramento de requisições do Playwright com estado/largura, validação dos SHAs e arestas na consolidação, regressão de dependências e correções de testes de anulações. Ajuste adicional da especificidade CSS para títulos e fixture de requisições reais Playwright. Não registra URLs completas, cabeçalhos ou payloads. O manifesto conservador pode invalidar evidências de páginas não afetadas; é intencional para não aceitar dependências condicionais desconhecidas. A relação de requisição parte do documento/estado, não afirma identificar o iniciador JavaScript exato. O teste da microaula preserva os IDs da fonte e conta apenas válidas; não altera bancos reservados.

CI do primeiro commit: [matriz 47972525409](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47972525409), [navegação 47972525406](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47972525406), [Pages 47972524725](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/47972524725), ainda sem conclusão comprovada na consulta inicial. Necessária nova execução sobre o commit subsequente, validação dos testes de dependências e de anulações, inspeção de todos os PNGs novos/alterados, reavaliação dos 547 nós e estados interativos, foco/teclado e deploy exato. Issue #2 permanece aberta. Nenhum contador pedagógico alterado.

## 08/12/2026 — reconciliação mobile do lote 22–26

Matriz [48130657356](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48130657356) aprovada nas seis larguras e consolidação; navegação [48130657325](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48130657325) aprovada nos dois jobs. Revisão ae083db, somente alterações documentais posteriores. Inspeção visual individual, perfil POCO F8 Pro e demais pendências MEL-MOBILE continuam abertos.


## Captura de depuradores: cabeçalho e código

- Para cada demonstração, validar o estado inicial, um estado intermediário e o resultado final.
- Capturar separadamente o viewport ancorado no título (`h4` do depurador) e o viewport focado no bloco de código. Uma captura de elemento ou uma rolagem intencional até o código pode retirar o título do enquadramento sem que exista sobreposição.
- Ao validar o cabeçalho, rolar o próprio título para o início do viewport, conferir seus limites e verificar que um elemento fixo não o encobre. Não inferir falha visual apenas por uma captura recortada do elemento.
- Manter a matriz de larguras 320, 360, 390, 430, 768 e 1280 CSS px; o perfil POCO aproximado de 385 CSS px, DPR 3 e altura 780 é uma simulação, não teste em aparelho físico.


## Reconciliação final do escopo mobile compartilhado — 10/12/2026

- PR #13 está integrado. O perfil de referência POCO F8 Pro aproximado (385×780 CSS/DPR 3) e o perfil desktop ficam centralizados; as seis larguras automatizadas são 320, 360, 390, 430, 768 e 1280 px.
- A auditoria atual [48632751291](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48632751291) terminou com sucesso: **171 URLs, 7.443 verificações, 1.026 análises e 2.461 capturas**, incluindo a enumeração dinâmica dos HTMLs da raiz e de `aulas/` e as rotas das microaulas. Não depende de lista manual fixa.
- A validação do código publicado [48634903882](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48634903882) terminou com sucesso após o workflow regenerar os HTMLs derivados antes da comparação. O erro anterior [48632751265](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48632751265) era uma corrida: o site já servia o HTML novo, mas o checkout do teste ainda continha o derivado antigo. A correção está em `.github/workflows/verificar-codigo-publicado.yml`.
- Navegação/leitura [48632751124](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48632751124), evidências dos 16 depuradores [48457948298](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48457948298) e publicação Pages [48635233778](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48635233778) concluíram com sucesso.
- O relatório axe ainda registra 547 nós `incomplete`, não violações confirmadas. O aceite anterior registra que esses alvos foram cobertos por medições manuais de contraste; essa inspeção não foi repetida.
- A comparação histórica 142/133 foi supersedida pela enumeração dinâmica atual: o teste cobre a raiz, `aulas/` e as rotas das microaulas, totalizando 171 URLs no run atual. Não há uma lista estática incompleta a manter.
- **Limites do aceite:** não houve teste em aparelho físico, leitor de tela ou certificação WCAG; não foi repetida inspeção manual exaustiva de todas as capturas. Não se afirma que esses testes foram feitos. Refinamentos visuais não impeditivos já registrados na matriz A02–A05 permanecem com alternativas textuais.
- A issue [#2](https://github.com/andrewmoreira02/concurso-estudos/issues/2) foi encerrada com esses limites explícitos. Não há defeito impeditivo de overflow confirmado nem alteração estrutural mobile pendente para as próximas aulas.

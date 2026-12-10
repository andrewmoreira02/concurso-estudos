# Matriz de cobertura — Aulas 02 a 05 (IMA)

**Escopo:** 24 subseções, 113 questões preservadas. Esta matriz cruza objetivos do edital já cadastrados, subseções, evidência teórica, demonstrações e questões. Registra o aceite técnico e pedagógico do lote editorial pelo agente, sem homologação humana obrigatória e sem alterar o estado de estudo do usuário.

## Critério de classificação

- **Integral:** o objetivo está explicitamente mapeado e a subseção apresenta teoria e demonstração coerentes; há questão válida alinhada.
- **Parcial:** existe teoria ou questão, mas falta profundidade, alinhamento direto ou a cobertura principal continua em outro material.
- **Complementar:** conteúdo útil, mas sem objetivo atômico identificado na matriz vigente ou além do recorte explícito do objetivo.
- As questões **autorais** são identificadas como tais. As **adaptadas FURB** só são tratadas como históricas quando caderno, cargo, ano, número e gabarito original foram verificados. A classificação dos objetivos no mapa curricular permanece independente deste aceite editorial.

## Aula 02 — Modelagem relacional, SQL e transações

| Subseção | Objetivo(s) / vínculo | Teoria efetivamente abordada | Exemplo ou demonstração | Questões do módulo | Cobertura |
|---|---|---|---|---|---|
| `d25-1-1` Modelo entidade-relacionamento | TI-LIT-115 | Entidades, atributos, relacionamentos, cardinalidade e tabela associativa. | DER e transformação de relação N:N em entidade associativa. | `ima-bd-1-1-q1`, `ima-bd-1-1-q2`, `ima-d25-aprofundamento-20261207-1` (autorais). | Integral para TI-LIT-115. |
| `d25-1-2` Chaves e integridade | Sem objetivo atômico próprio identificado na matriz TI literal atual; conteúdo complementar ao modelo relacional. | PK, FK, UNIQUE, NOT NULL, CHECK, NULL e integridade referencial. | Casos de inserção com FK inexistente e avaliação de CHECK com UNKNOWN. | `ima-bd-d25-12-v1`, `ima-d25-revisao-20261207-1` (autorais). | Complementar; não atribuir artificialmente a um objetivo diferente. |
| `d25-1-3` Normalização | TI-LIT-116, TI-LIT-117, TI-LIT-118 | 1FN, 2FN e 3FN; grupos repetitivos, dependência parcial e transitiva. | Decomposição de tabelas e identificação da dependência funcional violada. | `ima-bd-furb25-q51-v1` (adaptada), `ima-d25-aprofundamento-20261207-2`, `ima-d25-ti-1fn-v1` (autorais). | Integral para os três objetivos mapeados. |
| `d25-2-1` Consultas e agregações | TI-LIT-124 e TI-LIT-127; o aprofundamento também prossegue em `d33-1-2`. | Filtros, NULL, COUNT, GROUP BY e HAVING. | Comparação entre WHERE e HAVING e contagem com valores nulos. | `ima-bd-2-1-q1`, `ima-d25-revisao-20261207-2` (autorais). | Parcial nesta aula; a trilha principal de consultas/agregações prossegue em Aula 33. |
| `d25-2-2` Junções | TI-LIT-125 | INNER, LEFT, RIGHT e FULL OUTER JOIN; cardinalidade e posição de filtros. | Comparação de resultados de junções externas e filtro no ON versus WHERE. | `ima-bd-furb25-q68-v1` (adaptada), `ima-bd-audit2-d25-1-v1` (autoral). | Integral para TI-LIT-125. |
| `d25-2-3` Transações | TI-LIT-133 a TI-LIT-137 | ACID, COMMIT, ROLLBACK, isolamento, anomalias concorrentes e recuperação. | Sequências de transações, leitura suja, atualização perdida e recuperação por log. | `ima-bd-3-1-q1`, `ima-bd-3-1-q2`, `ima-bd-furb25-q67-audit2-v1` (adaptada), `ima-d25-aprofundamento-20261207-3`, `ima-d25-aprofundamento-20261207-4`, `ima-d25-ti-acid-consistency-v1`. | Integral no recorte de transações; gabarito original da adaptação confirmado. |

## Aula 03 — Segurança de aplicações, APIs e identidade

| Subseção | Objetivo(s) / vínculo | Teoria efetivamente abordada | Exemplo ou demonstração | Questões do módulo | Cobertura |
|---|---|---|---|---|---|
| `d26-1-1` SDL e modelagem de ameaças | TI-LIT-072 (segurança de aplicações, vínculo amplo) | Segurança desde o início do ciclo de vida, identificação de ativos, ameaças e vetores. | Aplicação de modelagem de ameaças antes da codificação. | `ima-seg-furb25-q52-v1` (adaptada), `ima-d26-revisao-20261207-2` (autoral). | Parcial: a questão histórica é diretamente pertinente ao SDL; o objetivo do edital é mais amplo. |
| `d26-1-2` SQL Injection e XSS | TI-LIT-072 | Separação entre dados e código SQL; codificação contextual de saída e defesa em profundidade. | Consulta parametrizada e escape de saída por contexto. | `ima-seg-1-2-q1`, `ima-seg-1-2-q2`, `ima-d26-aprofundamento-20261207-1` (autorais). | Integral no recorte de controles de entrada e saída. |
| `d26-1-3` CSRF e cookies | TI-LIT-072 (vínculo amplo) | CSRF, tokens anti-CSRF, cookies, SameSite e proteção de sessões. | Cenário de requisição forjada e verificação de origem/token. | `ima-seg-d26-13-v1`, `ima-d26-revisao-20261207-1` (autorais). | Parcial: assunto pertinente a segurança de aplicações, sem objetivo atômico autônomo no mapa atual. |
| `d26-2-1` Autorização por objeto e papéis | TI-LIT-068 e TI-LIT-069 | RBAC, ABAC, BOLA/IDOR e autorização por objeto no servidor. | Troca de identificador de recurso e verificação de permissão do titular. | `ima-seg-2-1-q1`, `ima-seg-2-1-q2`, `ima-seg-audit2-d26-1-v1`, `ima-d26-aprofundamento-20261207-2` (autorais). | Integral para RBAC/ABAC; BOLA amplia a aplicação prática. |
| `d26-2-2` OAuth 2.0 e OpenID Connect | TI-LIT-070 e TI-LIT-071 | Delegação de autorização, atores OAuth, OIDC, ID Token e PKCE. | Fluxo de autorização e distinção entre token de acesso e ID Token. | `ima-seg-furb25-q59-v1` (adaptada), `ima-seg-audit2-d26-2-v1`, `ima-d26-aprofundamento-20261207-3` (autorais). | Integral no recorte OAuth/OIDC; questão original confirmada. |
| `d26-2-3` JWT | TI-LIT-072 (vínculo amplo) | Estrutura, assinatura, validação, emissor, audiência, expiração e riscos de aceitação indevida. | Validação do token no servidor e rejeição de claims inválidas. | `ima-seg-d26-23-v1`, `ima-d26-aprofundamento-20261207-4` (autorais). | Complementar ao objetivo amplo de segurança de aplicações; não há objetivo JWT autônomo identificado. |

## Aula 04 — Administração Pública: princípios, organização, poderes e atos

| Subseção | Objetivo(s) / vínculo | Teoria efetivamente abordada | Exemplo ou demonstração | Questões do módulo | Cobertura |
|---|---|---|---|---|---|
| `d27-1-1` Princípios administrativos | G-091 a G-094 | Administração em sentidos subjetivo/objetivo, princípios, prerrogativas, sujeições e indisponibilidade do interesse público. | Casos de publicidade, impessoalidade, proporcionalidade e finalidade. | `ima-adm-1-1-q1`, `ima-adm-1-1-q2`, `ima-d27-aprofundamento-20261207-1`, `ima-gerais-d4-19-v1`, `ima-gerais-d4-20-v1`, `ima-gerais-d4-21-v1`, `ima-gerais-d4-29-v1`, `ima-gerais-d4-30-v1`. | Integral para G-091 a G-094, ressalvada a questão adaptada de LGPD, que é complementar e não prova direta de todos esses princípios. |
| `d27-1-2` Organização administrativa | G-095 a G-097 | Órgãos, entidades, desconcentração, descentralização, administração direta e indireta. | Comparação entre distribuição interna de competências e transferência de execução. | `ima-adm-1-2-q1`, `ima-adm-1-2-q2`, `ima-gerais-d4-22-v1`, `ima-gerais-d4-23-v1`, `ima-gerais-d4-24-v1`, `ima-gerais-d4-31-v1`. | Integral para G-095 a G-097. |
| `d27-1-3` Poderes administrativos | Sem objetivo atômico correspondente localizado na matriz vigente; verificar vínculo literal no edital antes de classificá-lo como objetivo autônomo. | Poder hierárquico, disciplinar, regulamentar e de polícia; limites e abuso. | Situações de delegação, sanção, regulamentação e polícia administrativa. | `ima-adm-1-3-q1`, `ima-adm-1-3-q2`, `ima-d27-revisao-20261207-2` (autorais). | Complementar no mapa atual; não foi atribuído código de objetivo por inferência. |
| `d27-2-1` Atos administrativos | G-098 a G-100 | Elementos, atributos, espécies e distinção entre perfeição, validade e eficácia. | Análise de ato com vício e classificação de seus elementos. | `ima-adm-d27-21-v1`, `ima-adm-audit2-d27-2-v1`, `ima-d27-aprofundamento-20261207-2`, `ima-gerais-d4-25-v1`, `ima-gerais-d4-26-v1`, `ima-gerais-d4-27-v1`, `ima-gerais-d4-32-v1`, `ima-gerais-d4-33-v1`, `ima-gerais-d4-34-v1`. | Integral para G-098 a G-100. |
| `d27-2-2` Anulação, revogação e saneamento | G-101 e G-102 | Convalidação, limites, anulação, revogação, cassação, caducidade e decadência. | Comparação de efeitos, competência e motivo de extinção do ato. | `ima-adm-d27-22-v1`, `ima-d27-revisao-20261207-1`, `ima-d27-aprofundamento-20261207-3`, `ima-d27-aprofundamento-20261207-4`, `ima-gerais-d4-28-v1`. | Integral para G-101 e G-102. |
| `d27-2-3` Processo administrativo | G-103 a G-107 têm cobertura principal cadastrada em `aulas/ima-2027-01-18.html#d41-1-1` e `#d41-1-2`; esta subseção é introdutória. | Noções de processo, instrução, motivação, contraditório, participação e decisão. | Fluxo básico de instauração, instrução, decisão e controle. | `ima-adm-d27-23-v1`, `ima-adm-audit2-d27-1-v1`, `ima-d27-aprofundamento-20261207-5` (autorais). | Parcial nesta aula; não transferir para ela a cobertura integral do material posterior. |

## Aula 05 — Legislação ambiental

| Subseção | Objetivo(s) / vínculo | Teoria efetivamente abordada | Exemplo ou demonstração | Questões do módulo | Cobertura |
|---|---|---|---|---|---|
| `d28-1-1` Constituição Federal, art. 225 | G-130 a G-134 | Direito ao ambiente equilibrado, dever coletivo, EIA, áreas protegidas, patrimônio nacional, sanções e recuperação. | Diagrama de deveres constitucionais e situações de aplicação. | `ima-la-1-1-q1`, `ima-d28-revisao-20261207-2`, `ima-gerais-d5-20-v1` a `ima-gerais-d5-24-v1`, `ima-gerais-d5-35-v1` a `ima-gerais-d5-37-v1`. | Integral para G-130 a G-134. |
| `d28-1-2` Competências constitucionais | G-135 | Competência comum material e competência legislativa concorrente; distinção entre executar, fiscalizar e legislar. | Classificação de situações dos arts. 23 e 24 da CF. | `ima-la-1-2-q1`, `ima-la-1-2-q2`, `ima-la-audit2-d28-1-v1`. | Integral para G-135. |
| `d28-1-3` LC 140/2011 | G-136 a G-140 | Cooperação, delegação, atuação supletiva/subsidiária, competência licenciadora, APA, fiscalização e prazos. | Casos de competência municipal, estadual e federal; comparação de atuação supletiva e subsidiária. | `ima-la-1-3-q1`, `ima-la-1-3-q2`, `ima-la-d28-13-v1`, `ima-la-audit2-d28-2-v1`, `ima-d28-aprofundamento-20261207-1`, `ima-d28-aprofundamento-20261207-2`, `ima-gerais-d5-25-v1` a `ima-gerais-d5-30-v1`, `ima-gerais-d5-38-v1` a `ima-gerais-d5-40-v1`. | Integral para G-136 a G-140. |
| `d28-2-1` PNMA: princípios, objetivos e responsabilidade | G-141 e G-144 | Princípios, objetivos, poluidor direto/indireto, responsabilidade e instrumentos correlatos. | Casos de poluidor, reparação e servidão ambiental. | `ima-la-2-1-q1`, `ima-la-d28-21-v1`, `ima-d28-revisao-20261207-1`, `ima-d28-aprofundamento-20261207-3`, `ima-gerais-d5-31-v1`, `ima-gerais-d5-43-v1` a `ima-gerais-d5-45-v1`. | Integral para o recorte de G-141 e G-144 já mapeado. |
| `d28-2-2` SISNAMA | G-142 | Estrutura e funções dos órgãos, inclusive Conselho de Governo, CONAMA, IBAMA, ICMBio e órgãos seccionais/locais. | Tabela de órgãos e funções. | `ima-la-d28-22-v1`, `ima-d28-aprofundamento-20261207-4`, `ima-gerais-d5-32-v1`. | Integral para G-142. |
| `d28-2-3` Instrumentos da PNMA e licenciamento | G-143; complemento normativo da Lei 15.190/2025 e alterações das Leis 15.269/2025 e 15.300/2025. | Art. 9º da PNMA; relação PNMA–LC 140–LGLA; tipos e procedimentos de licença; LAC e exclusões; LAE com EIA/Rima, audiência pública, consulta prévia quando cabível e prazo máximo de 12 meses; LOC, responsabilidades, aproveitamento de dados e processo eletrônico. | Tabela dos sete tipos de licença, fluxo das seis etapas da LAE, comparação entre procedimentos trifásico/bifásico/fase única/LAC/LOC/LAE e exemplo de aproveitamento de diagnóstico/dados validados. | `ima-la-d28-23-v1`, `ima-d28-aprofundamento-20261207-5` (adaptada FURB), `ima-gerais-d5-33-v1`, `ima-gerais-d5-34-v1`, `ima-gerais-d5-41-v1`, `ima-gerais-d5-42-v1`. | Integral para instrumentos do art. 9º; parcial para a nova LGLA: a teoria foi ampliada, mas o conjunto preservado de questões não contém item específico sobre as alterações de 2025. |

## Verificação das sete adaptações FURB

| Aula | Caderno/cargo | Questão original | Gabarito original definitivo | ID preservado |
|---|---|---:|---:|---|
| 02 | Prefeitura de Florianópolis/2025 — Auditor Fiscal de Tributos Municipais, TI, Bloco 2 | 51 | B | `ima-bd-furb25-q51-v1` |
| 02 | Mesmo caderno/cargo | 67 | D | `ima-bd-furb25-q67-audit2-v1` |
| 02 | Mesmo caderno/cargo | 68 | D | `ima-bd-furb25-q68-v1` |
| 03 | Mesmo caderno/cargo | 52 | E | `ima-seg-furb25-q52-v1` |
| 03 | Mesmo caderno/cargo | 59 | E | `ima-seg-furb25-q59-v1` |
| 04 | Câmara Municipal de Brusque/2024 — Analista de TI | **60** | A | `ima-d27-aprofundamento-20261207-1` |
| 05 | Câmara Municipal de Brusque/2024 — Procurador | 38 | E | `ima-d28-aprofundamento-20261207-5` |

**Conferência da Aula 04:** a adaptação existente trata do acesso do titular aos próprios dados pessoais em processo administrativo e corresponde à questão 60 do caderno de Analista de TI de Brusque. O gabarito oficial definitivo indica A para a questão 60. A numeração 59 registrada anteriormente foi corrigida; a questão 59 é outro enunciado. O ID e a alternativa adaptada permanecem inalterados.

### Fontes oficiais FURB

- Florianópolis/2025: [página oficial](https://concursos.furb.br/informacoes/411), [caderno oficial — Bloco 2, TI](https://anexos.cdn.selecao.net.br/uploads/342/concursos/411/anexos/51530c99-dc66-43e6-941a-0511ed1c4ac1.pdf), [gabarito oficial — Bloco 2](https://anexos.cdn.selecao.net.br/uploads/342/concursos/411/anexos/81fb4b0d-d304-4a9a-b168-f8ada8d361c5.pdf).
- Brusque/2024: [página oficial](https://concursos.furb.br/informacoes/373), [caderno oficial — arquivo ZIP de provas](https://anexos.cdn.selecao.net.br/uploads/342/concursos/373/anexos/ajAFfLa5ZIQQdgk4SVudv5ZCSKwzq5mCCQi79E35.zip), [gabarito oficial](https://anexos.cdn.selecao.net.br/uploads/342/concursos/373/anexos/f3871563-0a6f-4ae1-a3a9-73d697aea768.pdf).

### Fontes legais oficiais

- [Lei 6.938/1981 — PNMA](https://www.planalto.gov.br/ccivil_03/leis/l6938compilada.htm)
- [LC 140/2011](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp140.htm)
- [Lei 15.190/2025 — Lei Geral de Licenciamento Ambiental](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15190.htm)
- [Lei 15.269/2025 — alteração do art. 24 da LGLA](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15269.htm)
- [Lei 15.300/2025 — alterações da LAC e tramitação eletrônica](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15300.htm)
- [Lei 15.512/2026 — alteração do art. 2º da PNMA](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15512.htm)

## Limites e estado da matriz

1. Os totais permanecem 24 subseções e 113 questões (18 + 16 + 34 + 45).
2. Os sete IDs de adaptações e as respostas adaptadas permanecem inalterados; foram acrescentados metadados de gabarito original e links oficiais.
3. A cobertura teórica e a presença de questão foram avaliadas separadamente. Em particular, a ampliação legal da Aula 05 não cria, por si só, uma questão específica sobre a LGLA.
4. O mapa de rastreabilidade conserva os recortes integrais, parciais e complementares. O lote editorial está aceito pelo agente, sem incremento de contadores nem homologação humana.
5. A saída dos geradores oficiais em CI foi conferida por hash Git de blob para a Aula 05 e os quatro questionários. As sete adaptações usam também os campos efetivamente renderizados pelo gerador (`official_url`, `official_document_url` quando aplicável e `answer_key_official`). Os distratores C e D da questão `ima-gerais-d5-27-v1` foram alinhados ao enunciado, sem alterar ID, alternativas ou resposta. Cinco HTMLs derivados foram regenerados e incluídos no PR; as demais aulas do lote permanecem idênticas. O gate estrito `git diff --exit-code -- aulas/` foi restaurado, mantendo o artefato de revisão. Validação pós-merge e publicação reconciliadas conforme o fechamento abaixo.

## Fechamento editorial — 10/12/2026

**MEL-A02-A05-ORGANIZACAO concluído.** Revisão das 24 subseções e 113 questões, preservando IDs e gabaritos. LGLA é complemento do recorte ANA, sem necessidade de criar questão por quota. A02: explicação de LEFT JOIN e HAVING corrigida (`b8c8cad`); três links do acervo receberam rótulos precisos (`27427c7`), sem mudar destinos. Nenhuma alteração na A01 ou A06, no progresso pessoal ou nos contadores.

- Revisão independente das 24 subseções e 113 questões (18, 16, 34, 45); fontes e sete adaptações conferidas; recortes parciais mantidos; LGLA complementar sem questão artificial.
- A02: exemplo LEFT JOIN/HAVING corrigido, verificado com dados sintéticos; três rótulos de práticas complementares corrigidos; IDs e gabaritos preservados.
- Geradores oficiais: 100 arquivos; HTML servido confirmado. Oito páginas em seis larguras, sem overflow horizontal detectado; axe nos extremos sem violações ou inconclusivos nessas páginas.
- POCO de referência: 50 componentes capturados, 42 blocos/113 questões exercitados, estados de envio/feedback e leitura; teste inicial de variantes falhou por premissa incorreta do script, substituído por teste específico dos 17 destinos no banco próprio, aprovado. Inspeção dirigida das quatro aulas, estados representativos de quiz e feedback dos 17 links.
- Navegação integral aprovada em b8c8cad (48612859465); após essa versão só três rótulos de links mudaram, verificados diretamente em 48614880497. Reexecução global 48614769997 ainda em curso na consulta, não declarada aprovada.
- Evidências CI: [48612859520](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48612859520), [48612859435](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48612859435), [48612859291](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48612859291), [48612859448](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48612859448), [48612859465](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48612859465), [48614769737](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48614769737), [48614769670](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48614769670), [48614769722](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48614769722), [48614769799](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48614769799), [48614880497](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48614880497).
- Publicação: [48614767470](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48614767470) e [48614959320](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48614959320), ambos aprovados.
- Artefatos: 16431337793 (matriz mobile), 16435754373 (capturas POCO, estados e blocos), 16437344885 (17 variantes de prática complementar).
- Limites: Inspeção visual dirigida, não exaustiva: alguns SVGs apresentam texto pequeno/justaposto e tabelas quebram palavras em viewport estreito; explicações textuais equivalentes permanecem disponíveis. Refinamento visual transversal não impeditivo, sem abrir ciclo adicional. POCO F8 Pro simulado em 385×780 CSS/DPR3, não aparelho físico nem certificação WCAG.

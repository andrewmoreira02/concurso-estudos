# Triagem de retirada CASAN — 08/12/2026

Issue #8. Triagem curricular preliminar, não aceite de questões: 45 entradas (13 + 25 + 7), identificadas por número de origem/tema ou ID. Candidatos precisam de confronto individual com objetivos literais, duplicidade nas 137 questões já integradas, resolução, distratores e fontes. Não importar resultados históricos. Não remover os bancos enquanto os cinco materiais reservados ainda apontam para os questionários antigos.

| Banco | Número/ID | Tema | Grupo candidato | Destino proposto |
|---|---|---|---|---|
| questoes-casan-aocp.json | 32 | Storytelling / requisitos | TI17 | Candidato |
|  | 33 | Builder | TI18 | Candidato |
|  | 31 | Entidade fraca | TI14 | Candidato |
|  | 40 | 3FN | TI14 | Candidato |
|  | 20 | Phishing | TI12 | Candidato |
|  | 48 | DSA / assinatura | TI09 | Adaptar foco |
|  | 34 | Complexidade assintótica | TI24 | Complementar |
|  | 42 | Pilha | TI24 | Candidato |
|  | 2 | Português | PT06 | Candidato |
|  | 4 | Conectivo temporal/adversativo | PT03 | Reformular ambiguidade |
|  | 3 | Pronome | PT06 | Candidato |
|  | 6 | Média ponderada | RLM07 | Candidato |
|  | 8 | Combinações | RLM04 | Candidato |
| questoes-casan-extra.json | 35 | Cassandra | TI16 | Complementar |
|  | 36 | Scrum | TI31 | Candidato |
|  | 37 | DNS | TI05 | Candidato |
|  | 38 | TCP/IP | TI05 | Candidato |
|  | 39 | DBSCAN | — | Arquivar |
|  | 41 | Low-code | — | Arquivar |
|  | 43 | OLAP / slice | TI29 | Complementar |
|  | 44 | ITIL | TI13 | Candidato |
|  | 45 | BPMN | TI18 | Candidato |
|  | 46 | Git | TI21 | Candidato |
|  | 47 | HTML | TI22 | Candidato |
|  | 49 | Sniffer | TI07 | Candidato |
|  | 50 | LGPD | TI26/ADM11 | Candidato |
|  | autoral | Delphi (item 1) | — | Arquivar |
|  | autoral | Delphi (item 2) | — | Arquivar |
|  | autoral | Análise de pontos de função | — | Arquivar |
|  | autoral | Page fault | TI01 | Candidato |
|  | autoral | SOAP/WSDL | TI20 | Complementar |
|  | autoral | GraphQL | TI20 | Candidato |
|  | autoral | PL/SQL Oracle trigger | TI15 | Adaptar para SGBD do edital |
|  | autoral | ORM N+1 | TI23/TI24/TI25 | Explicitar N consultas adicionais |
|  | autoral | Deployment Kubernetes | TI04 | Candidato |
|  | autoral | Arranjo | RLM04 | Candidato |
|  | autoral | Concessão | PT03 | Candidato |
|  | autoral | Clima | — | Arquivar como item isolado |
| questoes.json | leg-integridade-01 | Integridade | ADM08 | Adaptar ao setor público |
|  | leg-normas-02 | Norma corporativa genérica | — | Arquivar |
|  | leg-direito-03 | Privacidade hipotética | ADM11/TI10 | Adaptar à lei |
|  | atu-sustentabilidade-01 | Clima e política hídrica | — | Arquivar como item isolado |
|  | atu-desenvolvimento-02 | Desenvolvimento sustentável | AMB04 | Adaptar ao conteúdo legal |
|  | atu-governanca-03 | Monitoramento de água/saneamento | — | Arquivar |
|  | ti-bigo-08-v2 | Complexidade assintótica | TI24 | Complementar |

**Atenção:** grupos são candidatos e não evidência de cobertura ou questão aprovada. Questões sem fonte original comprovada não podem ser apresentadas como reais. A conferência tipo 01 da revisão dirigida de 19 conceitos é uma frente distinta; não duplica nem integra estas 45 questões.


## Reconciliação — 08/12/2026: sete itens do banco compartilhado

Revisão individual do banco `dados/questoes.json` e questionários IMA indicados. Decisão de oferta ativa, não aceite integral dos objetivos ou remoção física do histórico. Os seis itens exclusivos abaixo continuam fora da prática IMA; preservar IDs e histórico até migração/retirada coordenada.

| ID | Gabarito conferido e decisão | Fundamentação e substituto IMA |
|---|---|---|
| leg-integridade-01 | B — substituir na oferta ativa, sem duplicar | A omissão, C favorecimento e D transferência informal não tratam o conflito. ADM-08: `ima-audit-d24-2-v1` (C) e `ima-gerais-d24-10-v1` (E) avaliam comunicação, impedimento e documentação em contexto público. |
| leg-normas-02 | B — manter somente como legado | A, C e D não atendem simultaneamente autorização formal e registro previstos no enunciado. Regra corporativa hipotética sem objetivo literal próprio. |
| leg-direito-03 | B — substituir na oferta ativa | A, C e D extrapolam a autorização. A formulação hipotética não testa a LGPD. ADM-11: `ima-d26-q3` (A), `ima-audit-d26-4-v1` (C), `ima-gerais-d26-13-v1` (C); `ima-gerais-d24-14-v1` (D) testa exposição em chatbot externo e minimização. LGPD arts. 6, 23 e 46. |
| atu-sustentabilidade-01 | B — manter somente como legado | A reduz monitoramento; C elimina planejamento; D abandona prevenção. Não confundir saneamento genérico com cobrança normativa ambiental do IMA. |
| atu-desenvolvimento-02 | B — substituir item genérico por prática normativa | A ignora custos; C abole atividade econômica; D ignora impactos. AMB-04: Lei SC 14.675/2009, arts. 13 II, 25 I e 26. `ima-d43-complemento-22-v1` (C) e `ima-d43-final-36-v1` (C) avaliam destinações e receitas do FCAD. Art. 13 II ainda exige conferência específica em A42, sem alegar equivalência integral. |
| atu-governanca-03 | B — manter somente como legado | A, C e D não medem potabilidade; indicador de saneamento sem correspondência literal própria. |
| ti-bigo-08-v2 | C — manter ativa no IMA | Exatamente n inspeções implica Θ(n); A constante, B logarítmica e D quadrática não são limites justos. Original `ti-bigo-08` segue anulada; aceite técnico em produção registrado em `global:quiz-regression`. Não duplicar. |

Fontes oficiais consultadas: [LGPD consolidada, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) e [Código Estadual consolidado, ALESC](https://leis.alesc.sc.gov.br/ato-normativo/16618/compilado). TI-24 não exige Big-O nominalmente; questão versionada é complementar à microtrilha, não prova cobertura literal.

## Navegação dos materiais compartilhados

Engenharia, Português, Banco de Dados, Segurança e Algoritmos/OO: atalhos CASAN remanescentes retirados no commit cfe446f61fd5c87c2d940305f09d05ab50554b82, prática própria IMA preservada sem duplicação, identificadores mantidos. RLM já utiliza sete questionários IMA. Origem histórica preservada, sem remeter leitor ativo ao plano encerrado. Remoção física dos bancos históricos e dependências permanece separada.


## Decisão individual dos 38 itens AOCP e extras — 08/12/2026

Revisão dos enunciados, alternativas, explicações e gabaritos próprios de todos os 38 IDs dos dois bancos históricos, com blobs inalterados (72179b97d1ad0dd26b1580faefae90d005e6bb73, 5265875409bfb590ff6b54ac8749de57a22814f9); reaproveita exclusivamente a conferência de procedência do checkpoint anterior (26 adaptações do tipo 01, 12 autorais; não atribui a letra original à adaptação nem certifica tipo 03). Confronto com Anexo V, pp. 58–60, edital e errata 01 disponíveis no [portal FURB](https://concursos.furb.br/informacoes/584/), [LGPD consolidada](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), [NIST FIPS 186-5](https://csrc.nist.gov/News/2023/nist-releases-fips-186-5-and-sp-800-186), [PeopleCert ITIL 4](https://atv.peoplecert.org/service-management-tool/) e [MDN tabelas acessíveis](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Table_accessibility). Questões IMA existentes ou complementos novos identificados por ID, sem importar desempenho. As decisões de oferta não certificam o aceite pedagógico integral, nem removem histórico. Os cinco novos itens são autorais, não questões reais da AOCP/FURB. A tabela inicial permanece como triagem histórica, esta seção prevalece.

| ID histórico | Gabarito próprio | Destino | Resolução, distratores e evidência IMA |
|---|---|---|---|
| aocp2025-joinville-q32-ad-v1 | c | Substituir | TI-LIT-144: storytelling é técnica narrativa de elicitação, não particionamento, refatoração, criptografia ou carga. `ima-d32-edital-22-v1` avalia elicitação, especificação e validação, foco expresso do edital. Storytelling permanece contexto, não exigência nominal. |
| aocp2025-joinville-q33-ad-v1 | e | Substituir | TI-LIT-332: Builder constrói em etapas; Observer notifica, Strategy alterna algoritmos, Adapter compatibiliza, Singleton limita instância. `ima-d32-gof-2-v1` avalia a mesma intenção. |
| aocp2025-joinville-q31-ad-v1 | c | Substituir | TI-LIT-115: identificação dependente de proprietário e discriminador; não ausência de atributos, entidade forte, autorrelacionamento ou atributo multivalorado. `ima-comp-bd-02-v1` avalia identificação dependente e associação N:N. |
| aocp2025-joinville-q40-ad-v1 | b | Substituir | TI-LIT-118: id → setor_id → setor_nome; separar Setor preserva a referência. Repetir nome, remover chave, mudar tipo ou descartar setor_id não resolve corretamente. `ima-comp-bd-06-v1`, `ima-d33-semantic-29-v1`. |
| aocp2025-joinville-q20-ad-v1 | a | Substituir | TI-LIT-078: imitação para obter credenciais = phishing; compressão, balanceamento, firewall e assinatura não são a fraude. `ima-d31-objetivo-1-v1`, `ima-d31-fechamento-2-v1`, `ima-comp-seg-19-v1`. |
| aocp2025-joinville-q48-ad-v1 | c | Substituir | TI-LIT-056/062: assinatura usa privada para assinar, pública para verificar; não cifra, não revela chave privada, não dispensa proteção, não é compressão. `ima-comp-seg-03-v1` e `ima-comp-seg-19-v1` atualizam o limite do DSA: FIPS 186-5 permite verificação legada, não novas assinaturas DSA. |
| aocp2025-joinville-q34-ad-v1 | d | Complemento IMA | 3n²+4n+8∈Θ(n²), não Θ(n), O(1), Ω(n³) nem crescimento constante. Complexidade é complemento de algoritmos, não termo nominal do Anexo V. Nova `ima-comp-alg-19-v1` distingue O de Θ usando outra função e prova dos limites. |
| aocp2025-joinville-q42-ad-v1 | a | Substituir | Estruturas de dados: LIFO C,B,A; FIFO ou as demais permutações violam o topo. `ima-comp-alg-03-v1` avalia pilha e fila em sequência mais rica. |
| aocp2025-joinville-q2-ad-v1 | a | Complemento IMA | G-020/022: que retoma técnicos, sujeito de analisaram; não objeto indireto de emitiram, adjunto, integrante ou predicativo. Nova `ima-comp-pt-33-v1` contrasta sujeito e objeto direto do relativo, âncora pt19-4-3. |
| aocp2025-joinville-q4-ad-v1 | c | Substituir sem migrar | G-026: enquanto admite simultaneidade e contraste; no item C é única opção plausível, mas a frase não estabelece oposição inequívoca. Não transportar redação ambígua. `ima-comp-pt-12-v1` e `ima-gerais-d37-11-v1` usam oposição explícita; preservar estudo dos valores contextuais. |
| aocp2025-joinville-q3-ad-v1 | b | Substituir | G-030: objeto direto masculino plural os; a palavra negativa 'não' atrai próclise. A tem ênclise indevida, C/D/E usam lhes e/ou posição errada. `ima-d37-q3`, `ima-audit-d37-3-v1` e `ima-comp-pt-25-v1`; não copiar justificativa antiga sem aspas na palavra negativa. |
| aocp2025-joinville-q6-ad-v1 | b | Substituir | G-072: (10×8+5×6)/15=110/15≈7,33; 6 e 8 são médias isoladas, 7 média não ponderada, 9 fora do intervalo. `ima-d29-media2-v1` e `ima-gerais-d6-14-v1`. |
| aocp2025-joinville-q8-ad-v1 | d | Substituir | G-057: C(6,3)=20; 6/12/18 incorretos, 120 conta ordens. `ima-d46-objetivo-3-v1` avalia comissão sem cargos; `ima-d46-objetivo-5-v1` contrasta posições distintas. |
| aocp2025-joinville-q35-extra-v1 | c | Somente legado | TI-LIT-138/139/140: Cassandra é wide-column; Neo4j grafo, Redis chave-valor/estruturas, SQLite relacional, CouchDB documentos. NoSQL é previsto, mas Cassandra não é produto nominal; priorizar Redis/MongoDB e seleção de modelo, `ima-d12-ti-nosql-model-v1`. Não declarar wide-column proibido. |
| aocp2025-joinville-q36-extra-v1 | c | Substituir | TI-LIT-312: Planning e Daily são eventos; backlogs/incremento são artefatos, Product Goal compromisso, pessoas responsabilidades. `ima-d35-ti-scrum-four-events-v1` avalia quatro eventos por situação. |
| aocp2025-joinville-q37-extra-v1 | b | Substituir | TI-LIT-029: DNS resolve registros; DHCP configura rede, NAT traduz, NTP sincroniza tempo, SSH acesso remoto. `ima-audit-07-8-v1`, `ima-d07-ti-dns-records-v1`, `ima-d07-ti-dns-role-v1`. |
| aocp2025-joinville-q38-extra-v1 | d | Substituir | TI-LIT-026: HTTP/DNS na aplicação do modelo TCP/IP de quatro camadas; enlace, Internet e transporte têm funções próprias, físico não é quinta camada nesse modelo. `ima-audit-07-1-v1`, `ima-audit-07-2-v1`, `ima-d15-q1`, `ima-d07-ti-dns-records-v1` avaliam funções e relação aplicação/transporte; a validação literal de cada associação continua no MEL-CURRICULO. |
| aocp2025-joinville-q39-extra-v1 | a | Somente legado | DBSCAN agrupa por densidade e ruído; Apriori associa, Random Forest supervisionado, regressão estima e busca binária pesquisa. Não é algoritmo nominal de IA generativa no Anexo V. |
| aocp2025-joinville-q41-extra-v1 | b | Somente legado | OutSystems/Mendix low-code; demais pares orquestração/captura, servidor, SGBD, versionamento. Low-code não é ferramenta nominal do edital. |
| aocp2025-joinville-q43-extra-v1 | b | Somente legado | Slice fixa uma dimensão, drill-down detalha, normalização modela dependências, merge join junta, hashing produz hash. BI e modelagem dimensional TI-LIT-257/260/261 ficam no IMA; não ampliar para operação OLAP isolada sem necessidade. |
| aocp2025-joinville-q44-extra-v1 | a | Complemento IMA | TI-LIT-099/100: 4 dimensões e 7 princípios, demais pares errados. `ima-d08-ti-dimensions-v1` e nova `ima-d08-ti-guiding-principles-v1` distinguem dimensões, princípios e atividades em cenário. |
| aocp2025-joinville-q45-extra-v1 | c | Substituir | TI-LIT-149: pool representa participante, lane responsabilidade interna; gateway controla fluxo, evento ocorrência, sequência ordem, atividade trabalho. `ima-d32-complemento-16-v1`, `ima-d32-q2`. |
| aocp2025-joinville-q46-extra-v1 | c | Substituir | TI-LIT-174: fetch atualiza objetos/referências sem integrar; push envia, merge integra, reset --hard pode descartar, commit registra. `ima-comp-eng-29-v1` testa fetch vs pull/push/commit. |
| aocp2025-joinville-q47-extra-v1 | d | Complemento IMA | TI-LIT-177: tr linha, td célula, thead grupo, table tabela, caption legenda. Nova teoria d18-1-1 e `ima-d18-ti-html-table-v1` acrescentam th e scope para acessibilidade. |
| aocp2025-joinville-q49-extra-v1 | b | Substituir | TI-LIT-047/048: sniffer captura pacotes; gerenciador de senhas, compilador, balanceador, controlador de domínio não são captura. `ima-d15-ti-capture-v1` testa tcpdump/BPF e Wireshark, ferramentas nominais do edital. |
| aocp2025-joinville-q50-extra-v1 | c | Complemento IMA | G-129 e TI-LIT-232: art. 7º VII LGPD proteção da vida/incolumidade do titular ou terceiro; uso comercial genérico, publicidade irrestrita, venda de senhas e dispensa de transparência não são bases. Nova `ima-d26-lgpd-protecao-vida-v1` aplica a hipótese no setor público, distinguindo art. 11. |
| casan-extra-delphi-eventos-v1 | a | Somente legado | OnClick associa handler de clique; DataSource dados, Caption texto, Parent contêiner. Delphi VCL não é nominal no edital IMA. |
| casan-extra-delphi-dataset-v1 | b | Somente legado | Open abre dataset; Free libera, DisableControls suspende atualizações, Bookmark marca posição. Delphi TDataSet não nominal. |
| casan-extra-apf-ali-aie-v1 | b | Somente legado | ALI grupo lógico mantido pela aplicação; AIE mantido externamente, CE/SE funções transacionais. IFPUG não é exigência nominal. |
| casan-extra-so-paginacao-v1 | a | Substituir | TI-LIT-004/007: falta de página válida é tratável, pode exigir leitura do armazenamento, não necessariamente violação, DNS ou mudança de linguagem. `ima-d28-integrada-2-v1` evita afirmar que toda falta exige disco; `ima-d28-ti-memoria-v1`. |
| casan-extra-soap-wsdl-v1 | b | Somente legado | WSDL descreve interface/mensagens SOAP; CSS estilos, JWT token, CORS acesso entre origens. SOA está no edital, SOAP/WSDL não nominal; manter contexto sem exigir memorização isolada. |
| casan-extra-graphql-campos-v1 | a | Substituir | TI-LIT-163: seleção explícita de campos, não retorno integral, dispensa de autenticação nem criação de tabela. `ima-d34-q2`, `ima-d34-complemento-15-v1`. |
| casan-extra-plsql-trigger-v1 | b | Substituir | TI-LIT-129: trigger por evento DML, view consulta, índice acesso, PK identificação. Oracle/PLSQL e mutating table não são produtos nominais; `ima-d33-audit-3-v1`, `ima-d33-fechamento-25-v1` avaliam triggers e PostgreSQL. |
| casan-extra-orm-nmais1-v1 | b | Substituir | TI-LIT-189/206: 1+50=51 consultas, N+1; não deadlock, XSS ou partição. `ima-d13-q2` explicita sem cache e 1+12=13; `ima-d34-audit-2-v1` avalia batching. |
| casan-extra-k8s-deployment-v1 | b | Substituir | TI-LIT-025: Deployment administra ReplicaSets, réplicas e atualização; ConfigMap configuração, Secret dados sensíveis, Namespace escopo. `ima-d29-q4` avalia réplicas e explica atualizações. |
| casan-extra-rlm-arranjo-v1 | c | Substituir | G-057: 5×4=20; 10 ignora ordem, 15 incorreto, 25 admite repetição. `ima-d46-objetivo-5-v1` avalia atribuições sem repetição. |
| casan-extra-pt-concessiva-v1 | b | Substituir | G-013/026: embora = concessão, obstáculo que não impede resultado; não causa, finalidade ou condição. `ima-comp-pt-10-v1`, `ima-d29-conect1-v1`. |
| casan-extra-atu-clima-v1 | c | Somente legado | Drenagem/alerta reduz vulnerabilidade; renovável, eficiência e reduzir metano mitigam emissões. Tema pode contextualizar legislação ambiental, mas item genérico não substitui os dispositivos exigidos no IMA. |

Cinco complementos integrados: ITIL 4 (aula 08, 18 questões), LGPD (aula 26, 23 questões), HTML5 (aula 18, 15 questões), Português complementar (33 questões), Algoritmos/OO complementar (19 questões). Preservados os IDs anteriores, catálogos e vínculos de planejamento; teoria de tabelas adicionada em d18-1-1. Verificação estrutural/funcional e publicação registradas no ledger após CI. A retirada física dos bancos/páginas exclusivos depende da migração de referências e dos testes históricos para fixtures sintéticas; não apagar os arquivos por antecipação.


## Inventário técnico para a retirada física — 08/12/2026

Curadoria aceita em `global:casan-curadoria-editorial`; não repetir. A etapa seguinte é técnica. A árvore de 8e1876a contém três bancos exclusivos e 13 páginas de questões CASAN (12 blocos temáticos/extra e o simulado 21-11). Não apagar os HTMLs compartilhados Português, revisão dirigida IMA ou diagramas de conteúdo reutilizado apenas por terem nome histórico.

| Dependência verificada | Ação necessária |
|---|---|
| assets/practice-auto.js — AOCP, TOPIC_SETS, EXTRA, validAocp, loadCasanBanks, tipos saturday/topic e revisão | Retirar carregamento exclusivo e rotas históricas ativas; manter correção e histórico de sessões, revisão IMA, rejeição de registros inválidos. |
| assets/adaptive.js — fetch blocos-questoes-casan.json (linha 571 na referência) | Remover oferta e dependência histórica, preservar cálculo da prioridade e recomendações IMA. |
| dados/concursos.json — practice_policy.question_blocks_path | Remover referência exclusiva; preservar metadados de concurso arquivado necessários ao histórico, sem alterar IDs. |
| scripts/verificar-cobrado-prova.mjs, verificar-questoes-pontuais.mjs, verificar-pratica-automatica.mjs | Migrar casos de faixa, anulação, idempotência e isolamento a fixtures sintéticas; não reduzir cobertura. |
| scripts/verificar-todos-quizzes.mjs, verificar-adaptacao.mjs, verificar-backup-planejamento-browser.mjs | Remover reativação de páginas reais antigas no teste; manter casos de concurso arquivado e isolamento, corrigir cenários que dependem de URL física antiga. |
| .github/workflows/validar-mobile.yml e verificar-codigo-publicado.yml | Atualizar filtros/execução de testes relacionados a bancos removidos, comprovar ausência no Pages. |
| assets/planner.js, assets/quiz.js, scripts/verificar-quiz-anulacao.mjs, verificar-ima-ciclo.mjs, verificar-sincronizacao.mjs, verificar-mobile.mjs | Nenhum caminho literal dos três bancos/páginas exclusivas encontrado na consulta; ainda verificar referências indiretas e uso de fixtures. |

Antes da remoção, executar busca recursiva por nomes e chaves de legado, inclusive arquivos de dados, HTML e workflows; tratar referências indiretas. O inventário acima é dirigido, não prova ausência total. Manter versão anterior dos bancos recuperável no histórico Git e não converter sessões privadas antigas para IMA. Evidência do lote: geradores 48072857303, todos os questionários 48072279292, publicação 48072856984 (passo dirigido aprovado).


## 08/12/2026 — retirada física concluída e verificada no site

Integração `0a3cf9f5c9f568ab1ba2ac7e6ad93ebceaf2ff8a`; ajustes nos servidores de teste `0e2f8ac6c46c6e2e50892cfe4fe7000d4bd91f2e` e `24cc8410273291c7440d9fee450db4173454e9c8`. Removidos os três bancos exclusivos, o inventário exclusivo de fontes AOCP e 13 questionários HTML (17 arquivos), seis itens exclusivos do banco compartilhado e 18 cartões contextuais exclusivos AOCP. Não se apaga histórico Git, progresso/backup privado, IDs compartilhados, revisão dirigida IMA nem teoria compartilhada. O motor de prática não carrega os bancos retirados; política exclusiva removida da configuração e recomendações não reativam editais arquivados. O teste de recomendações usa concurso fictício, e os de faixas/anulação usam IMA e fixture sintética. 

Evidências concluídas: [publicação e 404/410 nas 17 URLs, 39 blocos mobile](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48110499300), [80 questionários/variantes, 1.258 questões, 437 blocos, 2.622 verificações, zero falhas](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48110499197), [repetição funcional](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48110738578), [backup e planejamento](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48110984301), [mobile seis larguras](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48110499432), [geradores](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48110984417), [Pages](https://github.com/andrewmoreira02/concurso-estudos/actions/runs/48110982795). A busca recursiva de referências em arquivos ativos passou. A retirada é aceita por evidência dirigida; os runs globais adicionais 48110499148 (in_progress), 48110499061 (in_progress) não são declarados aprovados sem resultado e são acompanhados no escopo de regressões integradas. Não recertificar esta retirada ou recriar os bancos; abrir regressão específica somente mediante evidência. Auditoria semântica das aulas e inspeção visual integral são outros itens da fila; não incrementar contadores de aulas pela exclusão.

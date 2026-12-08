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

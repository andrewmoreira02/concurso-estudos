/* Referências documentais e adaptações autorais. Não contém dados privados. */
window.ConcursoCobrancaData={
  "schema": 1,
  "updated": "2026-11-20",
  "disclaimer": "Cada exemplo tem origem documentada, mas enunciado e alternativas foram redigidos independentemente. O gabarito do exercício é próprio e nunca é o gabarito oficial do item histórico. O PDF é opcional.",
  "sources": {
    "FURB23": {
      "bank": "FURB",
      "year": 2023,
      "exam": "FURB/SC · Analista de Sistemas",
      "pdf": "https://arquivos.qconcursos.com/prova/arquivo_prova/97697/furb-2023-furb-sc-analista-de-sistemas-prova.pdf",
      "key": "https://anexos.cdn.selecao.net.br/uploads/342/concursos/282/anexos/EJyjPmlrUv3kWaqnwJwxPvqDnf1sK2KHAhYVKK6L.pdf"
    },
    "FURB25": {
      "bank": "FURB",
      "year": 2025,
      "exam": "Prefeitura de Florianópolis · Auditor Fiscal (TI), bloco 01",
      "pdf": "https://anexos.cdn.selecao.net.br/uploads/342/concursos/411/anexos/a9712cd3-030d-41e4-8867-6b7a06d1bf3a.pdf",
      "key": "https://anexos.cdn.selecao.net.br/uploads/342/concursos/411/anexos/fee5cbda-90c0-4081-a482-f3ab9b646579.pdf",
      "verified": "Prova TI bloco 01; gabarito FINAL oficial FURB de 09/09/2025 (pós-retificação)."
    },
    "FLORAM": {
      "bank": "FURB",
      "year": 2024,
      "exam": "FLORAM/Florianópolis · Fiscal de Meio Ambiente",
      "pdf": "https://arquivos.qconcursos.com/prova/arquivo_prova/118368/furb-2024-prefeitura-de-florianopolis-sc-fiscal-de-meio-ambiente-prova.pdf",
      "key": "https://anexos.cdn.selecao.net.br/uploads/342/concursos/350/anexos/SO5spuHCKryO1x2Wj5NQ79RM1fFuHoOyZDQPDXHL.pdf",
      "verified": "Gabarito oficial FURB (Fiscal de Meio Ambiente), 03/10/2024, questões 64 A e 65 C; arquivo único para múltiplos cargos."
    },
    "BRUSQUE": {
      "bank": "FURB",
      "year": 2024,
      "exam": "Câmara de Brusque · Analista Legislativo",
      "pdf": "https://arquivos.qconcursos.com/prova/arquivo_prova/124055/furb-2024-camara-de-brusque-sc-analista-legislativo-prova.pdf",
      "key": "https://anexos.cdn.selecao.net.br/uploads/342/concursos/373/anexos/f3871563-0a6f-4ae1-a3a9-73d697aea768.pdf",
      "verified": "Prova Analista Legislativo; gabarito oficial FURB 2024, questão 36 B."
    }
  },
  "cases": {
    "rlm": [
      {
        "src": "FURB23",
        "n": 6,
        "section": "m3-s1",
        "what": "A FURB exigiu associar distância, consumo médio e custo por unidade.",
        "origKey": "c",
        "originTopic": "Distância, consumo de combustível e proporcionalidade",
        "prompt": "Um veículo percorre 180 km e rende 15 km por litro. Se o litro custa R$ 6,00, qual é o gasto de combustível para esse trajeto?",
        "options": [
          "R$ 60,00",
          "R$ 72,00",
          "R$ 90,00",
          "R$ 108,00",
          "R$ 180,00"
        ],
        "answer": 1,
        "explain": "Consumo: 180 ÷ 15 = 12 L. Custo: 12 × R$ 6,00 = R$ 72,00. Os demais valores decorrem de confundir km, litros e custo unitário.",
        "mode": "adaptada",
        "whyWrong": "A: R$ 60 corresponderiam a 10 L, mas o trajeto requer 12 L. | C: R$ 90 corresponderiam a 15 L, não a 180/15 L. | D: R$ 108 corresponderiam a 18 L, consumo incompatível. | E: 180 é distância em quilômetros; não é o custo."
      },
      {
        "src": "FURB23",
        "n": 8,
        "section": "m2-s1",
        "what": "A FURB partiu de um preço já descontado e pediu recuperar a base original.",
        "origKey": "d",
        "originTopic": "Percentual de desconto e valor original",
        "prompt": "Após um desconto de 15%, determinado item passou a custar R$ 170,00. Qual era seu preço antes do desconto?",
        "options": [
          "R$ 180,00",
          "R$ 185,00",
          "R$ 195,50",
          "R$ 200,00",
          "R$ 210,00"
        ],
        "answer": 3,
        "explain": "O preço com desconto é 85% do original: 170 ÷ 0,85 = R$ 200,00. Não basta somar 15% ao preço final: a porcentagem é aplicada ao valor original.",
        "mode": "adaptada",
        "whyWrong": "A: 15% de 180 deixa R$ 153, não 170. | B: 15% de 185 deixa R$ 157,25. | C: 195,50 decorre de aumentar 170 em 15%; a base correta é o preço original. | E: 15% de 210 deixa R$ 178,50."
      },
      {
        "src": "FURB23",
        "n": 10,
        "section": "m1-s3",
        "what": "A FURB usou frações de uma equipe para montar uma equação.",
        "origKey": "d",
        "originTopic": "Frações de uma equipe e proporções",
        "prompt": "Uma equipe tem N pessoas. Sabe-se que um quinto da equipe, acrescido de 3 pessoas, corresponde a um quarto da equipe. Qual o valor de N?",
        "options": [
          "12",
          "15",
          "20",
          "48",
          "60"
        ],
        "answer": 4,
        "explain": "N/5 + 3 = N/4 ⇒ 3 = N/20 ⇒ N = 60. Deve-se isolar N usando a diferença entre um quarto e um quinto.",
        "mode": "adaptada",
        "whyWrong": "A: 12/5+3 não equivale a 12/4. | B: 15/5+3=6, mas 15/4=3,75. | C: 20/5+3=7, mas 20/4=5. | D: 48/5+3=12,6, mas 48/4=12."
      }
    ],
    "portugues": [
      {
        "src": "FURB23",
        "n": 1,
        "section": "pt19-1-1",
        "what": "A FURB pediu inferência compatível com as informações do texto, evitando generalizações.",
        "origKey": "b",
        "originTopic": "Interpretação de texto sobre hidrogênio e etanol",
        "prompt": "Um relatório informa: “A prefeitura iniciou um projeto-piloto de ônibus movidos a combustível renovável, mas ainda não divulgou resultados comparativos de emissões.” Qual afirmação é sustentada pelo texto?",
        "options": [
          "O projeto já comprovou redução de 50% nas emissões.",
          "A iniciativa foi iniciada, mas a comparação de emissões ainda não foi divulgada.",
          "Todos os ônibus da cidade foram convertidos.",
          "A comparação final demonstra superioridade da alternativa adotada.",
          "O programa foi cancelado antes de iniciar."
        ],
        "answer": 1,
        "explain": "A única conclusão autorizada é que o piloto começou e a comparação ainda não foi divulgada. As alternativas A, C, D e E acrescentam resultados, abrangência ou cancelamento não informados.",
        "mode": "adaptada",
        "whyWrong": "A: Nenhum percentual de redução foi divulgado. | C: O texto menciona projeto-piloto, não conversão de toda a frota. | D: Ainda não há comparação divulgada que demonstre superioridade. | E: O piloto foi iniciado; não há informação de cancelamento."
      },
      {
        "src": "FURB23",
        "n": 3,
        "section": "pt19-3-1",
        "what": "A FURB testou a retomada por pronomes e a coerência das referências.",
        "origKey": "a",
        "originTopic": "Referências anafóricas e coesão textual",
        "prompt": "Leia: “A equipe examinou os relatórios e encaminhou esses documentos ao diretor. Ela solicitou nova revisão.” Na segunda frase, considerando a concordância e o contexto, “Ela” retoma:",
        "options": [
          "A direção.",
          "Os relatórios.",
          "A equipe.",
          "Esses documentos.",
          "A revisão."
        ],
        "answer": 2,
        "explain": "O pronome feminino singular retoma “a equipe”, núcleo feminino singular que realizou as ações. O diretor é masculino, relatórios/documentos são plurais, e revisão ainda não é o agente do período.",
        "mode": "adaptada",
        "whyWrong": "A: Direção não aparece como antecedente; o texto menciona diretor, masculino singular. | B: Relatórios é masculino plural. | D: Documentos é masculino plural. | E: Revisão é objeto solicitado, mencionado depois do pronome."
      },
      {
        "src": "FURB23",
        "n": 4,
        "section": "pt19-5-1",
        "what": "A FURB distinguiu regências e sentidos de um verbo conforme o contexto.",
        "origKey": "b",
        "originTopic": "Regência verbal no contexto",
        "prompt": "Na frase “Os profissionais assistiram os pacientes durante o atendimento”, o verbo “assistir” apresenta o sentido de:",
        "options": [
          "Presenciar um espetáculo.",
          "Morar em determinado lugar.",
          "Ter preferência por algo.",
          "Prestar auxílio a alguém.",
          "Pertencer a um grupo."
        ],
        "answer": 3,
        "explain": "No sentido de ajudar/prestar assistência, “assistir” admite objeto direto: assistiram os pacientes. Presenciar costuma usar a preposição “a” na norma formal; os demais sentidos não correspondem ao contexto.",
        "mode": "adaptada",
        "whyWrong": "A: Presenciar é outra acepção de assistir e não se ajusta ao atendimento de pacientes. | B: Morar é acepção distinta e não corresponde a prestar atendimento. | C: Preferência não é o sentido de assistir nesse contexto. | E: O enunciado não descreve vínculo de pertencimento."
      }
    ],
    "engenharia": [
      {
        "src": "FURB23",
        "n": 16,
        "section": "etapa-2-1",
        "what": "A FURB comparou classificações de diagramas UML e suas finalidades.",
        "origKey": "b",
        "originTopic": "UML — diagrama de tempo, comunicação e generalização",
        "prompt": "Uma equipe deseja representar a troca de mensagens entre objetos e, principalmente, sua organização espacial e vínculos, sem focar numa linha temporal vertical. Qual diagrama UML é indicado?",
        "options": [
          "Atividades",
          "Comunicação",
          "Casos de uso",
          "Implantação",
          "Pacotes"
        ],
        "answer": 1,
        "explain": "O diagrama de comunicação representa a interação com ênfase nas ligações entre participantes e mensagens numeradas. Atividades descrevem fluxo de ações; casos de uso descrevem funcionalidades; implantação e pacotes tratam outras estruturas.",
        "mode": "adaptada",
        "whyWrong": "A: Atividades mostram fluxo de ações e decisões. | C: Casos de uso descrevem interações de atores e objetivos. | D: Implantação representa nós e distribuição física/lógica. | E: Pacotes organizam elementos do modelo em grupos."
      },
      {
        "section": "etapa-3-3",
        "src": "FURB23",
        "n": 20,
        "origKey": "C",
        "what": "A FURB verificou características da mensageria JMS e formatos de mensagem.",
        "originTopic": "JMS e mensageria em sistemas distribuídos",
        "prompt": "Sobre mensageria JMS e aplicações Java, qual afirmação é correta?",
        "options": [
          "Mensagens JMS precisam obrigatoriamente ser documentos JSON.",
          "JMS é exclusivo de comunicação por HTTP.",
          "JMS permite diferentes formatos de mensagem e não exige JSON como formato único.",
          "Qualquer mensagem JMS realiza automaticamente um COMMIT em todas as bases.",
          "O uso de JMS dispensa tratamento de erro e confirmação."
        ],
        "answer": 2,
        "explain": "JMS define uma API de mensageria com diferentes tipos de mensagem; JSON não é obrigatório. JMS não é limitado a HTTP e não elimina controle transacional, tratamento de erros ou confirmação.",
        "mode": "adaptada",
        "whyWrong": "A: JMS admite tipos de mensagens diversos; JSON é opcional. | B: JMS não é uma API exclusiva de HTTP. | D: Transações dependem de configuração e escopo, não de qualquer mensagem. | E: Confirmação e tratamento de falhas continuam necessários."
      },
      {
        "section": "etapa-3-3",
        "src": "FURB23",
        "n": 31,
        "origKey": "B",
        "what": "A FURB abordou comunicação assíncrona, tópicos e entrega de mensagens a assinantes.",
        "originTopic": "Arquitetura de eventos: publish/subscribe",
        "prompt": "Um sistema publica eventos em um tópico para que diferentes assinantes interessados recebam notificações. Qual padrão de entrega é mais apropriado?",
        "options": [
          "Pilha LIFO",
          "Consulta SQL com lock exclusivo",
          "Uma fila ponto a ponto compartilhada sem assinaturas",
          "Publicação/assinatura por tópico (publish/subscribe)",
          "Requisições síncronas obrigatórias para cada assinante"
        ],
        "answer": 3,
        "explain": "O modelo publish/subscribe permite distribuir eventos para assinantes de um tópico conforme as regras de assinatura. Filas ponto a ponto são usadas em outro padrão de entrega; pilha, SQL e chamadas síncronas não representam o tópico pub/sub.",
        "mode": "adaptada",
        "whyWrong": "A: Pilha LIFO organiza retirada na ordem inversa de inserção. | B: Lock SQL controla concorrência, não distribuição de eventos. | C: Fila ponto a ponto compartilhada distribui trabalho entre consumidores, não necessariamente a cada assinante. | E: Chamadas síncronas não são exigidas pelo modelo pub/sub."
      }
    ],
    "banco-dados": [
      {
        "src": "FURB23",
        "n": 12,
        "section": "bd-3-1",
        "what": "A FURB examinou o significado operacional de propriedades ACID.",
        "origKey": "b",
        "originTopic": "ACID, READ COMMITTED e SAVEPOINT",
        "prompt": "Uma transação bancária foi confirmada com COMMIT. Mesmo após uma falha de energia, o banco deve preservar esse resultado. Qual propriedade ACID é ilustrada?",
        "options": [
          "Atomicidade",
          "Consistência",
          "Isolamento",
          "Durabilidade",
          "Integridade referencial"
        ],
        "answer": 3,
        "explain": "Durabilidade significa que, após o commit, os efeitos de uma transação confirmada persistem. Atomicidade trata tudo-ou-nada; isolamento trata concorrência; consistência preserva regras; integridade referencial não substitui durabilidade.",
        "mode": "adaptada",
        "whyWrong": "A: Atomicidade garante tudo ou nada dentro da transação. | B: Consistência preserva invariantes e restrições do banco. | C: Isolamento disciplina interação entre transações concorrentes. | E: Integridade referencial é uma restrição de dados, não garantia de persistência pós-commit."
      }
    ],
    "seguranca": [],
    "algoritmos-oo": [
      {
        "src": "FURB23",
        "n": 11,
        "section": "alg-2-1",
        "what": "A FURB cobrou sintaxe e contrato de implementação de interface Java.",
        "origKey": "d",
        "originTopic": "Java — implementação de classes e interfaces",
        "prompt": "Em Java, considere `interface Auditavel { void auditar(); }`. Qual declaração implementa corretamente essa interface?",
        "options": [
          "`class Registro implements Auditavel { public void auditar() {} }`",
          "`class Registro extends Auditavel { public void auditar() {} }`",
          "`interface Registro implements Auditavel {}`",
          "`class Registro implements Auditavel {}`",
          "`class Registro extends interface Auditavel {}`"
        ],
        "answer": 0,
        "explain": "Uma classe declara que implementa uma interface usando `implements` e deve implementar seus métodos abstratos, salvo se for abstrata. `extends` em classe não substitui `implements`; a classe concreta da opção D omite o método exigido.",
        "mode": "adaptada",
        "whyWrong": "B: Classe usa implements para implementar interface; extends em classe indica superclasse. | C: Interface estende outra interface com extends, não implements. | D: Classe concreta não pode omitir o método abstrato auditar. | E: A construção extends interface não é sintaxe Java válida."
      },
      {
        "src": "FURB23",
        "n": 26,
        "section": "alg-2-2",
        "what": "A FURB cobrou despacho dinâmico de métodos de uma interface implementada.",
        "origKey": "b",
        "originTopic": "Polimorfismo em Java e despacho dinâmico",
        "prompt": "Considere `interface Forma { double area(); }` e classes `Circulo` e `Retangulo` que implementam `Forma`. Uma referência do tipo `Forma` chama `area()` sobre um objeto `Circulo`. Que implementação será executada?",
        "options": [
          "Sempre a de `Retangulo`, por ordem alfabética.",
          "A do objeto real `Circulo`, por despacho dinâmico.",
          "Nenhuma: interfaces não podem declarar métodos.",
          "A implementação escolhida durante compilação independentemente do objeto.",
          "O método só pode ser chamado após cast para `Object`."
        ],
        "answer": 1,
        "explain": "Polimorfismo permite usar uma referência de interface; a implementação executada depende do objeto concreto em tempo de execução. A chamada não se resolve por ordem alfabética nem ignora o tipo real do objeto.",
        "mode": "adaptada",
        "whyWrong": "A: Ordem alfabética não participa do despacho de métodos. | C: Interfaces podem declarar métodos. | D: O tipo estático controla a assinatura disponível; o objeto concreto determina a implementação de instância. | E: Converter para Object não é necessário e esse tipo não declara area()."
      },
      {
        "src": "FURB23",
        "n": 18,
        "section": "alg-1-1",
        "what": "A FURB cobrou a sintaxe do operador ternário em Java.",
        "origKey": "b",
        "originTopic": "Java — operador condicional ternário",
        "prompt": "Em Java, qual expressão usa corretamente o operador condicional ternário para atribuir a `maior` o maior valor entre `a` e `b`?",
        "options": [
          "`maior = (a > b) ? a;`",
          "`maior = if (a > b) a else b;`",
          "`maior = (a > b) : a ? b;`",
          "`maior = (a > b) ? a : b;`",
          "`maior = (a > b) ?? a : b;`"
        ],
        "answer": 3,
        "explain": "A sintaxe é `condição ? expressão_se_verdadeira : expressão_se_falsa`. A expressão ternária exige ambas as alternativas e a ordem correta dos operadores `?` e `:`.",
        "mode": "adaptada",
        "whyWrong": "A: Falta a expressão para condição falsa, após os dois-pontos. | B: Java não permite if-else como expressão nesse formato. | C: A ordem correta é condição ? valor verdadeiro : valor falso. | E: Não existe operador ternário ?? em Java."
      }
    ],
    "administracao-publica-ima": [
      {
        "src": "FURB25",
        "n": 74,
        "section": "adm-1-2",
        "what": "A FURB pediu distinguir desconcentração interna de descentralização entre pessoas jurídicas.",
        "origKey": "A",
        "originTopic": "A FURB pediu distinguir desconcentração interna de descentralização entre pessoas jurídicas.",
        "prompt": "Uma secretaria cria uma diretoria interna; em outro caso, lei institui autarquia com personalidade própria. Qual classificação é correta?",
        "options": [
          "Ambos são descentralização",
          "Ambos criam pessoas jurídicas novas",
          "O primeiro é desconcentração e o segundo é descentralização",
          "O primeiro é privatização e o segundo, centralização",
          "Ambos são delegação contratual"
        ],
        "answer": 2,
        "explain": "Criar diretoria redistribui tarefas dentro da mesma pessoa jurídica (desconcentração). Autarquia criada por lei possui personalidade distinta (descentralização por serviços).",
        "mode": "adaptada",
        "whyWrong": "A: Diretoria interna permanece na mesma pessoa jurídica. | B: A diretoria não tem personalidade própria. | D: Não há transferência ao setor privado; autarquia integra administração indireta. | E: A criação legal não equivale a contrato de delegação."
      },
      {
        "src": "FURB25",
        "n": 75,
        "section": "adm-2-2",
        "what": "A FURB cobrou autotutela, anulação de atos ilegais e revogação por mérito.",
        "origKey": "D",
        "originTopic": "A FURB cobrou autotutela, anulação de atos ilegais e revogação por mérito.",
        "prompt": "Ao perceber que um ato administrativo é ilegal, a Administração deve avaliar sua anulação. Já a retirada de ato válido por conveniência e oportunidade é chamada de:",
        "options": [
          "Convalidação automática",
          "Prescrição penal",
          "Homologação judicial",
          "Revogação, observados os limites legais",
          "Ratificação obrigatória"
        ],
        "answer": 3,
        "explain": "Anulação relaciona-se a ilegalidade; revogação trata de mérito de ato válido dentro da esfera administrativa competente. A decisão deve respeitar direitos e limites legais, inclusive a proteção da confiança.",
        "mode": "adaptada",
        "whyWrong": "A: Convalidação trata vícios sanáveis, não mérito de ato válido. | B: Prescrição penal trata pretensão punitiva criminal. | C: Homologação judicial não é retirada administrativa por mérito. | E: Ratificação não é a denominação desse desfazimento."
      },
      {
        "src": "FURB25",
        "n": 76,
        "section": "adm-1-2",
        "what": "A FURB explorou a natureza das entidades da Administração Indireta.",
        "origKey": "D",
        "originTopic": "A FURB explorou a natureza das entidades da Administração Indireta.",
        "prompt": "Sobre uma autarquia estadual instituída por lei específica, assinale a afirmação correta:",
        "options": [
          "É órgão interno sem personalidade jurídica",
          "Possui personalidade de direito público distinta do ente que a instituiu",
          "É necessariamente sociedade anônima com acionistas privados",
          "Integra a administração direta como secretaria",
          "É pessoa física vinculada ao governo"
        ],
        "answer": 1,
        "explain": "A autarquia integra administração indireta, possui personalidade jurídica própria de direito público e desempenha atribuições administrativas legalmente conferidas.",
        "mode": "adaptada",
        "whyWrong": "A: Autarquia possui personalidade própria, ao contrário de órgão. | C: Não é sociedade anônima, mas pessoa jurídica de direito público. | D: Integra administração indireta. | E: É entidade, não pessoa física."
      },
      {
        "src": "FURB25",
        "n": 77,
        "section": "adm-3-3",
        "what": "A FURB cobrou estrutura de controle externo, Legislativo e tribunais de contas.",
        "origKey": "B",
        "originTopic": "A FURB cobrou estrutura de controle externo, Legislativo e tribunais de contas.",
        "prompt": "Qual afirmação descreve corretamente o controle externo das contas públicas?",
        "options": [
          "É exercido pelo Legislativo com auxílio dos tribunais de contas nos limites constitucionais",
          "É exclusivamente atribuição de órgãos de controle interno",
          "Os tribunais de contas são subordinados ao Poder Judiciário",
          "Fiscalização orçamentária não integra esse controle",
          "Somente cidadãos podem acompanhar o orçamento"
        ],
        "answer": 0,
        "explain": "A Constituição organiza o controle externo do Legislativo com apoio técnico dos tribunais de contas. Controle interno, controle judicial e participação social têm funções próprias e não se confundem.",
        "mode": "adaptada",
        "whyWrong": "B: Controle interno complementa o externo. | C: Tribunais de contas não integram o Judiciário. | D: Fiscalização orçamentária integra o controle externo. | E: Participação social não substitui a competência constitucional do Legislativo."
      },
      {
        "src": "FURB25",
        "n": 79,
        "section": "adm-3-2",
        "what": "A FURB cobrou os critérios de julgamento da Lei 14.133/2021, distinguindo-os de modalidades e procedimentos auxiliares.",
        "origKey": "B",
        "originTopic": "Lei 14.133/2021 — critérios de julgamento",
        "prompt": "Qual alternativa apresenta apenas critérios de julgamento de propostas previstos na Lei 14.133/2021?",
        "options": [
          "Pregão, concorrência, concurso e leilão",
          "Menor preço, maior desconto, técnica e preço e maior retorno econômico",
          "Credenciamento, pré-qualificação e sistema de registro de preços",
          "Dispensa, inexigibilidade, leilão e diálogo competitivo",
          "Pregão, menor preço, concorrência e credenciamento"
        ],
        "answer": 1,
        "explain": "A Lei 14.133/2021 separa modalidades (pregão, concorrência, concurso, leilão e diálogo competitivo) de critérios de julgamento (menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance no leilão e maior retorno econômico). Credenciamento é procedimento auxiliar; dispensa/inexigibilidade são contratações diretas. A redação deste item e seu gabarito B foram calculados independentemente da questão histórica 79.",
        "mode": "adaptada",
        "whyWrong": "A: São modalidades de licitação, não critérios de julgamento. | C: São procedimentos auxiliares. | D: Dispensa e inexigibilidade são contratação direta; leilão e diálogo competitivo são modalidades. | E: Mistura modalidades, critério e procedimento auxiliar."
      }
    ],
    "legislacao-ambiental-ima": [
      {
        "src": "FLORAM",
        "n": 64,
        "section": "la-2-3",
        "what": "A FURB pediu ordenar etapas de um processo de licenciamento ambiental.",
        "origKey": "A",
        "originTopic": "A FURB pediu ordenar etapas de um processo de licenciamento ambiental.",
        "prompt": "Em um pedido de licenciamento, qual sequência representa um fluxo administrativo coerente?",
        "options": [
          "Deferimento antes de verificar os estudos",
          "Requerimento e estudos → análise técnica → complementações se necessárias → decisão motivada",
          "Fiscalização posterior → conclusão de parecer antes do pedido",
          "Licença automática após pagamento sem análise",
          "Audiência pública obrigatória em toda atividade, antes do protocolo"
        ],
        "answer": 1,
        "explain": "O processo deve ser instruído e analisado pelo órgão competente antes de decisão. Estudos, pedidos complementares e participação pública são exigidos conforme normas e características do empreendimento; a licença não decorre automaticamente da taxa.",
        "mode": "adaptada",
        "whyWrong": "A: A decisão deve considerar a análise técnica prévia. | C: Parecer sobre pedido pressupõe sua instrução. | D: Pagamento não substitui exame de requisitos. | E: Audiência depende das hipóteses aplicáveis, não é universal."
      },
      {
        "src": "FLORAM",
        "n": 65,
        "section": "la-2-1",
        "what": "A FURB exigiu avaliar afirmações sobre mitigação, recuperação e necessidade de licenciar.",
        "origKey": "C",
        "originTopic": "A FURB exigiu avaliar afirmações sobre mitigação, recuperação e necessidade de licenciar.",
        "prompt": "Uma atividade potencialmente degradadora apresenta plano de controle e mitigação. Qual conclusão é juridicamente adequada?",
        "options": [
          "O plano garante dispensa automática de licença",
          "Não há necessidade de monitoramento ambiental",
          "Toda mitigação permite dano sem responsabilização",
          "O plano não substitui o licenciamento quando ele for legalmente exigido",
          "Os condicionantes ambientais não podem ser fiscalizados"
        ],
        "answer": 3,
        "explain": "Medidas mitigadoras reduzem riscos e impactos, mas não eliminam a obrigação de licenciar quando prevista. A necessidade e o tipo de estudo dependem da atividade, da competência e das normas aplicáveis.",
        "mode": "adaptada",
        "whyWrong": "A: Plano não cria dispensa legal automática. | B: Monitoramento pode ser exigido por lei ou condicionantes. | C: Mitigação não elimina eventual responsabilidade. | E: Condicionantes estão sujeitos a fiscalização."
      },
      {
        "src": "BRUSQUE",
        "n": 36,
        "section": "la-3-2",
        "what": "A FURB cobrou disposições sobre licenciamento previstas no Código Ambiental de Santa Catarina (Lei 14.675/2009).",
        "origKey": "B",
        "originTopic": "Código Ambiental de Santa Catarina — licenciamento",
        "prompt": "Ao estudar a Lei estadual 14.675/2009, qual atitude é correta ao responder sobre instrumentos e procedimentos ambientais?",
        "options": [
          "Aplicar somente regras municipais, ignorando o Código estadual",
          "Substituir a lei catarinense pela opinião do empreendedor",
          "Presumir que a presença de um EIA dispensa toda autorização",
          "Usar versões de artigos revogados como vigentes",
          "Conferir a versão consolidada do Código, competências e os requisitos aplicáveis ao caso"
        ],
        "answer": 4,
        "explain": "Normas estaduais devem ser lidas em sua versão vigente, em harmonia com Constituição e LC 140/2011. A prova histórica explorou disposições do Código ambiental; o exercício aqui é independente e não repete a resposta oficial da questão original.",
        "mode": "adaptada",
        "whyWrong": "A: Normas municipais devem conviver com as estaduais e federais pertinentes. | B: Opinião privada não substitui norma jurídica. | C: EIA não substitui decisão de licenciamento. | D: Dispositivos revogados não devem ser apresentados como vigentes."
      }
    ]
  },
  "provenanceAudit": "Conferência por caderno e GABARITO FINAL: FLORAM Fiscal Meio Ambiente 64=A/65=C no PDF oficial 03/10/2024; FURB Auditor TI 2025 questão 79=B no gabarito 09/09/2025, substitui 80 que abordava regime de servidores; FURB Brusque Analista Legislativo questão 36=B sobre Código Ambiental, substitui atribuição anterior incorreta à questão 37. As alternativas de adaptação e respostas são independentes."
};

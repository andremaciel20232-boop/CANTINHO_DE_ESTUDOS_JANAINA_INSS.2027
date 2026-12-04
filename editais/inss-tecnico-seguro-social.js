// =====================================================================
// INSS · Técnico do Seguro Social (nível médio) · banca Cebraspe
// Base: Edital nº 1 – INSS, de 12/09/2022 (item 8, item 14 e Anexo IV). A banca e o cargo repetem o último certame.
// Quando o edital novo for publicado, confira: conteúdos (item 14), quantidade de itens por disciplina,
// mínimos (item 8.13.4) e data da prova (cronograma). Guia: MODELO.md
// =====================================================================
(window.EDITAIS = window.EDITAIS || {})['inss-tecnico-seguro-social'] = {
  esquema: 1,
  id: 'inss-tecnico-seguro-social',

  titulo: 'Cantinho de Estudos',
  subtitulo: 'Técnico do Seguro Social · INSS (nível médio) · Cebraspe',
  rotuloProva: 'Técnico do Seguro Social',
  banca: 'Cebraspe',
  saudacao: 'Janaina',                    // dado da cliente: só neste arquivo
  dataProvaPadrao: '2027-04-04',          // provisória: cerca de 4 meses a partir de dez/2026
  dataProvisoria: true,                   // mostra o selo "provisória" até a data oficial ser informada no Painel

  // Provas objetivas (item 8.3): 120 pontos. Cada item vale 1,00 ponto: certo (+1), errado (-1), em branco ou dupla marcação (0) (item 8.13.2).
  // O edital não informa quantos itens há em cada disciplina. Os números abaixo vêm da PROVA APLICADA em 2022 (Cebraspe, 120 itens):
  // P1 = 50 (Português 14, Ética 6, Constitucional 10, Administrativo 10, Informática 5, Raciocínio 5) e P2 = 70.
  // Se o edital novo trouxer outra distribuição, ajuste aqui: é a única edição necessária.
  disciplinas: [
    {
      id: 'portugues', nome: 'Língua Portuguesa', curto: 'Português', cor: '#7c3aed',
      capa: { grad: ['#7c3aed', '#db2777'], icone: 'fa-feather-pointed' },
      questoes: 14, pontosPorQuestao: 1,     // prova 2022: itens 1 a 14
      linhas: [
        '1 1. Compreensão e interpretação de textos.',
        '1 2. Tipologia textual.',
        '1 3. Ortografia oficial.',
        '1 4. Acentuação gráfica.',
        '1 5. Emprego das classes de palavras.',
        '1 6. Emprego do sinal indicativo de crase.',
        '1 7. Sintaxe da oração e do período.',
        '1 8. Pontuação.',
        '1 9. Concordância nominal e verbal.',
        '1 10. Regências nominal e verbal.',
        '1 11. Significação das palavras.',
        '1 12. Redação de correspondências oficiais (conforme Manual de Redação da Presidência da República).'
      ]
    },
    {
      id: 'etica', nome: 'Ética no Serviço Público', curto: 'Ética', cor: '#0f766e',
      capa: { grad: ['#10b981', '#0d9488'], icone: 'fa-scale-balanced' },
      questoes: 6, pontosPorQuestao: 1,      // prova 2022: itens 15 a 20
      linhas: [
        '1 1. Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal: Decreto nº 1.171/1994 e Decreto nº 6.029/2007 e suas alterações.'
      ]
    },
    {
      id: 'constitucional', nome: 'Noções de Direito Constitucional', curto: 'Constitucional', cor: '#be123c',
      capa: { grad: ['#e11d48', '#9f1239'], icone: 'fa-landmark' },
      questoes: 10, pontosPorQuestao: 1,     // prova 2022: itens 21 a 30
      linhas: [
        '1 1. Direitos e garantias fundamentais: direitos e deveres individuais e coletivos; direito à vida, à liberdade, à igualdade, à segurança e à propriedade; direitos sociais; nacionalidade; cidadania; garantias constitucionais individuais; garantias dos direitos coletivos, sociais e políticos.',
        '1 2. Administração pública (artigos de 37 a 41, capítulo VII, Constituição Federal de 1988).'
      ]
    },
    {
      id: 'administrativo', nome: 'Noções de Direito Administrativo', curto: 'Administrativo', cor: '#7e22ce',
      capa: { grad: ['#a855f7', '#6b21a8'], icone: 'fa-building-columns' },
      questoes: 10, pontosPorQuestao: 1,     // prova 2022: itens 31 a 40
      linhas: [
        '1 1. Estado, governo e administração pública: conceitos, elementos, poderes e organização; natureza, fins e princípios.',
        '1 2. Direito administrativo: conceito, fontes e princípios.',
        '1 3. Organização administrativa da União; administração direta e indireta.',
        '1 4. Agentes públicos: espécies e classificação; poderes, deveres e prerrogativas; cargo, emprego e função públicos; Regime Jurídico Único (Lei nº 8.112/1990 e suas alterações): provimento, vacância, remoção, redistribuição e substituição; direitos e vantagens; regime disciplinar; responsabilidade civil, criminal e administrativa.',
        '1 5. Poderes administrativos: poder hierárquico; poder disciplinar; poder regulamentar; poder de polícia; uso e abuso do poder.',
        '1 6. Ato administrativo: validade, eficácia; atributos; extinção, desfazimento e sanatória; classificação, espécies e exteriorização; vinculação e discricionariedade.',
        '1 7. Serviços públicos: conceito, classificação, regulamentação e controle; forma, meios e requisitos; delegação: concessão, permissão, autorização.',
        '1 8. Controle e responsabilização da administração: controle administrativo; controle judicial; controle legislativo; responsabilidade civil do Estado. Lei nº 8.429/1992 e suas alterações.',
        '1 9. Lei nº 9.784/1999 (Lei do Processo Administrativo).'
      ]
    },
    {
      id: 'informatica', nome: 'Noções de Informática', curto: 'Informática', cor: '#0369a1',
      capa: { grad: ['#0ea5e9', '#0369a1'], icone: 'fa-laptop-code' },
      questoes: 5, pontosPorQuestao: 1,      // prova 2022: itens 41 a 45
      linhas: [
        '1 1. Conceitos de Internet e intranet.',
        '1 2. Conceitos básicos e modos de utilização de tecnologias, ferramentas, aplicativos e procedimentos de informática.',
        '1 3. Conceitos e modos de utilização de aplicativos para a edição de textos, planilhas e apresentações com a suíte de escritório LibreOffice.',
        '1 4. Conceitos e modos de utilização de sistemas operacionais Windows 7 e 10.',
        '1 5. Noções básicas de ferramentas e aplicativos de navegação e correio eletrônico.',
        '1 6. Noções básicas de segurança e proteção: vírus, worms e derivados.'
      ]
    },
    {
      id: 'raciocinio', nome: 'Raciocínio Lógico-Matemático', curto: 'Raciocínio', cor: '#4d7c0f',
      capa: { grad: ['#65a30d', '#166534'], icone: 'fa-square-root-variable' },
      questoes: 5, pontosPorQuestao: 1,      // prova 2022: itens 46 a 50
      linhas: [
        '1 1. Conceitos básicos de raciocínio lógico: proposições; valores lógicos das proposições; sentenças abertas; número de linhas da tabela-verdade; conectivos; proposições simples; proposições compostas.',
        '1 2. Tautologia.',
        '1 3. Operação com conjuntos.',
        '1 4. Cálculos com porcentagens.'
      ]
    },
    {
      id: 'especificos', nome: 'Conhecimentos Específicos', curto: 'Específicos', cor: '#15803d',
      capa: { grad: ['#22c55e', '#14532d'], icone: 'fa-hand-holding-heart' },
      questoes: 70, pontosPorQuestao: 1,     // 70 itens de P2 (item 7.1 do edital); prova 2022: itens 51 a 120
      linhas: [
        '1 1. Seguridade Social.',
        '2 1.1. Origem e evolução legislativa no Brasil.',
        '2 1.2. Conceituação.',
        '2 1.3. Organização e princípios constitucionais.',
        '1 2. Legislação Previdenciária.',
        '2 2.1. Conteúdo, fontes, autonomia.',
        '2 2.2. Aplicação das normas previdenciárias.',
        '3 2.2.1. Vigência, hierarquia, interpretação e integração.',
        '1 3. Regime Geral de Previdência Social.',
        '2 3.1. Segurados obrigatórios.',
        '2 3.2. Filiação e inscrição.',
        '2 3.3. Conceito, características e abrangência: empregado, empregado doméstico, contribuinte individual, trabalhador avulso e segurado especial.',
        '2 3.4. Segurado facultativo: conceito, características, filiação e inscrição.',
        '2 3.5. Trabalhadores excluídos do Regime Geral.',
        '1 4. Empresa e empregador doméstico: conceito previdenciário.',
        '1 5. Financiamento da Seguridade Social.',
        '2 5.1. Receitas da União.',
        '2 5.2. Receitas das contribuições sociais: dos segurados, das empresas, do empregador doméstico, do produtor rural, do clube de futebol profissional, sobre a receita de concursos de prognósticos, receitas de outras fontes.',
        '2 5.3. Salário de contribuição.',
        '3 5.3.1. Conceito.',
        '3 5.3.2. Parcelas integrantes e parcelas não integrantes.',
        '3 5.3.3. Limites mínimo e máximo.',
        '3 5.3.4. Contribuições inferiores ao salário mínimo e complementação de contribuições.',
        '3 5.3.5. Reajustamento.',
        '2 5.4. Arrecadação e recolhimento das contribuições destinadas à seguridade social.',
        '3 5.4.1. Competência do INSS e da Secretaria da Receita Federal do Brasil.',
        '3 5.4.2. Obrigações da empresa e demais contribuintes.',
        '3 5.4.3. Prazo de recolhimento.',
        '3 5.4.4. Recolhimento fora do prazo: juros, multa e atualização monetária.',
        '1 6. Decadência e prescrição.',
        '1 7. Crimes contra a seguridade social.',
        '1 8. Recurso das decisões administrativas.',
        '1 9. Plano de Benefícios da Previdência Social: beneficiários, espécies de prestações, benefícios, disposições gerais e específicas, períodos de carência, salário de benefício, renda mensal do benefício, reajustamento do valor dos benefícios.',
        '1 10. Manutenção, perda e restabelecimento da qualidade de segurado.',
        '1 11. Serviços previdenciários.',
        '2 11.1. Serviço social.',
        '2 11.2. Reabilitação profissional.',
        '1 12. Benefícios decorrentes de legislações especiais.',
        '2 12.1. Pensão especial – Síndrome de Talidomida – Lei nº 7.070/1982 e suas alterações.',
        '2 12.2. Pensão especial dos seringueiros – Lei nº 7.986/1989 e suas alterações.',
        '2 12.3. Pensão especial de ex-combatente – Lei nº 8.059/1990.',
        '2 12.4. Pensão especial às vítimas de hemodiálise de Caruaru – Lei nº 9.422/1996.',
        '2 12.5. Pensão vitalícia às vítimas do Césio-137 – Lei nº 9.425/1996.',
        '2 12.6. Aposentadoria e pensão excepcional ao anistiado político – Lei nº 10.559/2002 e suas alterações.',
        '2 12.7. Pensão especial às pessoas atingidas pela hanseníase – Lei nº 11.520/2007.',
        '2 12.8. Pensão especial destinada a crianças com Síndrome Congênita do Zika Vírus – Lei nº 13.985/2020.',
        '1 13. Seguro-desemprego do pescador artesanal – Seguro-defeso – Lei nº 10.779/2003, Decreto nº 8.424/2015 e suas alterações.',
        '1 14. Lei Orgânica da Assistência Social – LOAS.',
        '2 14.1. Benefício de prestação continuada – BPC/LOAS.',
        '2 14.2. Auxílio-Inclusão.',
        '2 14.3. Lei nº 8.742/1993 e suas alterações.',
        '2 14.4. Lei nº 14.176/2021 e suas alterações.',
        '2 14.5. Decreto nº 6.214/2007.',
        '1 15. Regimes Próprios de Previdência Social (União, estados, Distrito Federal e municípios).',
        '2 15.1. Certidão de Tempo de Contribuição.',
        '2 15.2. Contagem recíproca.',
        '2 15.3. Compensação previdenciária.',
        '2 15.4. Lei nº 9.796/1999 e suas alterações.',
        '2 15.5. Decreto nº 10.188/2019 e suas alterações. (No edital, o subitem aparece com a mesma numeração 15.4; aqui ele recebeu 15.5 para não repetir o número.)',
        '1 16. Emenda Constitucional nº 103/2019.',
        '1 17. Lei Complementar nº 142/2013.',
        '1 18. Lei nº 8.212/1991 e suas alterações.',
        '1 19. Lei nº 8.213/1991 e suas alterações.',
        '1 20. Decreto nº 3.048/1999 e suas alterações.',
        '1 21. Instrução Normativa PRES/INSS nº 128/2022 (publicada no DOU de 29/3/2022, Edição 60, Seção 1, página 132).',
        '1 22. O servidor público como agente de desenvolvimento social.',
        '1 23. Saúde e qualidade de vida no serviço público.'
      ]
    }
  ],

  // Blocos da prova (item 7.1): P1 = conhecimentos básicos (50 itens); P2 = conhecimentos específicos (70 itens)
  blocos: [
    { id: 'p1', nome: 'P1 · Conhecimentos básicos', discs: ['portugues', 'etica', 'constitucional', 'administrativo', 'informatica', 'raciocinio'], minimoPontos: 10 },
    { id: 'p2', nome: 'P2 · Conhecimentos específicos', discs: ['especificos'], minimoPontos: 21 }
  ],

  // Eliminação (item 8.13.4): nota mínima em P1 (10), em P2 (21) e no conjunto das provas (36), em pontos.
  // Não há regra de "zerar área": só os três mínimos acima.
  eliminacao: {
    minimo: 0.30,
    minimoTotalPontos: 36,
    zerarElimina: false
  },

  // Plano estratégico: classificação dos tópicos pelo CRUZAMENTO do histórico Cebraspe (nível médio) com a prova de 2022. Ver analise/ e PLANO-TATICO.md.
  // Itens esperados por prova = itens da disciplina x (75% participação histórica + 25% participação em 2022).
  // P = 1,5 item ou mais por prova (estrela + peso alto); A = de 0,6 a 1,5 (estrela + peso médio); abaixo disso, sem marca.
  // O peso de cada DISCIPLINA vem do nível (0 a 4) informado pela cliente, somado ao peso da disciplina na prova (itens x pontos).
  // Gerado por analise/aplicar-no-edital.js: não edite à mão (rode o script).
  plano: {
    versao: 2,
    horasSemana: [0, 2, 2, 2, 2, 2, 2],
    itens: {
      portugues: { "1": "P", "2": "A", "5": "P", "7": "A", "8": "A", "11": "A" },
      etica: { "1": "P" },
      constitucional: { "1": "P", "2": "P" },
      administrativo: { "2": "A", "3": "A", "4": "P", "5": "A", "6": "A", "7": "A", "8": "A", "9": "A" },
      informatica: { "1": "A", "3": "A", "4": "A", "5": "A", "6": "A" },
      raciocinio: { "1": "P", "4": "A" },
      especificos: { "4": "A", "6": "A", "7": "A", "8": "A", "9": "P", "10": "A", "13": "P", "17": "P", "21": "P", "1.3": "P", "3.3": "P", "15.2": "P", "14.1": "P", "14.3": "P", "5.2": "P", "3.2": "A", "3.4": "A", "3.1": "A", "5.1": "A", "2.2.1": "A", "11.1": "P", "11.2": "P", "15.3": "A", "12.1": "A", "12.6": "A", "1.1": "A", "14.5": "A", "5.3.1": "P", "5.3.2": "P", "5.3.3": "P", "5.3.4": "P", "5.3.5": "P", "5.4.1": "P", "5.4.2": "P", "5.4.3": "P", "5.4.4": "P" }
    }
  },

  // Histórico de incidência da banca (referência). Cebraspe, itens de nível médio dentro do conteúdo do edital do INSS (planilhas do histórico) + prova de 2022.
  // "questoes" = itens do histórico no grupo; "esperado" = itens esperados por prova; "prova2022" = itens do grupo na prova de 2022.
  // Específico da banca e do cargo: não reaproveite em outro concurso.
  incidencia: {
    banca: 'Cebraspe',
    fonte: 'Histórico estatístico da banca (nível médio, certo/errado) nos tópicos do edital do INSS + prova de Técnico do Seguro Social de 2022',
    atualizadoEm: '2026-12-04',
    unidades: [
      { disc: "portugues", unidade: "Interpretação de textos, coesão, reescrita e clareza", itens: ["1"], questoes: 4792, faixa: "P", esperado: 7.03, prova2022: 5 },
      { disc: "portugues", unidade: "Classes de palavras (inclui \"se\", \"como\" e \"que\")", itens: ["5"], questoes: 733, faixa: "P", esperado: 1.88, prova2022: 4 },
      { disc: "portugues", unidade: "Pontuação", itens: ["8"], questoes: 577, faixa: "A", esperado: 0.95, prova2022: 1 },
      { disc: "portugues", unidade: "Significação das palavras (semântica)", itens: ["11"], questoes: 512, faixa: "A", esperado: 0.87, prova2022: 1 },
      { disc: "portugues", unidade: "Sintaxe, vozes e colocação pronominal", itens: ["7"], questoes: 532, faixa: "A", esperado: 0.64, prova2022: 0 },
      { disc: "portugues", unidade: "Tipologia e gênero textual", itens: ["2"], questoes: 300, faixa: "A", esperado: 0.61, prova2022: 1 },
      { disc: "etica", unidade: "Código de Ética (Decreto 1.171/1994) e Sistema de Gestão da Ética (Decreto 6.029/2007)", itens: ["1"], questoes: 323, faixa: "P", esperado: 6, prova2022: 6 },
      { disc: "constitucional", unidade: "Direitos e garantias fundamentais (arts. 5º a 17)", itens: ["1"], questoes: 722, faixa: "P", esperado: 7.68, prova2022: 6 },
      { disc: "constitucional", unidade: "Administração pública (arts. 37 a 41)", itens: ["2"], questoes: 154, faixa: "P", esperado: 2.32, prova2022: 4 },
      { disc: "administrativo", unidade: "Agentes públicos e Lei 8.112/1990", itens: ["4"], questoes: 661, faixa: "P", esperado: 2.53, prova2022: 1 },
      { disc: "administrativo", unidade: "Organização administrativa", itens: ["3"], questoes: 326, faixa: "A", esperado: 1.37, prova2022: 1 },
      { disc: "administrativo", unidade: "Controle e responsabilidade civil do Estado", itens: ["8"], questoes: 234, faixa: "A", esperado: 1.31, prova2022: 2 },
      { disc: "administrativo", unidade: "Atos administrativos", itens: ["6"], questoes: 301, faixa: "A", esperado: 1.29, prova2022: 1 },
      { disc: "administrativo", unidade: "Poderes administrativos", itens: ["5"], questoes: 201, faixa: "A", esperado: 0.94, prova2022: 1 },
      { disc: "administrativo", unidade: "Lei 9.784/1999", itens: ["9"], questoes: 189, faixa: "A", esperado: 0.9, prova2022: 1 },
      { disc: "administrativo", unidade: "Conceito, fontes e princípios", itens: ["2"], questoes: 147, faixa: "A", esperado: 0.76, prova2022: 1 },
      { disc: "administrativo", unidade: "Serviços públicos", itens: ["7"], questoes: 118, faixa: "A", esperado: 0.66, prova2022: 1 },
      { disc: "informatica", unidade: "Editores de texto, planilhas e apresentações", itens: ["3"], questoes: 85, faixa: "A", esperado: 1.33, prova2022: 1 },
      { disc: "informatica", unidade: "Segurança da informação", itens: ["6"], questoes: 69, faixa: "A", esperado: 1.12, prova2022: 1 },
      { disc: "informatica", unidade: "Sistemas operacionais (Windows)", itens: ["4"], questoes: 55, faixa: "A", esperado: 0.95, prova2022: 1 },
      { disc: "informatica", unidade: "Navegação e correio eletrônico", itens: ["5"], questoes: 44, faixa: "A", esperado: 0.81, prova2022: 1 },
      { disc: "informatica", unidade: "Internet, intranet e redes", itens: ["1"], questoes: 31, faixa: "A", esperado: 0.64, prova2022: 1 },
      { disc: "raciocinio", unidade: "Lógica proposicional (tabela-verdade, equivalências, argumentação)", itens: ["1"], questoes: 382, faixa: "P", esperado: 2.96, prova2022: 2 },
      { disc: "raciocinio", unidade: "Porcentagem", itens: ["4"], questoes: 167, faixa: "A", esperado: 1.32, prova2022: 1 },
      { disc: "especificos", unidade: "Plano de Benefícios (aposentadorias, auxílios, pensão, salário-maternidade etc.)", itens: ["9"], questoes: 305, faixa: "P", esperado: 21.63, prova2022: 3 },
      { disc: "especificos", unidade: "Princípios e organização da Seguridade Social", itens: ["1.3"], questoes: 45, faixa: "P", esperado: 4.83, prova2022: 7 },
      { disc: "especificos", unidade: "IN PRES/INSS 128/2022", itens: ["21"], questoes: 56, faixa: "P", esperado: 4.58, prova2022: 3 },
      { disc: "especificos", unidade: "Segurados: empregado, doméstico, contribuinte individual, avulso e especial", itens: ["3.3"], questoes: 40, faixa: "P", esperado: 2.99, prova2022: 1 },
      { disc: "especificos", unidade: "LC 142/2013 (aposentadoria da pessoa com deficiência)", itens: ["17"], questoes: 21, faixa: "P", esperado: 2.69, prova2022: 5 },
      { disc: "especificos", unidade: "Contagem recíproca e RPPS", itens: ["15.2"], questoes: 35, faixa: "P", esperado: 2.65, prova2022: 1 },
      { disc: "especificos", unidade: "BPC", itens: ["14.1"], questoes: 18, faixa: "P", esperado: 1.98, prova2022: 3 },
      { disc: "especificos", unidade: "LOAS (Lei 8.742/1993)", itens: ["14.3"], questoes: 21, faixa: "P", esperado: 1.94, prova2022: 2 },
      { disc: "especificos", unidade: "Seguro-desemprego do pescador artesanal (defeso)", itens: ["13"], questoes: 9, faixa: "P", esperado: 1.87, prova2022: 5 },
      { disc: "especificos", unidade: "Receitas das contribuições sociais", itens: ["5.2"], questoes: 9, faixa: "P", esperado: 1.62, prova2022: 4 },
      { disc: "especificos", unidade: "Decadência e prescrição", itens: ["6"], questoes: 16, faixa: "A", esperado: 1.35, prova2022: 1 },
      { disc: "especificos", unidade: "Filiação e inscrição", itens: ["3.2"], questoes: 16, faixa: "A", esperado: 1.35, prova2022: 1 },
      { disc: "especificos", unidade: "Crimes contra a seguridade social", itens: ["7"], questoes: 12, faixa: "A", esperado: 1.32, prova2022: 2 },
      { disc: "especificos", unidade: "Empresa e empregador doméstico", itens: ["4"], questoes: 8, faixa: "A", esperado: 1.3, prova2022: 3 },
      { disc: "especificos", unidade: "Segurado facultativo: conceito, características, filiação e inscrição", itens: ["3.4"], questoes: 10, faixa: "A", esperado: 1.18, prova2022: 2 },
      { disc: "especificos", unidade: "Manutenção, perda e restabelecimento da qualidade de segurado", itens: ["10"], questoes: 13, faixa: "A", esperado: 1.14, prova2022: 1 },
      { disc: "especificos", unidade: "Segurados obrigatórios", itens: ["3.1"], questoes: 6, faixa: "A", esperado: 0.91, prova2022: 2 },
      { disc: "especificos", unidade: "Recurso das decisões administrativas", itens: ["8"], questoes: 9, faixa: "A", esperado: 0.87, prova2022: 1 },
      { disc: "especificos", unidade: "Receitas da União", itens: ["5.1"], questoes: 12, faixa: "A", esperado: 0.82, prova2022: 0 },
      { disc: "especificos", unidade: "Vigência, hierarquia, interpretação e integração", itens: ["2.2.1"], questoes: 4, faixa: "A", esperado: 0.77, prova2022: 2 },
      { disc: "especificos", unidade: "Serviço social", itens: ["11.1","11.2"], questoes: 15, faixa: "P", esperado: 1.53, prova2022: 2 },
      { disc: "especificos", unidade: "Compensação previdenciária", itens: ["15.3"], questoes: 0, faixa: "A", esperado: 0.75, prova2022: 3 },
      { disc: "especificos", unidade: "Pensão especial – Síndrome de Talidomida – Lei nº 7.070/1982 e suas alterações", itens: ["12.1"], questoes: 7, faixa: "A", esperado: 0.73, prova2022: 1 },
      { disc: "especificos", unidade: "Aposentadoria e pensão excepcional ao anistiado político – Lei nº 10.559/2002 e suas alter", itens: ["12.6"], questoes: 6, faixa: "A", esperado: 0.66, prova2022: 1 },
      { disc: "especificos", unidade: "Origem e evolução legislativa no Brasil", itens: ["1.1"], questoes: 9, faixa: "A", esperado: 0.62, prova2022: 0 },
      { disc: "especificos", unidade: "Decreto nº 6.214/2007", itens: ["14.5"], questoes: 9, faixa: "A", esperado: 0.62, prova2022: 0 },
      { disc: "especificos", unidade: "Salário de contribuição", itens: ["5.3.1","5.3.2","5.3.3","5.3.4","5.3.5"], questoes: 21, faixa: "P", esperado: 2.69, prova2022: 5 },
      { disc: "especificos", unidade: "Arrecadação e recolhimento", itens: ["5.4.1","5.4.2","5.4.3","5.4.4"], questoes: 15, faixa: "P", esperado: 1.78, prova2022: 3 }
    ]
  },

  // Plano tático: fases por dias antes da prova (as datas seguem a data da prova). Detalhes e justificativas: PLANO-TATICO.md e analise/RELATORIO-HISTORICO.md.
  planoTatico: {
    titulo: 'Plano tático até a prova',
    fases: [
      { nome: 'Fase 1 · Base de alto rendimento', deDiasAntes: 125, ateDiasAntes: 78,
        foco: 'Primeira passada nos 28 tópicos de prioridade máxima (P): são 69% dos itens esperados da prova.',
        tarefas: [
          'Específicos, bloco 1: Plano de Benefícios (tópico 9), nesta ordem: acidente de trabalho, aposentadoria programada, aposentadoria especial, pensão por morte, incapacidade permanente, auxílio por incapacidade temporária, carência, auxílio-acidente.',
          'Específicos, bloco 2: financiamento e custeio (5.2, 5.3 e 5.4), princípios da Seguridade (1.3) e os segurados obrigatórios (3.3).',
          'Específicos, bloco 3: normas e programas mais cobrados: IN PRES/INSS 128/2022 (21), LC 142/2013 (17), BPC/LOAS (14.1 e 14.3), seguro-defeso (13), contagem recíproca (15.2) e serviço social e reabilitação (11).',
          'Ética: os decretos 1.171/1994 e 6.029/2007 inteiros. São 6 itens com retorno rápido.',
          'Constitucional: direitos e garantias fundamentais (art. 5º) e Administração Pública (arts. 37 a 41).',
          'Administrativo: agentes públicos e Lei 8.112/1990 (provimento e regime disciplinar). Português: interpretação de textos e classes de palavras. Raciocínio: lógica proposicional.',
          'Meta da fase: terminar a primeira passada nos tópicos P e lançar os erros no Caderno de Erros.'
        ] },
      { nome: 'Fase 2 · Cobertura e segunda passada', deDiasAntes: 77, ateDiasAntes: 36,
        foco: 'Cobrir os 32 tópicos de prioridade A (26% dos itens esperados) e voltar aos P com questões.',
        tarefas: [
          'Específicos: demais segurados (3.1, 3.2, 3.4), empresa (4), decadência e prescrição (6), crimes (7), recursos (8), qualidade de segurado (10), receitas da União (5.1), vigência das normas (2.2.1), compensação previdenciária (15.3), pensões especiais (12.1 e 12.6), origem da Seguridade (1.1) e Decreto 6.214/2007 (14.5).',
          'Administrativo: organização administrativa, controle e responsabilidade civil, atos, poderes, Lei 9.784/1999, princípios e serviços públicos.',
          'Informática: editores, segurança, Windows, navegação e internet. Raciocínio: porcentagem.',
          'Português: pontuação, significação das palavras, sintaxe, tipologia e (se sobrar tempo) concordância e redação oficial.',
          'Tópicos sem marca (EC 103/2019, crase, ortografia, tautologia, conjuntos e demais pensões especiais): leitura rápida. A EC 103/2019 caiu em 2 itens em 2022.',
          'Segunda passada nos tópicos P, só com questões, e revisões agendadas pelo app.'
        ] },
      { nome: 'Fase 3 · Simulados e correção', deDiasAntes: 35, ateDiasAntes: 8,
        foco: 'Treinar a prova inteira e corrigir o que o simulado mostrar.',
        tarefas: [
          'Um simulado completo por semana (120 itens, 3h30), no horário da prova, registrando certos e errados por disciplina.',
          'Depois de cada simulado: abrir "Depois do simulado", adequar o ciclo e lançar cada erro no Caderno de Erros com o motivo.',
          'Meta da semana = média das 3 últimas semanas. Se cair em alguma disciplina, reforce-a na semana seguinte.',
          'Treinar a regra do certo/errado: só marcar quando a chance de acerto passar de 50%.'
        ] },
      { nome: 'Fase 4 · Revisão final', deDiasAntes: 7, ateDiasAntes: 0,
        foco: 'Sem conteúdo novo: revisar, consolidar e descansar.',
        tarefas: [
          'Rever o Caderno de Erros, os tópicos P e as normas mais cobradas (IN 128/2022, LC 142/2013, decretos de ética).',
          'Dois simulados curtos para manter o ritmo: P1 (50 itens) e P2 (70 itens).',
          'Conferir as metas pessoais acima dos mínimos: P1 ≥ 10, P2 ≥ 21 e total ≥ 36 pontos líquidos.',
          'Nos 2 últimos dias, só revisão leve e sono em dia.'
        ] }
    ],
    regras: [
      'Cada item errado anula um certo: marque só quando a chance de acerto for maior que 50%; abaixo disso, deixe em branco.',
      'Os mínimos eliminatórios são P1 ≥ 10, P2 ≥ 21 e total ≥ 36 em pontos líquidos. Mire bem acima, para ter folga.',
      'São 3h30 para 120 itens (cerca de 1min45 por item). Reserve 20 minutos para conferir a folha de respostas.',
      'Específicos vale 58% da prova: comece por onde você rende mais e volte para o resto com o tempo que sobrar.',
      'Atenção a palavras absolutas nos itens ("sempre", "somente", "em hipótese alguma"): em lei seca costumam indicar item errado.'
    ],
    rotinaSemanal: [
      { dia: 'Segunda', foco: 'Específicos: teoria do bloco da semana.' },
      { dia: 'Terça', foco: 'Específicos: questões certo/errado do bloco e revisão do que errou.' },
      { dia: 'Quarta', foco: 'Português (interpretação e classes de palavras) e Ética.' },
      { dia: 'Quinta', foco: 'Direito Constitucional e Direito Administrativo.' },
      { dia: 'Sexta', foco: 'Informática e Raciocínio Lógico.' },
      { dia: 'Sábado', foco: 'Questões mistas ou simulado (a partir da Fase 3) e Caderno de Erros.' },
      { dia: 'Domingo', foco: 'Descanso. Se quiser, 30 minutos de revisão leve.' }
    ]
  },

  // Pontuação líquida (item 8.13.2): certo +1, errado −1, em branco ou dupla marcação 0. O simulado registra certos e errados.
  pontuacao: { erroDesconta: true },

  // Metas: sem "meta" fixa por disciplina, a meta semanal = média das últimas 3 semanas de simulados (nota líquida), sem acréscimo.
  metaSemanal: { semanas: 3, ganho: 0 },
  depoisSimulado: { regras: [] },

  // Frases: versículos de força, ânimo e inspiração (Almeida Revista e Atualizada, ARA)
  fraseHeroi: 'Tudo posso naquele que me fortalece. (Filipenses 4:13)',

  frases: [
    { texto: '"Não te mandei eu? Esforça-te e tem bom ânimo; não temas, nem te espantes, porque o Senhor teu Deus é contigo por onde quer que andares."', ref: 'Josué 1:9' },
    { texto: '"Mas os que esperam no Senhor renovarão as suas forças; subirão com asas como águias; correrão, e não se cansarão; caminharão, e não se fatigarão."', ref: 'Isaías 40:31' },
    { texto: '"Tudo posso naquele que me fortalece."', ref: 'Filipenses 4:13' },
    { texto: '"O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a força da minha vida; de quem me recearei?"', ref: 'Salmos 27:1' },
    { texto: '"Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento."', ref: 'Provérbios 3:5' },
    { texto: '"Tudo o que te vier à mão para fazer, faze-o conforme as tuas forças."', ref: 'Eclesiastes 9:10' },
    { texto: '"Consagra ao Senhor as tuas obras, e os teus projetos serão estabelecidos."', ref: 'Provérbios 16:3' },
    { texto: '"Tudo o que fizerdes, fazei-o de todo o coração, como ao Senhor e não aos homens."', ref: 'Colossenses 3:23' },
    { texto: '"E não nos cansemos de fazer o bem; porque a seu tempo ceifaremos, se não formos remissos."', ref: 'Gálatas 6:9' },
    { texto: '"Porque Deus não nos deu o espírito de temor, mas de poder, de amor e de moderação."', ref: '2 Timóteo 1:7' },
    { texto: '"Entrega o teu caminho ao Senhor, confia nele, e ele tudo fará."', ref: 'Salmos 37:5' },
    { texto: '"Se algum de vós tem falta de sabedoria, peça-a a Deus, que a todos dá liberalmente e o não lança em rosto; e ser-lhe-á dada."', ref: 'Tiago 1:5' },
    { texto: '"Porque o Senhor dá a sabedoria; da sua boca vem o conhecimento e o entendimento."', ref: 'Provérbios 2:6' },
    { texto: '"Lâmpada para os meus pés é a tua palavra e luz, para o meu caminho."', ref: 'Salmos 119:105' },
    { texto: '"Ora, sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus."', ref: 'Romanos 8:28' },
    { texto: '"Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz, e não de mal, para vos dar o fim que esperais."', ref: 'Jeremias 29:11' },
    { texto: '"Vinde a mim, todos os que estais cansados e sobrecarregados, e eu vos aliviarei."', ref: 'Mateus 11:28' },
    { texto: '"Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, e te ajudo, e te sustento com a minha destra fiel."', ref: 'Isaías 41:10' },
    { texto: '"Portanto, meus amados irmãos, sede firmes e inabaláveis, sempre abundantes na obra do Senhor."', ref: '1 Coríntios 15:58' },
    { texto: '"Deus é o nosso refúgio e fortaleza, socorro bem presente nas tribulações."', ref: 'Salmos 46:1' },
    { texto: '"O princípio da sabedoria é: adquire a sabedoria; sim, com tudo o que possuis, adquire o entendimento."', ref: 'Provérbios 4:7' },
    { texto: '"Levanto os meus olhos para os montes; de onde me vem o socorro? O meu socorro vem do Senhor, que fez os céus e a terra."', ref: 'Salmos 121:1-2' },
    { texto: '"Não andeis ansiosos por coisa alguma; mas em tudo, pela oração e súplicas, com ações de graças, apresentai os vossos pedidos a Deus."', ref: 'Filipenses 4:6' },
    { texto: '"Tu conservarás em perfeita paz aquele cujo propósito está firme em ti, porque em ti confia."', ref: 'Isaías 26:3' }
  ],

  // Imagens (caminhos relativos ao index.html). Todas enviadas pela cliente.
  imagens: {
    perfil: 'img/logo-inss.jpg', perfilTipo: 'logo',          // logotipo do INSS na barra lateral
    banner: 'img/banner-lateral.jpg', veuBanner: 0.12,           // fundo azul da barra lateral (harmonia com o logotipo)
    fundoCabecalho: 'img/bandeiras-inss.jpg', veuCabecalho: 0.72, // foto das bandeiras no herói
    mural: ['img/familia-1.jpg', 'img/familia-2.jpg', 'img/familia-3.jpg', 'img/familia-4.jpg']   // Minha Força & Inspiração
  }
};

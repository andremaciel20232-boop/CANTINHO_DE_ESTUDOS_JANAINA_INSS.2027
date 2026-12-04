#!/usr/bin/env node
// Reescreve, em editais/inss-tecnico-seguro-social.js, os blocos "plano" e "incidencia" a partir de analise/calcular-prioridades.js.
//   node analise/aplicar-no-edital.js
'use strict';
const fs = require('fs'), path = require('path');
const S = require('./calcular-prioridades.js');
const arq = path.resolve(__dirname, '../editais/inss-tecnico-seguro-social.js');
let src = fs.readFileSync(arq, 'utf8');

const NOME = {
  portugues: { '1': 'Interpretação de textos, coesão, reescrita e clareza', '5': 'Classes de palavras (inclui "se", "como" e "que")', '7': 'Sintaxe, vozes e colocação pronominal', '8': 'Pontuação', '11': 'Significação das palavras (semântica)', '2': 'Tipologia e gênero textual', '9': 'Concordância', '12': 'Redação oficial (Manual de Redação)' },
  etica: { '1': 'Código de Ética (Decreto 1.171/1994) e Sistema de Gestão da Ética (Decreto 6.029/2007)' },
  constitucional: { '1': 'Direitos e garantias fundamentais (arts. 5º a 17)', '2': 'Administração pública (arts. 37 a 41)' },
  administrativo: { '4': 'Agentes públicos e Lei 8.112/1990', '3': 'Organização administrativa', '8': 'Controle e responsabilidade civil do Estado', '6': 'Atos administrativos', '5': 'Poderes administrativos', '9': 'Lei 9.784/1999', '2': 'Conceito, fontes e princípios', '7': 'Serviços públicos' },
  informatica: { '3': 'Editores de texto, planilhas e apresentações', '6': 'Segurança da informação', '4': 'Sistemas operacionais (Windows)', '5': 'Navegação e correio eletrônico', '1': 'Internet, intranet e redes' },
  raciocinio: { '1': 'Lógica proposicional (tabela-verdade, equivalências, argumentação)', '4': 'Porcentagem' },
  especificos: { '9': 'Plano de Benefícios (aposentadorias, auxílios, pensão, salário-maternidade etc.)', '1.3': 'Princípios e organização da Seguridade Social', '21': 'IN PRES/INSS 128/2022', '3.3': 'Segurados: empregado, doméstico, contribuinte individual, avulso e especial', '17': 'LC 142/2013 (aposentadoria da pessoa com deficiência)', '15.2': 'Contagem recíproca e RPPS', '14.1': 'BPC', '14.3': 'LOAS (Lei 8.742/1993)', '13': 'Seguro-desemprego do pescador artesanal (defeso)', '5.2': 'Receitas das contribuições sociais', '6': 'Decadência e prescrição', '3.2': 'Filiação e inscrição', '7': 'Crimes contra a seguridade social', '4': 'Empresa e empregador doméstico', '5.3': 'Salário de contribuição', '5.4': 'Arrecadação e recolhimento' }
};
const itens = {}, unidades = [];
for (const [id, d] of Object.entries(S.disciplinas)) {
  const marcados = d.topicos.filter(t => t.faixa); if (!marcados.length) continue;
  itens[id] = {}; const grupos = new Map();
  for (const t of marcados) { itens[id][t.topico] = t.faixa; (grupos.get(t.grupo) || grupos.set(t.grupo, []).get(t.grupo)).push(t); }
  for (const [g, ts] of grupos) unidades.push({ disc: id, unidade: (NOME[id] || {})[g] || ts[0].texto.replace(/\.$/, ''), itens: ts.map(t => t.topico), questoes: ts[0].historicoItens, faixa: ts[0].faixa, esperado: ts[0].esperadoGrupo, prova2022: ts[0].prova2022Itens });
}
const q = JSON.stringify, ordem = o => Object.entries(o).map(([k, v]) => `${q(k)}: ${q(v)}`).join(', ');
const planoTxt = `  // Plano estratégico: classificação dos tópicos pelo CRUZAMENTO do histórico Cebraspe (nível médio) com a prova de 2022. Ver analise/ e PLANO-TATICO.md.
  // Itens esperados por prova = itens da disciplina x (75% participação histórica + 25% participação em 2022).
  // P = 1,5 item ou mais por prova (estrela + peso alto); A = de 0,6 a 1,5 (estrela + peso médio); abaixo disso, sem marca.
  // O peso de cada DISCIPLINA vem do nível (0 a 4) informado pela cliente, somado ao peso da disciplina na prova (itens x pontos).
  // Gerado por analise/aplicar-no-edital.js: não edite à mão (rode o script).
  plano: {
    versao: 2,
    horasSemana: [0, 2, 2, 2, 2, 2, 2],
    itens: {
${Object.entries(itens).map(([id, o]) => `      ${id}: { ${ordem(o)} }`).join(',\n')}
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
${unidades.map(u => `      { disc: ${q(u.disc)}, unidade: ${q(u.unidade)}, itens: ${q(u.itens)}, questoes: ${u.questoes}, faixa: ${q(u.faixa)}, esperado: ${u.esperado}, prova2022: ${u.prova2022} }`).join(',\n')}
    ]
  },

`;
const a = src.indexOf('  // Plano estratégico:'), b = [src.indexOf('  // Plano tático:'), src.indexOf('  // Pontuação líquida (item 8.13.2)')].filter(x => x > 0)[0];   // o plano tático (fases) não é gerado: fica como está
if (a < 0 || b < 0) throw new Error('marcadores não achados');
fs.writeFileSync(arq, src.slice(0, a) + planoTxt + src.slice(b));
console.log('plano e incidência atualizados:', Object.values(itens).reduce((s, o) => s + Object.keys(o).length, 0), 'tópicos marcados;', unidades.length, 'unidades');

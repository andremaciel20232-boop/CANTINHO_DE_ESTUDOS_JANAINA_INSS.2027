#!/usr/bin/env node
// =====================================================================
// Cruza o histórico Cebraspe (nível médio) com a prova de 2022 e o edital do INSS e calcula, por tópico, os ITENS ESPERADOS por prova.
//   node analise/calcular-prioridades.js            -> imprime o resumo
//   node analise/calcular-prioridades.js --salvar   -> grava analise/prioridades.json
// Entrada: analise/mapeado.json (contagens do histórico já mapeadas aos tópicos do edital) e editais/inss-tecnico-seguro-social.js
//
// Método:
//   participação histórica  = itens do tópico / itens mapeados da disciplina (planilhas da banca, todos os cargos de nível médio)
//   participação em 2022    = itens do tópico na prova de 2022 / itens da disciplina em 2022
//   participação combinada  = 75% histórico + 25% prova de 2022   (o histórico é uma amostra enorme; 2022 é o certame mais recente e do mesmo cargo)
//                             Português: 60% histórico geral + 40% histórico do cargo (71 itens, já inclui 2022 provavelmente)
//   itens esperados         = itens da disciplina na prova x participação combinada
//   grupo que reúne vários tópicos finais (ex.: 5.3 = 5.3.1 a 5.3.5) divide o esperado por igual entre eles; a faixa vale para o grupo todo
//   faixa: P = 1,5 item ou mais por prova; A = de 0,6 a 1,5; sem marca = abaixo de 0,6
// =====================================================================
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const RAIZ = path.resolve(__dirname, '..');
// Pesos das fontes. Padrão: 75% histórico da banca + 25% prova de 2022. Português tem também o histórico do cargo (planilha própria, 71 itens,
// que provavelmente já contém a prova de 2022): 60% histórico geral + 40% histórico do cargo, sem somar a prova de 2022 de novo.
const PESOS = { padrao: { hist: 0.75, p22: 0.25 }, portugues: { hist: 0.60, cargo: 0.40 } };
const PESO_HIST = PESOS.padrao.hist, LIM_P = 1.5, LIM_A = 0.6;

const J = {}; J.window = J; vm.createContext(J);
for (const f of ['editais/padroes.js', 'editais/inss-tecnico-seguro-social.js']) vm.runInContext(fs.readFileSync(path.join(RAIZ, f), 'utf8'), J);
const cfg = J.EDITAIS['inss-tecnico-seguro-social'];
const M = JSON.parse(fs.readFileSync(path.join(__dirname, 'mapeado.json'), 'utf8')), H = M.historico, P22 = M.prova2022;

const soma = o => Object.values(o).reduce((a, b) => a + b, 0);
const folhasDe = d => { const ls = d.linhas.map(l => { const m = /^(\d) (\d+(?:\.\d+)*)\. (.*)$/.exec(l); return { num: m[2], texto: m[3] }; }); return ls.filter((x, i) => !(ls[i + 1] && ls[i + 1].num.startsWith(x.num + '.'))); };

const saida = { metodo: { pesos: PESOS, limiteP: LIM_P, limiteA: LIM_A }, disciplinas: {} };
for (const d of cfg.disciplinas) {
  const hist = Object.fromEntries(Object.entries(H[d.id]).filter(([k]) => !k.startsWith('_')));
  const red = d.id === 'portugues' ? H.portugues_redacao_oficial_12 : 0;           // item 12 do edital (planilha própria)
  const totalH = soma(hist) + red, tot22 = soma(P22[d.id]), W = PESOS[d.id] || PESOS.padrao, cargo = H[d.id + '_cargo'] || null, totC = cargo ? soma(cargo) : 0;
  const folhas = folhasDe(d), porGrupo = {};
  // cada grupo (chave de hist/P22) vale para os tópicos finais que começam por ele
  const chaves = new Set([...Object.keys(hist), ...Object.keys(P22[d.id]), ...(red ? ['12'] : [])]);
  const donos = {};   // folha -> grupo mais específico
  for (const f of folhas) { const c = [...chaves].filter(k => f.num === k || f.num.startsWith(k + '.')).sort((a, b) => b.length - a.length)[0]; if (c) (porGrupo[c] = porGrupo[c] || []).push(f.num); }
  const linhas = [];
  for (const g of chaves) {
    const h = (g === '12' && d.id === 'portugues') ? red : (hist[g] || 0), s22 = P22[d.id][g] || 0, sC = cargo ? (cargo[g] || 0) : 0;
    const pH = h / totalH, p22 = s22 / tot22, pC = totC ? sC / totC : 0, comb = W.hist * pH + (W.p22 || 0) * p22 + (W.cargo || 0) * pC, esperado = d.questoes * comb;
    const alvos = porGrupo[g] || [g];
    for (const n of alvos) {
      const f = folhas.find(x => x.num === n);
      linhas.push({ topico: n, texto: f ? f.texto.slice(0, 90) : '', grupo: g, historicoItens: h, historicoPct: +(pH * 100).toFixed(2), prova2022Itens: s22, prova2022Pct: +(p22 * 100).toFixed(1), cargoItens: sC, cargoPct: +(pC * 100).toFixed(1), combinadoPct: +(comb * 100).toFixed(2), esperadoGrupo: +esperado.toFixed(2), esperadoPorProva: +(esperado / alvos.length).toFixed(2), faixa: esperado >= LIM_P ? 'P' : esperado >= LIM_A ? 'A' : '' });
    }
  }
  linhas.sort((a, b) => b.esperadoPorProva - a.esperadoPorProva);
  saida.disciplinas[d.id] = { nome: d.nome, itensNaProva: d.questoes, historicoTotal: totalH, itensProva2022: tot22, topicos: linhas };
}
if (process.argv.includes('--salvar')) fs.writeFileSync(path.join(__dirname, 'prioridades.json'), JSON.stringify(saida, null, 1));
module.exports = saida;
if (require.main === module) {
  for (const [id, d] of Object.entries(saida.disciplinas)) {
    console.log(`\n== ${d.nome} (${d.itensNaProva} itens; histórico ${d.historicoTotal}; 2022: ${d.itensProva2022})`);
    d.topicos.filter(t => t.esperadoPorProva >= 0.2).forEach(t => console.log(`  ${t.faixa || '-'} ${t.topico.padEnd(7)} esp ${String(t.esperadoPorProva).padStart(5)}  hist ${String(t.historicoPct).padStart(6)}%  2022 ${String(t.prova2022Pct).padStart(5)}%  ${t.texto.slice(0, 55)}`));
  }
  const todos = Object.values(saida.disciplinas).flatMap(d => d.topicos);
  console.log('\nP:', todos.filter(t => t.faixa === 'P').length, 'A:', todos.filter(t => t.faixa === 'A').length, '| esperado total:', todos.reduce((a, t) => a + t.esperadoPorProva, 0).toFixed(1));
}

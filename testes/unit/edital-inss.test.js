'use strict';
// Confere a configuração do INSS (Técnico do Seguro Social, nível médio, Cebraspe) contra o edital de base (Edital nº 1 – INSS, de 12/09/2022).
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const A = require('../apoio.js');
const RAIZ = path.resolve(__dirname, '../..');
const ID = 'inss-tecnico-seguro-social';

const J = {}; J.window = J; J.globalThis = J; vm.createContext(J);
for (const f of ['editais/padroes.js', 'motor/validar-edital.js', `editais/${ID}.js`]) vm.runInContext(fs.readFileSync(path.join(RAIZ, f), 'utf8'), J);
const cfg = J.EDITAIS[ID];
const porId = id => cfg.disciplinas.find(d => d.id === id);

test('a configuração é válida e sem avisos', () => {
  assert.deepEqual(Array.from(J.MODELO_validarEdital(cfg, ID)), []);
  assert.deepEqual(Array.from(J.MODELO_avisosEdital(cfg)), []);
});

test('provas (item 8.3 e 7.1): 120 pontos; P1 com 50 itens e P2 com 70 itens', () => {
  const p1 = cfg.blocos[0].discs.reduce((a, id) => a + porId(id).questoes * porId(id).pontosPorQuestao, 0);
  const p2 = cfg.blocos[1].discs.reduce((a, id) => a + porId(id).questoes * porId(id).pontosPorQuestao, 0);
  assert.equal(p1, 50); assert.equal(p2, 70);
  assert.equal(p1 + p2, 120);
  assert.deepEqual(Array.from(cfg.blocos.map(b => b.discs.length)), [6, 1]);
});

test('mínimos de eliminação (item 8.13.4): P1 = 10, P2 = 21 e total = 36 pontos', () => {
  assert.equal(cfg.blocos[0].minimoPontos, 10);
  assert.equal(cfg.blocos[1].minimoPontos, 21);
  assert.equal(cfg.eliminacao.minimoTotalPontos, 36);
  assert.equal(cfg.eliminacao.zerarElimina, false);   // o edital não elimina por zerar uma área; só pelos três mínimos
});

test('itens por disciplina vêm da prova de 2022: 14 + 6 + 10 + 10 + 5 + 5 em P1 e 70 em P2', () => {
  const q = id => porId(id).questoes;
  assert.deepEqual([q('portugues'), q('etica'), q('constitucional'), q('administrativo'), q('informatica'), q('raciocinio'), q('especificos')], [14, 6, 10, 10, 5, 5, 70]);
});

test('plano e incidência estão em dia com a análise (rode analise/aplicar-no-edital.js se falhar)', () => {
  const S = require('../../analise/calcular-prioridades.js');
  const esperado = {};
  for (const [id, d] of Object.entries(S.disciplinas)) for (const t of d.topicos) if (t.faixa) (esperado[id] = esperado[id] || {})[t.topico] = t.faixa;
  assert.deepEqual(JSON.parse(JSON.stringify(cfg.plano.itens)), esperado);
  const daInc = {}; for (const u of cfg.incidencia.unidades) for (const n of u.itens) daInc[u.disc + '|' + n] = u.faixa;
  const doPlano = {}; for (const [d, m] of Object.entries(cfg.plano.itens)) for (const [n, f] of Object.entries(m)) doPlano[d + '|' + n] = f;
  assert.deepEqual(daInc, doPlano);
});

test('análise: 120 itens esperados por prova; P concentra 69%; tópicos P incluem Plano de Benefícios e os decretos de ética', () => {
  const S = require('../../analise/calcular-prioridades.js'), todos = Object.values(S.disciplinas).flatMap(d => d.topicos);
  const soma = f => todos.filter(f).reduce((a, t) => a + t.esperadoPorProva, 0);
  assert.ok(Math.abs(soma(() => true) - 120) < 0.5);
  assert.ok(soma(t => t.faixa === 'P') / 120 > 0.65 && soma(t => t.faixa === 'P') / 120 < 0.75);
  assert.equal(cfg.plano.itens.especificos['9'], 'P'); assert.equal(cfg.plano.itens.etica['1'], 'P');
  assert.ok(Object.values(cfg.plano.itens).reduce((a, o) => a + Object.keys(o).length, 0) >= 50);
});

test('plano tático: 4 fases em sequência até a prova, regras e rotina', () => {
  const T = cfg.planoTatico;
  assert.equal(T.fases.length, 4);
  assert.deepEqual(Array.from(T.fases.map(f => [f.deDiasAntes, f.ateDiasAntes])), [[125, 78], [77, 36], [35, 8], [7, 0]]);
  assert.ok(T.regras.some(r => /anula um certo/.test(r))); assert.equal(T.rotinaSemanal.length, 7);
  assert.ok(T.fases.every(f => f.tarefas.length >= 4));
});

test('conteúdo de P1 (item 14.2.2): Português 12, Ética 1, Constitucional 2, Administrativo 9, Informática 6, Raciocínio 4', () => {
  const topos = id => porId(id).linhas.filter(l => /^1 /.test(l)).length;
  assert.equal(topos('portugues'), 12); assert.equal(topos('etica'), 1); assert.equal(topos('constitucional'), 2);
  assert.equal(topos('administrativo'), 9); assert.equal(topos('informatica'), 6); assert.equal(topos('raciocinio'), 4);
});

test('conteúdo de P2 (item 14.2.3): 23 tópicos principais, numerados 1 a 23', () => {
  const principais = Array.from(porId('especificos').linhas.filter(l => /^1 /.test(l)).map(l => Number(/^1 (\d+)\./.exec(l)[1])));
  assert.deepEqual(principais, Array.from({ length: 23 }, (_, i) => i + 1));
});

test('data da prova provisória: ~4 meses, com selo até a data oficial ser informada', () => {
  assert.equal(cfg.dataProvaPadrao, '2027-04-04'); assert.equal(cfg.dataProvisoria, true);
  assert.equal(cfg.saudacao, 'Janaina');
  assert.deepEqual(JSON.parse(JSON.stringify(cfg.metaSemanal)), { semanas: 3, ganho: 0 });   // média pura das 3 últimas semanas
  assert.equal(cfg.pontuacao.erroDesconta, true);
  assert.ok(cfg.disciplinas.every(d => d.meta === undefined));
});

test('frases: versículos de força, ânimo e inspiração, cada um com referência', () => {
  assert.ok(cfg.frases.length >= 20);
  assert.ok(cfg.frases.every(f => /^"/.test(f.texto) && /\d/.test(f.ref) && f.ref.length > 3));
  assert.match(cfg.fraseHeroi, /Filipenses 4:13/);
});

test('imagens: as 6 enviadas existem, são JPEG sem metadados de câmera (EXIF) e estão citadas', () => {
  const arqs = [cfg.imagens.perfil, cfg.imagens.banner, cfg.imagens.fundoCabecalho, ...cfg.imagens.mural];
  assert.equal(arqs.length, 7);
  for (const a of arqs) {
    const buf = fs.readFileSync(path.join(RAIZ, a));
    assert.ok(buf.length > 1000, a);
    assert.ok(!buf.includes(Buffer.from('Exif\0\0')), a + ' tem EXIF');
  }
  assert.equal(cfg.imagens.perfilTipo, 'logo');
});

let T;
before(async () => { T = await A.iniciarTeste(); });
after(async () => { await T.fim(); });

test('a central abre com o nome da cliente, a data provisória e sem erros', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID, altura: 900 });
  try {
    assert.equal(await r.pagina.locator('#hr-ola').textContent(), 'Olá, Janaina.');
    assert.equal(await r.pagina.locator('#lat-titulo').textContent(), 'Cantinho de Estudos');
    assert.match(await r.pagina.locator('#hr-prova-txt').textContent(), /04\/04\/2027 · provisória/);
    assert.equal(await r.pagina.locator('#hr-frase').textContent(), cfg.fraseHeroi);
    assert.equal(await r.pagina.locator('#hr-dica, #hr-prova-dica').first().isVisible(), false);
    assert.equal(await r.pagina.evaluate(() => document.getElementById('hr-prova-dica').hidden), false);
    assert.deepEqual(r.erros, []); assert.deepEqual(r.falhas, []);
    assert.match(await r.pagina.locator('#hr-topicos').textContent(), /0 de 101 tópicos/);
  } finally { await r.fechar(); }
});

test('salvar a data oficial tira o selo "provisória"', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID });
  try {
    await r.pagina.evaluate(() => { document.getElementById('hr-prova-in').value = '2027-05-16'; salvarDataProva({ preventDefault() {} }); });
    assert.match(await r.pagina.locator('#hr-prova-txt').textContent(), /16\/05\/2027/);
    assert.doesNotMatch(await r.pagina.locator('#hr-prova-txt').textContent(), /provisória/);
  } finally { await r.fechar(); }
});

test('alerta de eliminação mostra os três mínimos em pontos', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID });
  try {
    await r.pagina.evaluate(() => { simulados.push({ id: 'a', rotulo: 'S1', data: '2026-11-30', acertos: {} }); salvarTudo(); });
    await r.pagina.locator('#el-chave').click();
    const txt = await r.pagina.locator('#el-corpo').innerText();
    assert.match(txt, /[Mm]ínimo 10 de 50 pts/); assert.match(txt, /[Mm]ínimo 21 de 70 pts/); assert.match(txt, /[Mm]ínimo 36 de 120 pts/);
    assert.doesNotMatch(txt, /zerad/i);
  } finally { await r.fechar(); }
});

test('Edital Verticalizado: 101 linhas, na ordem da configuração', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID, altura: 900 });
  try {
    await r.pagina.evaluate(() => { navigate('edital'); expandirTodosEdital(); });
    const n = await r.pagina.evaluate(() => { let t = 0; meusDados.forEach(d => percorrerNos(d.topicos, () => t++)); return t; });
    assert.equal(n, 101);
    assert.deepEqual(r.erros, []);
  } finally { await r.fechar(); }
});

test('plano: os níveis de 0 a 4 + a incidência de 2022 marcam os tópicos da análise, e o Montar ciclo dá mais horas a P2 (70 dos 120 itens)', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID });
  try {
    r.pagina.on('dialog', d => d.accept());
    await r.pagina.locator('#ci-abrir').click();
    // nível 1 em tudo (peso alto) para isolar o efeito do peso da prova (itens x pontos)
    for (const d of ['portugues', 'etica', 'constitucional', 'administrativo', 'informatica', 'raciocinio', 'especificos']) await r.pagina.locator(`input[name="nv-${d}"][value="1"]`).check({ force: true });
    await Promise.all([r.pagina.waitForEvent('download'), r.pagina.locator('#plano-aplicar').click()]);
    await r.pagina.waitForFunction(() => planoAplicado);
    const e = await r.pagina.evaluate(() => {
      let est = 0, altos = 0; meusDados.forEach(d => percorrerNos(d.topicos, n => { if (n.estrela) est++; if (n.estrela && n.peso === 'alto') altos++; }));
      const R = mcCalcular(), horas = Object.fromEntries(R.discs.map((d, i) => [d.id, R.horas[i]]));
      return { est, altos, horas, H: R.H };
    });
    const marcados = Object.values(cfg.plano.itens).reduce((a, o) => a + Object.keys(o).length, 0);
    assert.equal(e.est, marcados);
    assert.ok(e.altos >= 20 && e.altos < marcados);
    const total = Object.values(e.horas).reduce((a, b) => a + b, 0);
    assert.ok(e.horas.especificos / total > 0.4, `P2 deveria receber a maior parte das horas (recebeu ${(e.horas.especificos / total * 100).toFixed(0)}%)`);
    assert.ok(e.horas.especificos > e.horas.portugues);
    assert.deepEqual(r.erros, []);
  } finally { await r.fechar(); }
});

test('pontuação líquida no INSS: simulado com certos e errados, mínimos conferidos em pontos líquidos', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID, altura: 900 });
  try {
    await r.pagina.locator('#sm-novo').click();
    assert.equal(await r.pagina.locator('#sm-form [data-sme]').count(), 7);
    // P1: português 14 (10 certos, 2 errados = 8), ética 6 (4/1 = 3), constitucional 10 (6/2 = 4), administrativo 10 (5/3 = 2), informática 5 (3/1 = 2), raciocínio 5 (2/2 = 0) -> 19
    const dados = { portugues: [10, 2], etica: [4, 1], constitucional: [6, 2], administrativo: [5, 3], informatica: [3, 1], raciocinio: [2, 2], especificos: [40, 25] };   // P2: 40 - 25 = 15
    for (const [id, [c, e]] of Object.entries(dados)) { await r.pagina.fill(`[data-sm="${id}"]`, String(c)); await r.pagina.fill(`[data-sme="${id}"]`, String(e)); }
    await r.pagina.locator('#sm-form button[type=submit]').click();
    const R = await r.pagina.evaluate(() => { const x = calcularEliminacao(), s = resumoSimulado(simulados[0]); return { p1: [x.blocos[0].minimo, x.blocos[0].status, x.blocos[0].pct * x.blocos[0].pontos], p2: [x.blocos[1].minimo, x.blocos[1].status, x.blocos[1].pct * x.blocos[1].pontos], tot: [x.total.minimo, x.total.status], liquido: s.total }; });
    assert.equal(R.p1[0], 10); assert.equal(R.p1[1], 'ok'); assert.ok(Math.abs(R.p1[2] - 19) < 1e-9);   // 19 >= 10
    assert.equal(R.p2[0], 21); assert.equal(R.p2[1], 'abaixo');                                         // 15 < 21: eliminaria
    assert.equal(R.tot[0], 36); assert.equal(R.tot[1], 'abaixo');                                        // 34 < 36
    assert.equal(R.liquido, 34);
    assert.deepEqual(r.erros, []);
  } finally { await r.fechar(); }
});

test('plano tático no Painel: mostra a fase do dia e as datas a partir da data da prova', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID, altura: 900 });   // relógio de teste: 01/12/2026; prova provisória em 04/04/2027 = 124 dias
  try {
    assert.equal(await r.pagina.locator('#pt').isVisible(), true);
    assert.equal(await r.pagina.locator('#pt-sub').textContent(), 'Fase 1 de 4 · 124 dias para a prova');
    const txt = await r.pagina.locator('#pt-corpo').innerText();
    assert.match(txt, /Fase 1 · Base de alto rendimento/); assert.match(txt, /30\/11 a 16\/01/); assert.match(txt, /Plano de Benefícios/);
    assert.match(txt, /Próxima fase: Fase 2 · Cobertura e segunda passada em 47 dias/);
    assert.match(txt, /A data da prova é provisória/);
    assert.deepEqual(r.erros, []);
  } finally { await r.fechar(); }
});

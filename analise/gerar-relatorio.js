#!/usr/bin/env node
// Gera analise/RELATORIO-HISTORICO.md (tabelas calculadas por analise/calcular-prioridades.js + texto de interpretação).
'use strict';
const fs = require('fs'), path = require('path');
const S = require('./calcular-prioridades.js'), M = require('./mapeado.json'), D = M.historico.detalhes;
const pct = (a, b) => (b ? (a / b * 100).toFixed(1) : '0.0').replace('.', ',') + '%';
const num = x => String(x).replace('.', ',');
const linhasDe = (id, n = 8) => S.disciplinas[id].topicos.filter(t => t.esperadoPorProva >= 0.3).slice(0, n)
  .map(t => `| ${t.faixa || '·'} | ${t.topico} | ${t.texto.replace(/\|/g, '/').slice(0, 70)} | ${num(t.esperadoPorProva)} | ${num(t.historicoPct)}% | ${num(t.prova2022Pct)}% |`).join('\n');
const tabela = (id, n) => `| Faixa | Tópico | Assunto | Itens esperados | Histórico | Prova 2022 |\n|---|---|---|---:|---:|---:|\n${linhasDe(id, n)}`;
const top = (obj, n = 6, total) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${k} (${v}${total ? ', ' + pct(v, total) : ''})`).join('; ');
const todos = Object.values(S.disciplinas).flatMap(d => d.topicos);
const soma = f => todos.filter(f).reduce((a, t) => a + t.esperadoPorProva, 0);
const nP = todos.filter(t => t.faixa === 'P').length, nA = todos.filter(t => t.faixa === 'A').length;
const d9 = D.especificos_9_beneficios, tot9 = Object.values(d9).reduce((a, b) => a + b, 0), e9 = S.disciplinas.especificos.topicos.find(t => t.topico === '9').esperadoPorProva;

const md = `# Histórico Cebraspe × edital do INSS × prova de 2022

Cruzamento das planilhas do histórico estatístico da banca (nível médio, certo/errado, só itens dentro do conteúdo do edital) com a prova de Técnico do Seguro Social de 2022 e o conteúdo do Edital nº 1 – INSS/2022. Tudo aqui é calculado por \`analise/calcular-prioridades.js\` a partir de \`analise/mapeado.json\`.

## 1. Cuidados com os dados

- **Língua Portuguesa tem duas fontes:** o histórico geral da banca em nível médio (8.243 itens) e o histórico só do cargo de Técnico do Seguro Social (**71 itens**, cerca de cinco provas, que provavelmente inclui a de 2022). A primeira planilha do cargo veio duplicada da geral e foi substituída pela correta.
- **Específicos:** a planilha traz 829 itens: 767 mapeados aos tópicos do edital e 62 fora do mapa (ações previdenciárias 39, sem classificação 12, atualidades 8, previdência complementar 2, conselhos setoriais 1). Os 62 não entraram na priorização.
- **Informática:** o histórico é de Word, Excel e PowerPoint (Microsoft). O edital cita LibreOffice. Estude os conceitos de editor de texto, planilha e apresentação de forma geral, com atenção aos nomes dos recursos nos dois pacotes.
- **Redação Oficial** (458 itens) está em planilha própria e foi somada ao tópico 12 de Português.
- **Raciocínio Lógico:** equivalências lógicas (106) e argumentação (105) não aparecem escritas no edital, mas vêm de planilha curada para o conteúdo dele; entraram no tópico 1.
- **Prova de 2022:** uma única prova (120 itens), classificada à mão por tópico. Itens que cabem em mais de um tópico foram atribuídos ao mais provável.

## 2. Método

- Participação histórica de cada tópico na sua disciplina; participação do tópico na prova de 2022.
- **Participação combinada = 75% histórico + 25% prova de 2022.** O histórico tem amostra enorme; 2022 é o certame mais recente e do mesmo cargo.
- **Português:** 60% histórico geral + 40% histórico do cargo (71 itens). Como o histórico do cargo provavelmente já contém a prova de 2022, ela não é somada de novo.
- **Itens esperados por prova = itens da disciplina na prova (2022) × participação combinada.**
- Faixa **P** (prioridade máxima): 1,5 item ou mais por prova. **A**: de 0,6 a 1,5. Abaixo disso, sem marca. A faixa vale para o grupo; grupos com vários tópicos finais dividem o esperado por igual.

## 3. Peso das disciplinas na prova (120 itens)

| Disciplina | Itens | % da prova |
|---|---:|---:|
${Object.values(S.disciplinas).map(d => `| ${d.nome} | ${d.itensNaProva} | ${pct(d.itensNaProva, 120)} |`).join('\n')}

**Os ${nP} tópicos P concentram ${num(soma(t => t.faixa === 'P').toFixed(1))} dos 120 itens esperados (${pct(soma(t => t.faixa === 'P'), 120)}); os ${nA} tópicos A, ${num(soma(t => t.faixa === 'A').toFixed(1))} (${pct(soma(t => t.faixa === 'A'), 120)}).** O restante (${num((120 - soma(t => t.faixa)).toFixed(1))} itens) está espalhado em tópicos de baixa frequência.

## 4. Por disciplina

### Conhecimentos Específicos (70 itens, 58% da prova)
${tabela('especificos', 14)}

- **Plano de Benefícios (tópico 9) é o maior bloco do histórico:** ${S.disciplinas.especificos.topicos.find(t => t.topico === '9').historicoItens} itens (${num(S.disciplinas.especificos.topicos.find(t => t.topico === '9').historicoPct)}% do mapeado), mas **só 3 em 2022**. A combinação dá ${num(e9)} itens esperados. Dentro dele (${tot9} itens): ${top(d9, 9, tot9)}.
- **2022 deslocou a ênfase** para financiamento e custeio (12 itens: salário de contribuição 5, arrecadação 3, receitas 4), LC 142/2013 (5), seguro-defeso (5), BPC/LOAS (6), compensação previdenciária (3) e EC 103/2019 (2). O histórico trata esses temas como secundários. O plano protege os dois lados.
- **IN PRES/INSS 128/2022** soma 56 itens históricos: é a norma mais cobrada depois do Plano de Benefícios.

### Língua Portuguesa (14 itens)
${tabela('portugues', 8)}

- Histórico geral: ${top(D.portugues, 7, 8243)}.
- **Histórico do cargo (71 itens):** interpretação de textos 19 (26,8%), coerência e coesão 10, pontuação 8, reescrita de frases 7, classes de palavras 7, semântica 5, sintaxe 3, concordância 3, crase 2, regência 2, tipologia 2. Agrupando como no edital, interpretação, coesão e reescrita são 52% (geral: 58%).
- **Interpretação de textos domina** (55% combinado): é habilidade, treinada com texto + itens certo/errado, não com decoreba.
- **2022 cobrou classes de palavras em 4 de 14 itens (28,6%)**, mas o histórico geral dá 8% e o do cargo 11% (8 de 71): a leitura mais provável é um pico de 2022. O tópico ficou na faixa A, com 1,3 item esperado.

### Ética no Serviço Público (6 itens)
- Histórico: ${top(D.etica, 2, 323)}. **Em 2022, metade dos itens (3 de 6) foi sobre as comissões de ética, matéria do Decreto 6.029/2007**, quando o histórico dá só 4,6% a esse decreto. É a disciplina de menor esforço e retorno quase certo: estude os dois decretos inteiros.

### Direito Constitucional (10 itens)
${tabela('constitucional', 3)}

- Dentro dos direitos e garantias (722 itens): ${top(D.constitucional, 7)}.
- 2022 deu 40% à Administração Pública (arts. 37 a 41), contra 17,6% do histórico.

### Direito Administrativo (10 itens)
${tabela('administrativo', 8)}

- Agentes públicos e Lei 8.112/1990 são 30% do histórico; dentro da Lei 8.112 pesam regime disciplinar (121) e formas de provimento (124). ${top(D.administrativo, 8)}.

### Informática (5 itens)
${tabela('informatica', 6)}

- Histórico: ${top(D.informatica, 8)}.

### Raciocínio Lógico-Matemático (5 itens)
${tabela('raciocinio', 4)}

- ${top(D.raciocinio, 8)}. Porcentagem é 28,6% do histórico; tabela-verdade, equivalências e argumentação concentram a lógica.

## 5. Sinais de divergência entre 2022 e o histórico

- **Em alta em 2022:** classes de palavras (Português; o histórico do cargo não confirma a alta), Administração Pública (Constitucional), LC 142/2013, seguro-defeso, receitas das contribuições, empresa/empregador doméstico, salário de contribuição, arrecadação, compensação previdenciária, EC 103/2019, Decreto 6.029/2007 (Ética).
- **Esperado pelo histórico e ausente em 2022:** receitas da União (financiamento constitucional).
- **Leitura:** a banca pode ter mudado o foco, ou 2022 foi só uma variação de amostra. Como o edital novo deve manter as mesmas cobranças, a classificação usa os dois sinais (75/25), e o plano tático cobre as duas pontas.

## 6. Limites

- Uma prova de 2022 é pouco para tendência; mais provas do cargo melhoram a estimativa. Se enviar outras provas, o método é reaplicado com um comando.
- Os itens esperados são estimativas de distribuição, não previsão de questão.
- O histórico do cargo existe só para Português; nas demais disciplinas o histórico mistura cargos de nível médio e o Técnico do Seguro Social pode ter perfil próprio que as planilhas não separam.
`;
fs.writeFileSync(path.join(__dirname, 'RELATORIO-HISTORICO.md'), md);
console.log('analise/RELATORIO-HISTORICO.md gerado', md.length, 'caracteres');

# Plano tático · Técnico do Seguro Social (INSS)

Plano de execução construído a partir de três fontes: o **Edital nº 1 – INSS/2022** (conteúdo, itens e regras), a **prova de 2022** (120 itens classificados por tópico) e o **histórico estatístico da Cebraspe** em itens de nível médio dentro do conteúdo do edital. Os números e o método estão em `analise/RELATORIO-HISTORICO.md`. O cartão **Plano tático** do Painel mostra a fase do dia, e o resto do ambiente (Edital, Montar ciclo, Simulados, Caderno de Erros) segue as mesmas prioridades.

> Premissa: o edital novo repete as cobranças, critérios e pesos do último. Quando ele sair, o plano é recalculado (seção 8).

## 1. O que a prova cobra

| Prova | Itens | Mínimo eliminatório (pontos líquidos) |
|---|---:|---:|
| P1 · Conhecimentos básicos | 50 | 10 |
| P2 · Conhecimentos específicos | 70 | 21 |
| Total | 120 | 36 |

Cada item é **certo ou errado**: acerto +1, erro −1, em branco 0. A prova dura 3h30.

| Disciplina | Itens | % da prova |
|---|---:|---:|
| Conhecimentos Específicos | 70 | 58,3% |
| Língua Portuguesa | 14 | 11,7% |
| Direito Constitucional | 10 | 8,3% |
| Direito Administrativo | 10 | 8,3% |
| Ética no Serviço Público | 6 | 5,0% |
| Informática | 5 | 4,2% |
| Raciocínio Lógico-Matemático | 5 | 4,2% |

## 2. Onde estão os pontos

O cruzamento dá **itens esperados por prova** para cada tópico (75% do histórico + 25% da prova de 2022).

- **27 tópicos de prioridade máxima (P)** concentram **68% dos itens esperados** (82 de 120).
- **32 tópicos de prioridade A** somam mais 27% (32 itens).
- O resto (cerca de 6 itens) está espalhado em tópicos raros.

Estudar nesta ordem faz cada hora render mais. No ambiente, os P têm estrela e peso alto; os A, estrela e peso médio.

### Prioridade máxima (P)

| Disciplina | Tópicos | Itens esperados |
|---|---|---:|
| Específicos | **9 Plano de Benefícios** (21,6), 1.3 princípios da Seguridade, 21 IN 128/2022, 3.3 segurados, 17 LC 142/2013, 15.2 contagem recíproca, 14.1 BPC, 14.3 LOAS, 13 seguro-defeso, 5.2 receitas, 5.3 salário de contribuição, 5.4 arrecadação, 11 serviço social e reabilitação | 52,8 |
| Português | 1 interpretação de textos, coesão e reescrita (7,5) | 7,5 |
| Constitucional | 1 direitos e garantias fundamentais (7,7), 2 Administração Pública (2,3) | 10,0 |
| Ética | 1 decretos 1.171/1994 e 6.029/2007 | 6,0 |
| Administrativo | 4 agentes públicos e Lei 8.112/1990 | 2,5 |
| Raciocínio | 1 lógica proposicional | 3,0 |

### O que mais pesa dentro de cada grande bloco

- **Plano de Benefícios (305 itens no histórico):** acidente de trabalho 41, aposentadoria programada 29, aposentadoria especial 25, pensão por morte 21, incapacidade permanente 20, auxílio por incapacidade temporária 20, carência 20, auxílio-acidente 19.
- **Constitucional:** art. 5º (342 de 876), nacionalidade 93, direitos sociais 88, direitos políticos 88, remédios constitucionais 72.
- **Administrativo:** Lei 8.112/1990 (399; regime disciplinar 121 e formas de provimento 124), administração indireta 187, processo administrativo (Lei 9.784/1999) 189.
- **Português (geral):** interpretação (2.585), reescrita de frases (1.147), coesão (656), pontuação (577), crase (256). **Só no cargo (71 itens):** interpretação 19, coesão 10, pontuação 8, reescrita 7, classes de palavras 7.
- **Raciocínio:** tabela-verdade 97, equivalências 106, argumentação 105, porcentagem 167.
- **Informática:** Windows 46, Word 39, Excel 31, ameaças e malwares 29, recursos de segurança 27, navegadores 31.

### Três sinais para não ignorar

1. **A prova de 2022 mudou a ênfase.** Plano de Benefícios teve só 3 itens (o histórico indica cerca de 40% de P2), e subiram financiamento e custeio (12 itens), LC 142/2013 (5), seguro-defeso (5), BPC/LOAS (6), compensação previdenciária (3) e EC 103/2019 (2). O plano cobre as duas pontas: estude o Plano de Benefícios a fundo **e** os temas que subiram.
2. **Português:** 2022 deu 28,6% às classes de palavras, mas o histórico geral (8%) e o do cargo (11%) não confirmam; o tópico ficou na faixa A.
3. **Ética:** 3 dos 6 itens de 2022 foram sobre comissões de ética (Decreto 6.029/2007), que o histórico quase não cobra. Estude os dois decretos inteiros.

## 3. Calendário em quatro fases

As datas se ajustam sozinhas à data da prova (hoje provisória, 04/04/2027). O cartão do Painel mostra em que fase você está e quando a próxima começa.

| Fase | Dias antes da prova | Foco |
|---|---|---|
| 1 · Base de alto rendimento | 125 a 78 | Primeira passada nos 27 tópicos P |
| 2 · Cobertura e segunda passada | 77 a 36 | Os 32 tópicos A + questões nos P |
| 3 · Simulados e correção | 35 a 8 | Um simulado completo por semana e Caderno de Erros |
| 4 · Revisão final | 7 a 0 | Sem conteúdo novo: revisar e descansar |

As tarefas de cada fase estão no cartão do Painel (e em `editais/inss-tecnico-seguro-social.js`).

## 4. Distribuição do tempo

Ponto de partida, proporcional ao peso na prova, para 12 h por semana (2 h de segunda a sábado):

| Disciplina | Horas por semana |
|---|---:|
| Específicos | 7,0 |
| Português | 1,4 |
| Constitucional | 1,0 |
| Administrativo | 1,0 |
| Ética | 0,6 |
| Informática | 0,5 |
| Raciocínio | 0,5 |

O ambiente **personaliza** isso: o nível de 0 a 4 que você informa em cada disciplina (0 e 1 pedem mais horas; 3 e 4, menos) e o resultado dos simulados mudam a divisão. Se puder estudar mais horas, ajuste as horas por dia no Montar ciclo.

## 5. Rotina da semana

| Dia | Foco |
|---|---|
| Segunda | Específicos: teoria do bloco da semana |
| Terça | Específicos: questões certo/errado e revisão do que errou |
| Quarta | Português (interpretação e classes de palavras) e Ética |
| Quinta | Direito Constitucional e Direito Administrativo |
| Sexta | Informática e Raciocínio Lógico |
| Sábado | Questões mistas ou simulado (a partir da Fase 3) e Caderno de Erros |
| Domingo | Descanso (30 minutos de revisão leve, se quiser) |

## 6. Como usar o ambiente

1. **Configuração inicial:** informe o nível de 0 a 4 em cada disciplina e ative o plano. Ele marca estrela e peso nos tópicos conforme a análise.
2. **Montar ciclo:** gere o ciclo de estudo; ele combina nível, peso da disciplina na prova e os dias até a prova. Use o ciclo no Cronograma.
3. **Estudar:** cronômetro, Registrar Estudo e marcar o tópico como concluído. Revisões são agendadas pelo diagnóstico.
4. **Caderno de Erros:** todo item errado entra com o motivo. É a ferramenta que mais rende na Fase 3.
5. **Simulados:** registre **certos e errados** por disciplina. O ambiente calcula a nota líquida e avisa quando P1, P2 ou o total ficam abaixo do mínimo.
6. **Depois do simulado:** compara com a **meta da semana** (média das 3 últimas semanas de simulados) e sugere novas horas. Só muda o ciclo se você confirmar.

## 7. Regras de prova

- Cada erro anula um acerto: **só marque quando a chance de acerto passar de 50%**. Abaixo disso, deixe em branco.
- Mire **bem acima dos mínimos** (P1 ≥ 10, P2 ≥ 21, total ≥ 36); eles eliminam, mas não classificam.
- 3h30 para 120 itens: cerca de 1min45 por item. Reserve 20 minutos para conferir a folha de respostas.
- Em lei seca, atenção a palavras absolutas ("sempre", "somente", "em hipótese alguma"): costumam indicar item errado.

## 8. Quando o edital novo sair

1. Salve a data oficial da prova no Painel (o selo "provisória" some e as fases se recalculam).
2. Confira conteúdo, itens por disciplina e mínimos. Se mudarem, ajuste `editais/inss-tecnico-seguro-social.js`.
3. Recalcule a priorização: `node analise/aplicar-no-edital.js` e depois `node analise/gerar-relatorio.js`. Mais provas do cargo melhoram a estimativa.

## 9. Limites

- Uma prova (2022) é pouco para tendência: por isso o histórico pesa 75%.
- O histórico do cargo existe só para Português (71 itens): serve de confirmação, com peso de 40% nessa disciplina.
- Itens esperados são estimativas de distribuição, não previsão de questão.

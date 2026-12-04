# Cantinho de Estudos · Técnico do Seguro Social (INSS)

Central de estudos para o concurso de Técnico do Seguro Social (nível médio), banca Cebraspe.
Base do conteúdo e das regras: Edital nº 1 – INSS, de 12/09/2022.

- **Configuração do edital:** `editais/inss-tecnico-seguro-social.js` (conteúdos do item 14, blocos P1/P2, mínimos do item 8.13.4, data provisória, frases e fotos).
- **Edital ativo:** `editais/ativo.js`.
- **Como funciona:** o motor (`index.html`) lê tudo da configuração. Os dados de estudo ficam só no navegador. Guia completo em `MODELO.md`.

## Plano tático e análise

- **`PLANO-TATICO.md`:** o plano de execução (fases, prioridades, rotina, regras de prova). O cartão **Plano tático** do Painel mostra a fase do dia.
- **`analise/RELATORIO-HISTORICO.md`:** cruzamento do histórico estatístico da Cebraspe (nível médio) com o edital e a prova de 2022, e o que ele diz de cada disciplina.
- **`analise/`:** `mapeado.json` (contagens do histórico já mapeadas aos tópicos do edital), `calcular-prioridades.js` (itens esperados por prova e faixas P/A), `aplicar-no-edital.js` (grava o plano na configuração) e `gerar-relatorio.js`. As faixas do plano (`plano.itens`) vêm desse cálculo.
- **Base:** Edital nº 1 – INSS/2022 (conteúdo, P1 de 50 itens, P2 de 70, mínimos 10/21/36), prova de 2022 (itens por disciplina e por tópico) e o histórico estatístico por disciplina.

## Pendências (para confirmar)

1. **Edital novo.** Quando for publicado, atualize conteúdos, itens por disciplina, mínimos e a data da prova, e rode `node analise/aplicar-no-edital.js`.
2. **Mais provas e histórico do cargo.** Só há uma prova (2022) e o histórico do cargo existe só para Português (71 itens). Histórico do cargo para as outras disciplinas melhora a priorização.

## Como o ambiente conta os pontos (item 8.13.2 do edital)

- **Pontuação líquida:** certo +1, errado −1, em branco 0. O simulado registra **certos e errados** por disciplina (certos + errados no máximo o número de itens).
- **Eliminação (item 8.13.4):** P1 ≥ 10, P2 ≥ 21 e total ≥ 36 pontos líquidos. O Painel avisa quando uma projeção fica abaixo.
- **Metas:** a meta da semana é a média da nota líquida das 3 últimas semanas de simulados, sem acréscimo.

## Testes

```
npm install
npm test
npm run test:layout -- --edital=inss-tecnico-seguro-social
```

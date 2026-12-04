# Cantinho de Estudos · Técnico do Seguro Social (INSS)

Central de estudos para o concurso de Técnico do Seguro Social (nível médio), banca Cebraspe.
Base do conteúdo e das regras: Edital nº 1 – INSS, de 12/09/2022.

- **Configuração do edital:** `editais/inss-tecnico-seguro-social.js` (conteúdos do item 14, blocos P1/P2, mínimos do item 8.13.4, data provisória, frases e fotos).
- **Edital ativo:** `editais/ativo.js`.
- **Como funciona:** o motor (`index.html`) lê tudo da configuração. Os dados de estudo ficam só no navegador. Guia completo em `MODELO.md`.

## Pendências (para confirmar)

1. **Quantidade de itens por disciplina.** O edital de 2022 não informa quantos itens há em cada disciplina. Os números atuais são provisórios (somam 50 em P1 e 70 em P2) e estão marcados com `TODO`.
2. **Pesos do último certame.** Para comparar o peso de cada disciplina na última prova, é preciso a distribuição real de itens.
3. **Edital novo.** Quando for publicado, atualize: conteúdos, itens por disciplina, mínimos e a data da prova (o Painel mostra o selo "provisória" até isso ser feito).
4. **Pontuação.** O Cebraspe desconta o item errado. O registro de simulados ainda é por acertos; a pontuação líquida (certos − errados) ainda não foi implementada.

## Testes

```
npm install
npm test
npm run test:layout -- --edital=inss-tecnico-seguro-social
```

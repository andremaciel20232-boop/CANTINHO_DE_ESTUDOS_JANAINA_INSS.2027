# Cantinho de Estudos · Técnico do Seguro Social (INSS)

Central de estudos para o concurso de Técnico do Seguro Social (nível médio), banca Cebraspe.
Base do conteúdo e das regras: Edital nº 1 – INSS, de 12/09/2022.

- **Configuração do edital:** `editais/inss-tecnico-seguro-social.js` (conteúdos do item 14, blocos P1/P2, mínimos do item 8.13.4, data provisória, frases e fotos).
- **Edital ativo:** `editais/ativo.js`.
- **Como funciona:** o motor (`index.html`) lê tudo da configuração. Os dados de estudo ficam só no navegador. Guia completo em `MODELO.md`.

## Base de dados da prova

- **Edital de 2022:** conteúdos (item 14), blocos P1 (50 itens) e P2 (70), mínimos 10/21/36 (item 8.13.4).
- **Prova aplicada em 2022 (Cebraspe):** distribuição de itens por disciplina (Português 14, Ética 6, Constitucional 10, Administrativo 10, Informática 5, Raciocínio 5, Específicos 70) e incidência por tópico, que gera a classificação do plano estratégico (`plano.itens` e `incidencia` na configuração). É uma única prova: tratar como indício, não como regra.

## Pendências (para confirmar)

1. **Edital novo.** Quando for publicado, atualize: conteúdos, itens por disciplina, mínimos e a data da prova (o Painel mostra o selo "provisória" até isso ser feito).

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

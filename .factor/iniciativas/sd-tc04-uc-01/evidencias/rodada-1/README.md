# Evidências da verificação · SD-TC04-UC-01

Rodada 1 (primeira rodada) · pasta rodada-1

## Resumo

- **Data:** 2026-12-14
- **Iniciativa:** SD-TC04-UC-01 (SD-TC04-UC-01)
- **Casos executados:** 18
- **Aprovados:** 18
- **Reprovados:** 0
- **Bloqueados:** 0
- **Defeitos:** 1 (0 em aberto)
- **Aceite do PM:** Aceito

**Critério de aprovação:** Todos os casos de aceite aprovados e nenhum Defeito aberto de severidade média, alta ou crítica.

| Tipo | Total | Aprovados | Reprovados | Bloqueados |
|---|---:|---:|---:|---:|
| Critérios de aceite | 14 | 14 | 0 | 0 |
| Requisitos não funcionais | 4 | 4 | 0 | 0 |

**Versão testada**

| Repositório | Branch | Commit | PR |
|---|---|---|---|
| sd-demo-calculadora-de-tinta | factor/sd-tc04-uc-01-202612141044 | `ddc2e4cf7bc4d093246b9e878babd453223c4ec1` | #2 |

## Critérios de aceite

### CT1 · CA1 · Aprovado

**Requisito:** A tela permite informar as seis medidas de um único cômodo, com uma porta e uma janela; inicialmente as paredes estão vazias, a porta mede 0,80 × 2,10 m e a janela 1,20 × 1,00 m.

- **Resultado:** Aprovado
- **História:** H5 · Como consumidor, quero informar as medidas das paredes, de uma porta e de uma janela para estimar a pintura de um cômodo. A entrada se limita a um cômodo, uma porta e uma janela.
- **Resultado esperado:** O teste CA1 passa (1 passed) e o de unidade passa. Na tela há exatamente seis campos de medida de um único cômodo, com um grupo Porta e um grupo Janela; ao abrir, Comprimento total e Altura das paredes estão vazios, a porta mostra 0,80 × 2,10 e a janela 1,20 × 1,00; os seis campos aceitam 14,00, 2,70, 0,90, 2,00, 1,50 e 1,20 e mostram esses valores no print 2. Aprovado: tudo isso observado. Reprovado: o teste falha, falta ou sobra campo, há mais de uma porta ou janela, um valor inicial difere ou um campo não aceita a medida. Bloqueado: npm ci, o Chromium ou o servidor não sobem, com a saída do erro.
- **Observado:** E2E\_WORKERS=1 npm run test:e2e: 'CA1: seis medidas de um único cômodo...' ✓ (33 passed); npm test -- --run: estado.test.ts ✓. Navegador: 6 campos de medida (Paredes, Porta, Janela); ao abrir paredes vazias, porta 0,80 × 2,10, janela 1,20 × 1,00; os seis campos aceitaram 14,00, 2,70, 0,90, 2,00, 1,50 e 1,20. Peso computado no print 2: valores do detalhamento font-weight 600, rótulos 500 (relação de T1-S11-L11 cumprida; as Especificações de tela registram 'pesos cobrados por relação', sem valor absoluto escrito). Comportamento conforme.
- **Defeitos:** DF1

**O que foi feito**

1. No clone, rodar npm run test:e2e -- tests/e2e/medidas.spec.ts -g "CA1:" e guardar a saída (teste 'CA1: seis medidas de um único cômodo, com uma porta e uma janela, e valores de abertura').
2. Rodar npm test -- --run tests/unit/estado.test.ts e guardar a saída (RN1, RN2, RN6).
3. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160, sem digitar nada.
4. Contar os campos de medida e ler o valor de cada um: Comprimento total das paredes, Altura das paredes, Largura da porta, Altura da porta, Largura da janela, Altura da janela; contar os grupos Porta e Janela.
5. Fotografar a Tela T1 inteira no estado de abertura (print 1).
6. Digitar 14,00 em Comprimento total das paredes, 2,70 em Altura das paredes, 0,90 em Largura da porta, 2,00 em Altura da porta, 1,50 em Largura da janela e 1,20 em Altura da janela.
7. Fotografar a Tela T1 inteira com as seis medidas preenchidas (print 2).

**Evidência (texto):** E2E\_WORKERS=1 npm run test:e2e: 'CA1: seis medidas de um único cômodo...' ✓ (33 passed); npm test -- --run: estado.test.ts ✓. Navegador: 6 campos de medida (Paredes, Porta, Janela); ao abrir paredes vazias, porta 0,80 × 2,10, janela 1,20 × 1,00; os seis campos aceitaram 14,00, 2,70, 0,90, 2,00, 1,50 e 1,20. Peso computado no print 2: valores do detalhamento font-weight 600, rótulos 500 (relação de T1-S11-L11 cumprida; as Especificações de tela registram 'pesos cobrados por relação', sem valor absoluto escrito). Comportamento conforme. · [textos/CT1-2.txt](textos/CT1-2.txt)

```
$ cd repos/sd-demo-calculadora-de-tinta && E2E_WORKERS=1 npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:27:54Z, saída completa uma vez para todos os casos desta volta
Trecho literal da saída com os testes de medidas.spec.ts (CA1:):
  ✓   5 [chromium] › tests/e2e/medidas.spec.ts:5:3 › História: informar as medidas do cômodo › CA1: seis medidas de um único cômodo, com uma porta e uma janela, e valores de abertura (426ms)
Totais da execução:
Running 33 tests using 1 worker
  33 passed (17.9s)

$ cd repos/sd-demo-calculadora-de-tinta && npm test -- --run   # executado em 2026-12-14T15:27:53Z
Trecho literal da saída:
 ✓ tests/unit/estado.test.ts (3 tests) 7ms
 Test Files  5 passed (5)
      Tests  52 passed (52)

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:28:44Z:
$ node /tmp/evid/casos2.cjs CT1
Leituras literais:
{
 "campos_medida": 6,
 "grupos": [
  "Paredes",
  "Porta",
  "Janela"
 ],
 "valores_abertura": {
  "Comprimento total das paredes": "",
  "Altura das paredes": "",
  "Largura da porta": "0,80",
  "Altura da porta": "2,10",
  "Largura da janela": "1,20",
  "Altura da janela": "1,00"
 },
 "valores_digitados": {
  "Comprimento total das paredes": "14,00",
  "Altura das paredes": "2,70",
  "Largura da porta": "0,90",
  "Altura da porta": "2,00",
  "Largura da janela": "1,50",
  "Altura da janela": "1,20"
 }
}

Peso computado no momento de cada print (getComputedStyle; document.fonts carregadas: Work Sans 300, Work Sans 500, Work Sans 600, Work Sans 700, Work Sans 800):
prints/CT1-2.png: sem detalhamento na tela (nenhum .detalhe-valor).
prints/CT1-p2-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 3,60 m² font-weight 600, 17px, "Work Sans", sans-serif; 34,20 m² font-weight 600, 17px, "Work Sans", sans-serif; 6,840 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 379,80 700; Custo estimado Custo estimado 600.
T1-S11-L11 pede os valores "negrito, mais pesados que os rótulos" (como_medir: getComputedStyle font-weight comparado) e as Especificações de tela 2bd2565a e b47d2ba2 registram em faltas "Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação.": a relação escrita (valores mais pesados que os rótulos) se cumpre em cada print acima; não há valor absoluto escrito para comparar com o computado.
```

**Evidência (print):** Print 1: estado de abertura, seis campos, porta 0,80 × 2,10, janela 1,20 × 1,00, paredes vazias com 0,00. · [prints/CT1-2.png](prints/CT1-2.png)

![Print 1: estado de abertura, seis campos, porta 0,80 × 2,10, janela 1,20 × 1,00, paredes vazias com 0,00.](prints/CT1-2.png)

**Evidência (print):** Print 2: os seis campos com 14,00, 2,70, 0,90, 2,00, 1,50 e 1,20 e o resultado (37,80 m², 3,60 m², 34,20 m², 6,840 L, R$ 379,80). · [prints/CT1-p2-2.png](prints/CT1-p2-2.png)

![Print 2: os seis campos com 14,00, 2,70, 0,90, 2,00, 1,50 e 1,20 e o resultado (37,80 m², 3,60 m², 34,20 m², 6,840 L, R$ 379,80).](prints/CT1-p2-2.png)

**Evidência (gif):** Jornada da história H5 nesta volta (CT1 e CT14), 4 quadros. · [gifs/H5-2.gif](gifs/H5-2.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

### CT2 · CA2 · Aprovado

**Requisito:** O campo aceita medidas de 0 a 99,99 m, apenas dígitos e uma vírgula, com até duas casas decimais; não aceita valores maiores, outros caracteres, outra vírgula ou mais casas.

- **Resultado:** Aprovado
- **História:** H5 · Como consumidor, quero informar as medidas das paredes, de uma porta e de uma janela para estimar a pintura de um cômodo. A entrada se limita a um cômodo, uma porta e uma janela.
- **Resultado esperado:** Os 6 testes CA2 passam e o de unidade passa. O campo aceita 99,99, 0 e 0,5 e passa a mostrá-los; nunca passa a conter 100, 99,991, um caractere que não seja dígito ou vírgula (a de 1a) nem uma segunda vírgula (1,2,3), digitando ou colando: o valor exibido fica só com a parte aceita (de 0 a 99,99, dígitos e uma vírgula com até duas casas). O mesmo vale em Largura da janela. Aprovado: tudo isso observado. Reprovado: algum teste falha ou um campo exibe valor fora da faixa, caractere inválido, segunda vírgula ou terceira casa decimal. Bloqueado: npm ci, o Chromium ou o servidor não sobem, com a saída do erro.
- **Observado:** 6 testes CA2 ✓ e validacao.test.ts ✓. Comprimento total: 99,99, 0 e 0,5 aceitos; 100 → 10; 99,991 → 99,99; 1a → 1; 1,2,3 → 1,23; 1a colado → campo vazio (a colagem é recusada inteira). Largura da janela: os mesmos resultados. Nenhum valor acima de 99,99, letra, segunda vírgula ou terceira casa exibido.

**O que foi feito**

1. Rodar npm run test:e2e -- tests/e2e/medidas.spec.ts -g "CA2:" e guardar a saída (6 testes, um por campo).
2. Rodar npm test -- --run tests/unit/validacao.test.ts e guardar a saída (RN4, RN5).
3. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160.
4. Em Comprimento total das paredes (vazio), digitar 99,99 e ler o valor do campo.
5. Fotografar o campo Comprimento total das paredes com 99,99 (print 1).
6. Apagar o campo, digitar 0 e ler o valor; apagar e digitar 0,5 e ler o valor.
7. Apagar o campo e tentar cada entrada, apagando entre uma e outra e lendo o valor do campo depois de cada uma: 100 (digitado), 99,991 (digitado), 1a (digitado), 1,2,3 (digitado) e 1a colado (área de transferência).
8. Com o campo contendo 1 e a tentativa de digitar a, fotografar o campo (print 2).
9. Repetir o passo 7 em Largura da janela (após apagar o 1,20 inicial).

**Evidência (texto):** Saída dos testes CA2 e de unidade e cada entrada com o valor exibido. · [textos/CT2.txt](textos/CT2.txt)

```
$ cd repos/sd-demo-calculadora-de-tinta && npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:02:45Z, saída completa uma vez para todos os casos
Trecho literal da saída com os testes de medidas.spec.ts (CA2:):
  ✓   6 [chromium] › tests/e2e/medidas.spec.ts:30:5 › História: informar as medidas do cômodo › CA2: limites e formato do campo Comprimento total das paredes (2.4s)
  ✓   7 [chromium] › tests/e2e/medidas.spec.ts:30:5 › História: informar as medidas do cômodo › CA2: limites e formato do campo Altura das paredes (2.5s)
  ✓   8 [chromium] › tests/e2e/medidas.spec.ts:30:5 › História: informar as medidas do cômodo › CA2: limites e formato do campo Largura da porta (2.1s)
  ✓   9 [chromium] › tests/e2e/medidas.spec.ts:30:5 › História: informar as medidas do cômodo › CA2: limites e formato do campo Altura da porta (2.3s)
  ✓  10 [chromium] › tests/e2e/medidas.spec.ts:30:5 › História: informar as medidas do cômodo › CA2: limites e formato do campo Largura da janela (2.0s)
  ✓  11 [chromium] › tests/e2e/medidas.spec.ts:30:5 › História: informar as medidas do cômodo › CA2: limites e formato do campo Altura da janela (2.2s)
Totais da execução:
  1 failed
  32 passed (33.4s)

$ cd repos/sd-demo-calculadora-de-tinta && npm test -- --run   # executado em 2026-12-14T15:01:43Z
Trecho literal da saída:
 ✓ tests/unit/validacao.test.ts (15 tests) 11ms
 Test Files  5 passed (5)
      Tests  52 passed (52)

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:07:23Z. Leituras literais:
{
 "leituras": [
  {
   "campo": "Comprimento total das paredes",
   "entrada": "99,99",
   "modo": "digitado",
   "valor_exibido": "99,99"
  },
  {
   "campo": "Comprimento total das paredes",
   "entrada": "0",
   "modo": "digitado",
   "valor_exibido": "0"
  },
  {
   "campo": "Comprimento total das paredes",
   "entrada": "0,5",
   "modo": "digitado",
   "valor_exibido": "0,5"
  },
  {
   "campo": "Comprimento total das paredes",
   "entrada": "100",
   "modo": "digitado",
   "valor_exibido": "10"
  },
  {
   "campo": "Comprimento total das paredes",
   "entrada": "99,991",
   "modo": "digitado",
   "valor_exibido": "99,99"
  },
  {
   "campo": "Comprimento total das paredes",
   "entrada": "1a",
   "modo": "digitado",
   "valor_exibido": "1"
  },
  {
   "campo": "Comprimento total das paredes",
   "entrada": "1,2,3",
   "modo": "digitado",
   "valor_exibido": "1,23"
  },
  {
   "campo": "Comprimento total das paredes",
   "entrada": "1a",
   "modo": "colado",
   "valor_exibido": ""
  },
  {
   "campo": "Comprimento total das paredes",
   "entrada": "1a",
   "modo": "digitado",
   "valor_exibido": "1"
  },
  {
   "campo": "Largura da janela",
   "entrada": "100",
   "modo": "digitado",
   "valor_exibido": "10"
  },
  {
   "campo": "Largura da janela",
   "entrada": "99,991",
   "modo": "digitado",
   "valor_exibido": "99,99"
  },
  {
   "campo": "Largura da janela",
   "entrada": "1a",
   "modo": "digitado",
   "valor_exibido": "1"
  },
  {
   "campo": "Largura da janela",
   "entrada": "1,2,3",
   "modo": "digitado",
   "valor_exibido": "1,23"
  },
  {
   "campo": "Largura da janela",
   "entrada": "1a",
   "modo": "colado",
   "valor_exibido": ""
  }
 ]
}
```

**Evidência (print):** Campo com 99,99. · [prints/CT2.png](prints/CT2.png)

![Campo com 99,99.](prints/CT2.png)

**Evidência (print):** Campo com 1 depois de digitar 1a. · [prints/CT2-p2.png](prints/CT2-p2.png)

![Campo com 1 depois de digitar 1a.](prints/CT2-p2.png)

**Evidência (gif):** Jornada da H5. · [gifs/H5.gif](gifs/H5.gif)

![Jornada da H5.](gifs/H5.gif)

### CT3 · CA3 · Aprovado

**Requisito:** A linha inicial é Fosco Sempre Limpo e há escolha única entre Rende &amp; Cobre Muito, Fosco Sempre Limpo e Toque Fosco Completo; as opções de demãos são 1, 2 e 3, com 2 inicialmente.

- **Resultado:** Aprovado
- **História:** H6 · Como consumidor, quero escolher a linha de tinta e o número de demãos para obter a estimativa correspondente, dentro das opções e do catálogo do PRD.
- **Resultado esperado:** O teste CA3 passa e o de unidade passa. As linhas são Rende &amp; Cobre Muito, Fosco Sempre Limpo e Toque Fosco Completo, com Fosco Sempre Limpo selecionada ao abrir; as demãos são 1, 2 e 3, com 2 selecionada ao abrir; após cada clique há exatamente uma linha e uma demão selecionadas, a última clicada (print 2: Rende &amp; Cobre Muito e 1). Aprovado: tudo isso observado. Reprovado: o teste falha, falta ou sobra opção, a seleção inicial difere ou ficam duas selecionadas. Bloqueado: npm ci, o Chromium ou o servidor não sobem, com a saída do erro.
- **Observado:** Teste CA3 ✓ e catalogo.test.ts ✓. Linhas Rende &amp; Cobre Muito, Fosco Sempre Limpo (selecionada ao abrir) e Toque Fosco Completo; demãos 1, 2 (selecionada ao abrir) e 3; após cada clique, uma linha e uma demão selecionadas, a última clicada.

**O que foi feito**

1. Rodar npm run test:e2e -- tests/e2e/escolhas.spec.ts -g "CA3:" e guardar a saída.
2. Rodar npm test -- --run tests/unit/catalogo.test.ts e guardar a saída (RN7, RN8).
3. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160, sem tocar em nada.
4. Ler quais opções de Linha de tinta existem e qual está selecionada; ler quais opções de Demãos existem e qual está selecionada (aria-checked ou destaque).
5. Fotografar o cartão Medidas do cômodo com as escolhas iniciais (print 1).
6. Clicar em Toque Fosco Completo e depois em Rende &amp; Cobre Muito; depois de cada clique, contar quantas linhas estão selecionadas.
7. Clicar na demão 3 e depois na 1; depois de cada clique, contar quantas demãos estão selecionadas.
8. Com Rende &amp; Cobre Muito e 1 demão selecionados, fotografar o cartão Medidas do cômodo (print 2).

**Evidência (texto):** Saída dos testes e seleção depois de cada clique. · [textos/CT3.txt](textos/CT3.txt)

```
$ cd repos/sd-demo-calculadora-de-tinta && npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:02:45Z, saída completa uma vez para todos os casos
Trecho literal da saída com os testes de escolhas.spec.ts (CA3:):
  ✓   3 [chromium] › tests/e2e/escolhas.spec.ts:4:1 › CA3: linha inicial, escolha única de linha e opções de demãos (3.5s)
Totais da execução:
  1 failed
  32 passed (33.4s)

$ cd repos/sd-demo-calculadora-de-tinta && npm test -- --run   # executado em 2026-12-14T15:01:43Z
Trecho literal da saída:
 ✓ tests/unit/catalogo.test.ts (5 tests) 8ms
 Test Files  5 passed (5)
      Tests  52 passed (52)

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:07:25Z. Leituras literais:
{
 "abertura": [
  {
   "nome": "Rende & Cobre Muito",
   "checked": "false"
  },
  {
   "nome": "Fosco Sempre Limpo",
   "checked": "true"
  },
  {
   "nome": "Toque Fosco Completo",
   "checked": "false"
  },
  {
   "nome": "1 demão",
   "checked": "false"
  },
  {
   "nome": "2 demãos",
   "checked": "true"
  },
  {
   "nome": "3 demãos",
   "checked": "false"
  }
 ],
 "cliques": [
  {
   "clicado": "Toque Fosco Completo",
   "selecionadas": [
    "Toque Fosco Completo",
    "2 demãos"
   ]
  },
  {
   "clicado": "Rende & Cobre Muito",
   "selecionadas": [
    "Rende & Cobre Muito",
    "2 demãos"
   ]
  },
  {
   "clicado": "3 demãos",
   "selecionadas": [
    "Rende & Cobre Muito",
    "3 demãos"
   ]
  },
  {
   "clicado": "1 demão",
   "selecionadas": [
    "Rende & Cobre Muito",
    "1 demão"
   ]
  }
 ]
}
```

**Evidência (print):** Escolhas iniciais. · [prints/CT3.png](prints/CT3.png)

![Escolhas iniciais.](prints/CT3.png)

**Evidência (print):** Rende &amp; Cobre Muito e 1 selecionados. · [prints/CT3-p2.png](prints/CT3-p2.png)

![Rende &amp; Cobre Muito e 1 selecionados.](prints/CT3-p2.png)

**Evidência (gif):** Jornada da H6. · [gifs/H6.gif](gifs/H6.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

### CT4 · CA4 · Aprovado

**Requisito:** A tela apresenta paredes de 37,80 m², porta e janela somando 2,88 m² e área a pintar de 34,92 m²: comprimento × altura menos as áreas da porta e da janela.

- **Resultado:** Aprovado
- **História:** H7 · Como consumidor, quero ver as áreas das paredes, das aberturas e a área a pintar para conhecer a superfície considerada na estimativa do cômodo.
- **Resultado esperado:** O teste CA4 passa e o de unidade passa. O cartão Resultado mostra Área das paredes 37,80 m² (14,00 × 2,70), Porta e janela 2,88 m² (0,80 × 2,10 + 1,20 × 1,00) e Área a pintar 34,92 m² (37,80 − 2,88). Aprovado: os três valores observados. Reprovado: o teste falha ou algum valor difere. Bloqueado: npm ci, o Chromium ou o servidor não sobem, com a saída do erro.
- **Observado:** Teste CA4 ✓ e calculo.test.ts ✓. Cartão Resultado: Área das paredes 37,80 m², Porta e janela 2,88 m², Área a pintar 34,92 m². Peso computado no print: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme.
- **Defeitos:** DF1

**O que foi feito**

1. Rodar npm run test:e2e -- tests/e2e/resultado.spec.ts -g "CA4:" e guardar a saída.
2. Rodar npm test -- --run tests/unit/calculo.test.ts e guardar a saída (RN10, RN11, RN12).
3. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160.
4. Digitar 14,00 em Comprimento total das paredes e 2,70 em Altura das paredes.
5. Ler, no cartão Resultado, os valores de Área das paredes, Porta e janela e Área a pintar.
6. Fotografar a Tela T1 com o cartão Resultado preenchido (print).

**Evidência (texto):** Teste CA4 ✓ e calculo.test.ts ✓. Cartão Resultado: Área das paredes 37,80 m², Porta e janela 2,88 m², Área a pintar 34,92 m². Peso computado no print: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme. · [textos/CT4-2.txt](textos/CT4-2.txt)

```
$ cd repos/sd-demo-calculadora-de-tinta && E2E_WORKERS=1 npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:27:54Z, saída completa uma vez para todos os casos desta volta
Trecho literal da saída com os testes de resultado.spec.ts (CA4:):
  ✓  19 [chromium] › tests/e2e/resultado.spec.ts:5:3 › História: ver áreas, litros, galões e custo › CA4: áreas das paredes, da porta e janela e área a pintar (343ms)
Totais da execução:
Running 33 tests using 1 worker
  33 passed (17.9s)

$ cd repos/sd-demo-calculadora-de-tinta && npm test -- --run   # executado em 2026-12-14T15:27:53Z
Trecho literal da saída:
 ✓ tests/unit/calculo.test.ts (25 tests) 16ms
 Test Files  5 passed (5)
      Tests  52 passed (52)

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:28:46Z:
$ node /tmp/evid/casos2.cjs CT4
Leituras literais:
{
 "paredes": "Área das paredes\n14,00 m × 2,70 m\n37,80 m²",
 "aberturas": "Porta e janela\ndescontadas da área\n2,88 m²",
 "pintar": "Área a pintar\n34,92 m²"
}

Peso computado no momento de cada print (getComputedStyle; document.fonts carregadas: Work Sans 300, Work Sans 500, Work Sans 600, Work Sans 700, Work Sans 800):
prints/CT4-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 2,88 m² font-weight 600, 17px, "Work Sans", sans-serif; 34,92 m² font-weight 600, 17px, "Work Sans", sans-serif; 6,984 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 379,80 700; Custo estimado Custo estimado 600.
T1-S11-L11 pede os valores "negrito, mais pesados que os rótulos" (como_medir: getComputedStyle font-weight comparado) e as Especificações de tela 2bd2565a e b47d2ba2 registram em faltas "Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação.": a relação escrita (valores mais pesados que os rótulos) se cumpre em cada print acima; não há valor absoluto escrito para comparar com o computado.
```

**Evidência (print):** Cartão Resultado com 37,80 m², 2,88 m² e 34,92 m². · [prints/CT4-2.png](prints/CT4-2.png)

![Cartão Resultado com 37,80 m², 2,88 m² e 34,92 m².](prints/CT4-2.png)

**Evidência (gif):** Jornada da história H7 nesta volta (CT4, CT5), 6 quadros. · [gifs/H7-2.gif](gifs/H7-2.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

### CT5 · CA5 · Aprovado

**Requisito:** A abertura cuja medida foi zerada tem área zero e não é descontada da área das paredes; a outra abertura continua sendo descontada.

- **Resultado:** Aprovado
- **História:** H7 · Como consumidor, quero ver as áreas das paredes, das aberturas e a área a pintar para conhecer a superfície considerada na estimativa do cômodo.
- **Resultado esperado:** Passo 1: 37,80 m², 2,88 m² e 34,92 m². Porta zerada (print 1): Porta e janela 1,20 m² (só a janela descontada) e Área a pintar 36,60 m². Janela zerada (print 2): Porta e janela 1,68 m² (só a porta) e Área a pintar 36,12 m². Largura da porta vazia (print 3, D1): Porta e janela 1,20 m², Área a pintar 36,60 m², resultado completo exibido, campo Largura da porta continua vazio e nenhum aviso aparece. Altura da janela vazia (print 4, D1): 1,68 m² e 36,12 m², campo vazio, sem aviso. Os testes CA5 passam. Aprovado: todos esses valores e comportamentos observados. Reprovado: a abertura zerada ou vazia é descontada, a outra deixa de ser descontada, o resultado some, aparece aviso ou o campo vazio é preenchido sozinho. Bloqueado: npm ci, o Chromium ou o servidor não sobem, com a saída do erro.
- **Observado:** Partida 2,88 m² / 34,92 m²; largura da porta 0: 1,20 m² / 36,60 m²; altura da janela 0: 1,68 m² / 36,12 m²; largura da porta vazia: 1,20 m² / 36,60 m², campo vazio, sem aviso; altura da janela vazia: 1,68 m² / 36,12 m², campo vazio, sem aviso. Apoio: 2 testes CA5 ✓. Peso computado nos quatro prints: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme.
- **Defeitos:** DF1

**O que foi feito**

1. Abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160 e digitar 14,00 em Comprimento total das paredes e 2,70 em Altura das paredes; ler Área das paredes, Porta e janela e Área a pintar.
2. Trocar Largura da porta de 0,80 para 0; ler Porta e janela e Área a pintar e fotografar a Tela T1 (print 1).
3. Voltar Largura da porta para 0,80; trocar Altura da janela de 1,00 para 0; ler Porta e janela e Área a pintar e fotografar a Tela T1 (print 2).
4. Voltar Altura da janela para 1,00; apagar todo o conteúdo de Largura da porta, deixando-o vazio; ler Porta e janela, Área a pintar, o valor do campo Largura da porta e se aparece algum aviso; fotografar a Tela T1 (print 3).
5. Voltar Largura da porta para 0,80; apagar todo o conteúdo de Altura da janela, deixando-o vazio; ler Porta e janela, Área a pintar, o valor do campo e se aparece algum aviso; fotografar a Tela T1 (print 4).
6. Como apoio, rodar npm run test:e2e -- tests/e2e/resultado.spec.ts -g "CA5:" e guardar a saída.

**Evidência (texto):** Partida 2,88 m² / 34,92 m²; largura da porta 0: 1,20 m² / 36,60 m²; altura da janela 0: 1,68 m² / 36,12 m²; largura da porta vazia: 1,20 m² / 36,60 m², campo vazio, sem aviso; altura da janela vazia: 1,68 m² / 36,12 m², campo vazio, sem aviso. Apoio: 2 testes CA5 ✓. Peso computado nos quatro prints: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme. · [textos/CT5-2.txt](textos/CT5-2.txt)

```

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:28:48Z:
$ node /tmp/evid/casos2.cjs CT5
Leituras literais:
{
 "passos": [
  {
   "estado": "partida",
   "aberturas": "Porta e janela\ndescontadas da área\n2,88 m²",
   "pintar": "Área a pintar\n34,92 m²",
   "resultado_completo": true,
   "avisos": []
  },
  {
   "estado": "largura da porta 0",
   "aberturas": "Porta e janela\ndescontadas da área\n1,20 m²",
   "pintar": "Área a pintar\n36,60 m²",
   "resultado_completo": true,
   "avisos": [],
   "valor_campo": "0"
  },
  {
   "estado": "altura da janela 0",
   "aberturas": "Porta e janela\ndescontadas da área\n1,68 m²",
   "pintar": "Área a pintar\n36,12 m²",
   "resultado_completo": true,
   "avisos": [],
   "valor_campo": "0"
  },
  {
   "estado": "largura da porta vazia",
   "aberturas": "Porta e janela\ndescontadas da área\n1,20 m²",
   "pintar": "Área a pintar\n36,60 m²",
   "resultado_completo": true,
   "avisos": [],
   "valor_campo": ""
  },
  {
   "estado": "altura da janela vazia",
   "aberturas": "Porta e janela\ndescontadas da área\n1,68 m²",
   "pintar": "Área a pintar\n36,12 m²",
   "resultado_completo": true,
   "avisos": [],
   "valor_campo": ""
  }
 ]
}

Peso computado no momento de cada print (getComputedStyle; document.fonts carregadas: Work Sans 300, Work Sans 500, Work Sans 600, Work Sans 700, Work Sans 800):
prints/CT5-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 1,20 m² font-weight 600, 17px, "Work Sans", sans-serif; 36,60 m² font-weight 600, 17px, "Work Sans", sans-serif; 7,320 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 569,70 700; Custo estimado Custo estimado 600.
prints/CT5-p2-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 1,68 m² font-weight 600, 17px, "Work Sans", sans-serif; 36,12 m² font-weight 600, 17px, "Work Sans", sans-serif; 7,224 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 569,70 700; Custo estimado Custo estimado 600.
prints/CT5-p3-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 1,20 m² font-weight 600, 17px, "Work Sans", sans-serif; 36,60 m² font-weight 600, 17px, "Work Sans", sans-serif; 7,320 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 569,70 700; Custo estimado Custo estimado 600.
prints/CT5-p4-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 1,68 m² font-weight 600, 17px, "Work Sans", sans-serif; 36,12 m² font-weight 600, 17px, "Work Sans", sans-serif; 7,224 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 569,70 700; Custo estimado Custo estimado 600.
T1-S11-L11 pede os valores "negrito, mais pesados que os rótulos" (como_medir: getComputedStyle font-weight comparado) e as Especificações de tela 2bd2565a e b47d2ba2 registram em faltas "Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação.": a relação escrita (valores mais pesados que os rótulos) se cumpre em cada print acima; não há valor absoluto escrito para comparar com o computado.

Apoio:
$ cd repos/sd-demo-calculadora-de-tinta && E2E_WORKERS=1 npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:27:54Z, saída completa uma vez para todos os casos desta volta
Trecho literal da saída com os testes de resultado.spec.ts (CA5:):
  ✓  20 [chromium] › tests/e2e/resultado.spec.ts:16:3 › História: ver áreas, litros, galões e custo › CA5
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

**Evidência (print):** Print 1: largura da porta 0, Porta e janela 1,20 m², Área a pintar 36,60 m². · [prints/CT5-2.png](prints/CT5-2.png)

![Print 1: largura da porta 0, Porta e janela 1,20 m², Área a pintar 36,60 m².](prints/CT5-2.png)

**Evidência (print):** Print 2: altura da janela 0, 1,68 m² e 36,12 m². · [prints/CT5-p2-2.png](prints/CT5-p2-2.png)

![Print 2: altura da janela 0, 1,68 m² e 36,12 m².](prints/CT5-p2-2.png)

**Evidência (print):** Print 3: largura da porta vazia (campo vazio), 1,20 m² e 36,60 m², sem aviso. · [prints/CT5-p3-2.png](prints/CT5-p3-2.png)

![Print 3: largura da porta vazia (campo vazio), 1,20 m² e 36,60 m², sem aviso.](prints/CT5-p3-2.png)

**Evidência (print):** Print 4: altura da janela vazia (campo vazio), 1,68 m² e 36,12 m², sem aviso. · [prints/CT5-p4-2.png](prints/CT5-p4-2.png)

![Print 4: altura da janela vazia (campo vazio), 1,68 m² e 36,12 m², sem aviso.](prints/CT5-p4-2.png)

**Evidência (gif):** Jornada da história H7 nesta volta (CT4, CT5), 6 quadros. · [gifs/H7-2.gif](gifs/H7-2.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

### CT6 · CA6 · Aprovado

**Requisito:** A tela mostra 6,984 L, 2 galões de 3,6 L, R$ 379,80 e sobra de 0,216 L. Para cada linha, litros = área × demãos ÷ rendimento; galões = litros ÷ 3,6 arredondado para cima; custo = galões × preço e sobra = galões × 3,6 − litros. O catálogo usa rendimento e preço respectivamente 12 e R$ 159,90 para Rende &amp; Cobre Muito, 10 e R$ 189,90 para Fosco Sempre Limpo e 9 e R$ 219,90 para Toque Fosco Completo.

- **Resultado:** Aprovado
- **História:** H8 · Como consumidor, quero ver os litros necessários, a quantidade de galões, o custo e a sobra para estimar a compra. A versão considera somente galões de 3,6 L.
- **Resultado esperado:** Os 3 testes CA6 passam e os de unidade passam. Pelas fórmulas do CA6 (litros = área × demãos ÷ rendimento; galões = litros ÷ 3,6 arredondado para cima; custo = galões × preço; sobra = galões × 3,6 − litros) e o catálogo do CA6: Fosco Sempre Limpo (10 m²/L, R$ 189,90) mostra 6,984 L, 2 galões de 3,6 L, R$ 379,80 e sobra 0,216 L; Rende &amp; Cobre Muito (12, R$ 159,90) mostra 5,820 L, 2 galões de 3,6 L, R$ 319,80 e sobra 1,380 L; Toque Fosco Completo (9, R$ 219,90) mostra 7,760 L, 3 galões de 3,6 L, R$ 659,70 e sobra 3,040 L. Aprovado: todos os valores observados. Reprovado: o teste falha ou algum litro, galão, custo, sobra, rendimento ou preço difere. Bloqueado: npm ci, o Chromium ou o servidor não sobem, com a saída do erro.
- **Observado:** 3 testes CA6 ✓; calculo.test.ts e catalogo.test.ts ✓. Fosco Sempre Limpo: 2 galões de 3,6 L, 10 m² por litro, 6,984 L, R$ 379,80, sobra 0,216 L; Rende &amp; Cobre Muito: 2 galões, 12 m² por litro, 5,820 L, R$ 319,80, sobra 1,380 L; Toque Fosco Completo: 3 galões, 9 m² por litro, 7,760 L, R$ 659,70, sobra 3,040 L. Peso computado nos três prints: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme.
- **Defeitos:** DF1

**O que foi feito**

1. Rodar npm run test:e2e -- tests/e2e/resultado.spec.ts -g "CA6:" e guardar a saída (3 testes).
2. Rodar npm test -- --run tests/unit/calculo.test.ts tests/unit/catalogo.test.ts e guardar a saída (RN9, RN13 a RN16).
3. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160 e digitar 14,00 e 2,70 nas paredes.
4. Com Fosco Sempre Limpo e 2 demãos, ler o destaque de galões, Tinta necessária, Custo estimado e o rodapé (preço e sobra); fotografar o cartão Resultado (print 1).
5. Selecionar Rende &amp; Cobre Muito (2 demãos); ler os mesmos valores e o rendimento exibido; fotografar o cartão Resultado (print 2).
6. Selecionar Toque Fosco Completo (2 demãos); ler os mesmos valores e o rendimento exibido; fotografar o cartão Resultado (print 3).

**Evidência (texto):** 3 testes CA6 ✓; calculo.test.ts e catalogo.test.ts ✓. Fosco Sempre Limpo: 2 galões de 3,6 L, 10 m² por litro, 6,984 L, R$ 379,80, sobra 0,216 L; Rende &amp; Cobre Muito: 2 galões, 12 m² por litro, 5,820 L, R$ 319,80, sobra 1,380 L; Toque Fosco Completo: 3 galões, 9 m² por litro, 7,760 L, R$ 659,70, sobra 3,040 L. Peso computado nos três prints: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme. · [textos/CT6-2.txt](textos/CT6-2.txt)

```
$ cd repos/sd-demo-calculadora-de-tinta && E2E_WORKERS=1 npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:27:54Z, saída completa uma vez para todos os casos desta volta
Trecho literal da saída com os testes de resultado.spec.ts (CA6:):
  ✓  22 [chromium] › tests/e2e/resultado.spec.ts:34:3 › História: ver áreas, litros, galões e custo › CA6: litros, galões, custo e sobra com Fosco Sempre Limpo e 2 demãos (461ms)
  ✓  23 [chromium] › tests/e2e/resultado.spec.ts:53:5 › História: ver áreas, litros, galões e custo › CA6: catálogo da linha Rende & Cobre Muito (463ms)
  ✓  24 [chromium] › tests/e2e/resultado.spec.ts:53:5 › História: ver áreas, litros, galões e custo › CA6: catálogo da linha Toque Fosco Completo (427ms)
Totais da execução:
Running 33 tests using 1 worker
  33 passed (17.9s)

$ cd repos/sd-demo-calculadora-de-tinta && npm test -- --run   # executado em 2026-12-14T15:27:53Z
Trecho literal da saída:
 ✓ tests/unit/calculo.test.ts (25 tests) 16ms
 ✓ tests/unit/catalogo.test.ts (5 tests) 8ms
 Test Files  5 passed (5)
      Tests  52 passed (52)

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:28:51Z:
$ node /tmp/evid/casos2.cjs CT6
Leituras literais:
{
 "linhas": [
  {
   "linha": "Fosco Sempre Limpo",
   "cartao": "Resultado | 2 galões de 3,6 L | Fosco Sempre Limpo · 2 demãos | Área das paredes | 14,00 m × 2,70 m | 37,80 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 34,92 m² | Tinta necessária | 10 m² por litro, por demão | 6,984 L | Custo estimado | R$ 379,80 | 2 galões de R$ 189,90. Sobram 0,216 L."
  },
  {
   "linha": "Rende & Cobre Muito",
   "cartao": "Resultado | 2 galões de 3,6 L | Rende & Cobre Muito · 2 demãos | Área das paredes | 14,00 m × 2,70 m | 37,80 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 34,92 m² | Tinta necessária | 12 m² por litro, por demão | 5,820 L | Custo estimado | R$ 319,80 | 2 galões de R$ 159,90. Sobram 1,380 L."
  },
  {
   "linha": "Toque Fosco Completo",
   "cartao": "Resultado | 3 galões de 3,6 L | Toque Fosco Completo · 2 demãos | Área das paredes | 14,00 m × 2,70 m | 37,80 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 34,92 m² | Tinta necessária | 9 m² por litro, por demão | 7,760 L | Custo estimado | R$ 659,70 | 3 galões de R$ 219,90. Sobram 3,040 L."
  }
 ]
}

Peso computado no momento de cada print (getComputedStyle; document.fonts carregadas: Work Sans 300, Work Sans 500, Work Sans 600, Work Sans 700, Work Sans 800):
prints/CT6-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 2,88 m² font-weight 600, 17px, "Work Sans", sans-serif; 34,92 m² font-weight 600, 17px, "Work Sans", sans-serif; 6,984 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 379,80 700; Custo estimado Custo estimado 600.
prints/CT6-p2-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 2,88 m² font-weight 600, 17px, "Work Sans", sans-serif; 34,92 m² font-weight 600, 17px, "Work Sans", sans-serif; 5,820 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 319,80 700; Custo estimado Custo estimado 600.
prints/CT6-p3-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 2,88 m² font-weight 600, 17px, "Work Sans", sans-serif; 34,92 m² font-weight 600, 17px, "Work Sans", sans-serif; 7,760 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 659,70 700; Custo estimado Custo estimado 600.
T1-S11-L11 pede os valores "negrito, mais pesados que os rótulos" (como_me
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

**Evidência (print):** Print 1: Fosco Sempre Limpo, 2 demãos, 6,984 L, R$ 379,80. · [prints/CT6-2.png](prints/CT6-2.png)

![Print 1: Fosco Sempre Limpo, 2 demãos, 6,984 L, R$ 379,80.](prints/CT6-2.png)

**Evidência (print):** Print 2: Rende &amp; Cobre Muito, 5,820 L, R$ 319,80. · [prints/CT6-p2-2.png](prints/CT6-p2-2.png)

![Print 2: Rende &amp; Cobre Muito, 5,820 L, R$ 319,80.](prints/CT6-p2-2.png)

**Evidência (print):** Print 3: Toque Fosco Completo, 7,760 L, 3 galões, R$ 659,70. · [prints/CT6-p3-2.png](prints/CT6-p3-2.png)

![Print 3: Toque Fosco Completo, 7,760 L, 3 galões, R$ 659,70.](prints/CT6-p3-2.png)

**Evidência (gif):** Jornada da história H8 nesta volta (CT6), 4 quadros. · [gifs/H8-2.gif](gifs/H8-2.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

### CT7 · CA7 · Aprovado

**Requisito:** O resultado correspondente à alteração é atualizado automaticamente em menos de 1 segundo, sem botão de calcular.

- **Resultado:** Aprovado
- **História:** H9 · Como consumidor, quero que o resultado seja atualizado automaticamente quando altero um campo para acompanhar a estimativa, com atualização em menos de 1 segundo.
- **Resultado esperado:** Os 3 testes passam, com cada tempo medido abaixo de 1000 ms, na máquina e no Chromium registrados no passo 1. Não existe botão de calcular: os botões são só as opções de linha, de demãos e LIMPAR. Sem clique, o resultado muda sozinho: print 1 com 34,92 m², 6,984 L, 2 galões e R$ 379,80; print 2 (14,00 × 3,00) com Área das paredes 42,00 m², Área a pintar 39,12 m², 7,824 L, 3 galões de 3,6 L e R$ 569,70; print 3 (Toque Fosco Completo, 3 demãos, 39,12 m²) com 13,040 L, 4 galões de 3,6 L e R$ 879,60. Aprovado: tudo isso observado. Reprovado: algum tempo ≥ 1000 ms, existe botão de calcular ou o resultado não muda sozinho ou muda para outro valor. Bloqueado: npm ci, o Chromium ou o servidor não sobem, ou a máquina não pôde ser identificada, com a saída do erro.
- **Observado:** Máquina (Linux x86\_64, 48 CPUs AMD EPYC 9254, Alpine Linux v3.21) e Chromium 136.0.7103.113; E2E\_WORKERS=1 npm run test:e2e: 3 testes CA7 ✓ (cada ação abaixo de 1000 ms pela asserção do teste; 33 passed). Sem clique em botão: 14,00 × 2,70 → 34,92 m², 6,984 L, R$ 379,80; altura 3,00 → 42,00 m², 39,12 m², 7,824 L, 3 galões, R$ 569,70; Toque Fosco Completo e 3 demãos → 13,040 L, 4 galões, R$ 879,60. Peso computado nos três prints: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme.
- **Defeitos:** DF1

**O que foi feito**

1. Registrar a máquina e o navegador: uname -a; nproc; grep -m1 'model name' /proc/cpuinfo; head -2 /etc/os-release; e a versão do Chromium usada pelo Playwright (npx playwright --version e browser.version()).
2. Rodar npm run test:e2e -- tests/e2e/desempenho.spec.ts -g "CA7:" e guardar a saída (3 testes: sem botão de calcular, cada campo em menos de 1 s, linha e demãos em menos de 1 s, incluindo Toque Fosco Completo e 3 demãos), com os tempos medidos que o teste imprimir.
3. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160, digitar 14,00 e 2,70 nas paredes e fotografar o cartão Resultado (print 1).
4. Listar os botões da página (texto e papel) e conferir se algum é de calcular.
5. Trocar Altura das paredes de 2,70 para 3,00, sem clicar em nada; fotografar o cartão Resultado (print 2).
6. Selecionar Toque Fosco Completo e a demão 3; fotografar o cartão Resultado (print 3).

**Evidência (texto):** Máquina (Linux x86\_64, 48 CPUs AMD EPYC 9254, Alpine Linux v3.21) e Chromium 136.0.7103.113; E2E\_WORKERS=1 npm run test:e2e: 3 testes CA7 ✓ (cada ação abaixo de 1000 ms pela asserção do teste; 33 passed). Sem clique em botão: 14,00 × 2,70 → 34,92 m², 6,984 L, R$ 379,80; altura 3,00 → 42,00 m², 39,12 m², 7,824 L, 3 galões, R$ 569,70; Toque Fosco Completo e 3 demãos → 13,040 L, 4 galões, R$ 879,60. Peso computado nos três prints: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme. · [textos/CT7-3.txt](textos/CT7-3.txt)

```
Máquina e navegador:
$ uname -a
Linux 4e6a1142-1b5f-48db-907b-f7963ae614aa 6.8.0-151-generic #151-Ubuntu SMP PREEMPT_DYNAMIC Wed Nov 11 01:28:36 UTC 2026 x86_64 Linux
$ nproc
48
$ grep -m1 'model name' /proc/cpuinfo
model name	: AMD EPYC 9254 24-Core Processor
$ grep PRETTY_NAME /etc/os-release
PRETTY_NAME="Alpine Linux v3.21"
$ /usr/lib/chromium/chromium --version
Chromium 136.0.7103.113 
$ npx playwright --version
Version 1.66.0
$ cat ~/.cache/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell
#!/bin/sh
exec /usr/lib/chromium/chromium --no-sandbox "$@"

$ cd repos/sd-demo-calculadora-de-tinta && E2E_WORKERS=1 npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:27:54Z, saída completa uma vez para todos os casos desta volta
Trecho literal da saída com os testes de desempenho.spec.ts (CA7:):
  ✓   1 [chromium] › tests/e2e/desempenho.spec.ts:13:3 › CA7: atualização automática em menos de 1 segundo, sem botão de calcular › não há botão de calcular (570ms)
  ✓   2 [chromium] › tests/e2e/desempenho.spec.ts:29:3 › CA7: atualização automática em menos de 1 segundo, sem botão de calcular › cada campo de medida atualiza o resultado em menos de 1 s (528ms)
  ✓   3 [chromium] › tests/e2e/desempenho.spec.ts:48:3 › CA7: atualização automática em menos de 1 segundo, sem botão de calcular › trocar a linha e as demãos atualiza em menos de 1 s (inclui Toque Fosco Completo e 3 demãos) (561ms)
Totais da execução:
Running 33 tests using 1 worker
  33 passed (17.9s)

Observação: o teste não imprime os tempos medidos; ele afirma expect(ms).toBeLessThan(1000) em cada ação.

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:28:54Z:
$ node /tmp/evid/casos2.cjs CT7
Leituras literais:
{
 "p1": "Resultado | 2 galões de 3,6 L | Fosco Sempre Limpo · 2 demãos | Área das paredes | 14,00 m × 2,70 m | 37,80 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 34,92 m² | Tinta necessária | 10 m² por litro, por demão | 6,984 L | Custo estimado | R$ 379,80 | 2 galões de R$ 189,90. Sobram 0,216 L.",
 "botoes": [
  {
   "texto": "Rende & Cobre Muito",
   "papel": "radio"
  },
  {
   "texto": "Fosco Sempre Limpo",
   "papel": "radio"
  },
  {
   "texto": "Toque Fosco Completo",
   "papel": "radio"
  },
  {
   "texto": "1 demão",
   "papel": "radio"
  },
  {
   "texto": "2 demãos",
   "papel": "radio"
  },
  {
   "texto": "3 demãos",
   "papel": "radio"
  },
  {
   "texto": "LIMPAR",
   "papel": "button"
  }
 ],
 "p2": "Resultado | 3 galões de 3,6 L | Fosco Sempre Limpo · 2 demãos | Área das paredes | 14,00 m × 3,00 m | 42,00 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 39,12 m² | Tinta necessária | 10 m² por litro, por demão | 7,824 L | Custo estimado | R$ 569,70 | 3 galões de R$ 189,90. Sobram 2,976 L.",
 "p3": "Resultado | 4 galões de 3,6 L | Toque Fosco Completo · 3 demãos | Área das paredes | 14,00 m × 3,00 m | 42,00 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 39,12 m² | Tinta necessária | 9 m² por litro, por demão | 13,040 L | Custo estimado | R$ 879,60 | 4 galões de R$ 219,90. Sobram 1,360 L."
}

Peso computado no momento de cada print (getComputedStyle; document.fonts carregadas: Work Sans 300, Work Sans 500, Work Sans 600, Work Sans 700, Work Sans 800):
prints/CT7-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 2,88 m² font-weight 600, 17px, "Work Sans", sans-serif; 34,92 m² font-weight 600, 17px, "Work Sans", sans-serif; 6,984 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 379,80 700; Custo estimado Custo estimado 600.
prints/CT7-p2-2.png: valores do detalhamento 42,00 m² font-weight 600, 17px, "Work Sans", sans-serif; 2,88 m² font-weig
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

**Evidência (print):** Print 1: 14,00 × 2,70, 34,92 m², 6,984 L, R$ 379,80. · [prints/CT7-2.png](prints/CT7-2.png)

![Print 1: 14,00 × 2,70, 34,92 m², 6,984 L, R$ 379,80.](prints/CT7-2.png)

**Evidência (print):** Print 2: altura 3,00, 42,00 m², 39,12 m², 7,824 L, R$ 569,70. · [prints/CT7-p2-2.png](prints/CT7-p2-2.png)

![Print 2: altura 3,00, 42,00 m², 39,12 m², 7,824 L, R$ 569,70.](prints/CT7-p2-2.png)

**Evidência (print):** Print 3: Toque Fosco Completo e 3 demãos, 13,040 L, 4 galões, R$ 879,60. · [prints/CT7-p3-2.png](prints/CT7-p3-2.png)

![Print 3: Toque Fosco Completo e 3 demãos, 13,040 L, 4 galões, R$ 879,60.](prints/CT7-p3-2.png)

**Evidência (gif):** Jornada da história H9 nesta volta (CT7), 3 quadros. · [gifs/H9-2.gif](gifs/H9-2.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

### CT8 · CA8 · Aprovado

**Requisito:** Não há resultado e aparece exatamente: "Informe o comprimento total e a altura das paredes para ver o resultado."

- **Resultado:** Aprovado
- **História:** H10 · Como consumidor, quero receber orientação em vez de resultado quando faltarem as medidas necessárias das paredes, para saber que o cálculo ainda não está disponível.
- **Resultado esperado:** Os 5 testes CA8 passam. Nas cinco situações (ao abrir; altura vazia; altura 0; comprimento 0; comprimento vazio) o cartão Resultado não mostra área, litros, galões, custo nem sobra e mostra exatamente: "Informe o comprimento total e a altura das paredes para ver o resultado." Aprovado: tudo isso observado. Reprovado: algum número de resultado aparece, o texto difere em qualquer caractere ou não aparece. Bloqueado: npm ci, o Chromium ou o servidor não sobem, com a saída do erro.
- **Observado:** 5 testes CA8 ✓. Nas cinco situações o cartão mostra só "Informe o comprimento total e a altura das paredes para ver o resultado.", sem números.

**O que foi feito**

1. Rodar npm run test:e2e -- tests/e2e/resultado.spec.ts -g "CA8:" e guardar a saída (5 testes: ao abrir, comprimento vazio, altura vazia, comprimento 0, altura 0).
2. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160, sem digitar nada; ler o conteúdo do cartão Resultado e fotografar a Tela T1 (print 1).
3. Digitar 14,00 em Comprimento total das paredes, com Altura vazia; ler o cartão Resultado.
4. Digitar 0 em Altura das paredes (comprimento 14,00); ler o cartão Resultado e fotografar o cartão (print 2).
5. Trocar para Comprimento 0 e Altura 2,70; ler o cartão Resultado.
6. Apagar o Comprimento (vazio) com Altura 2,70; ler o cartão Resultado.

**Evidência (texto):** Saída dos testes e cartão em cada situação. · [textos/CT8.txt](textos/CT8.txt)

```
$ cd repos/sd-demo-calculadora-de-tinta && npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:02:45Z, saída completa uma vez para todos os casos
Trecho literal da saída com os testes de resultado.spec.ts (CA8:):
  ✓  25 [chromium] › tests/e2e/resultado.spec.ts:75:5 › História: ver áreas, litros, galões e custo › CA8: orientação quando ao abrir (1.6s)
  ✓  26 [chromium] › tests/e2e/resultado.spec.ts:75:5 › História: ver áreas, litros, galões e custo › CA8: orientação quando comprimento vazio (1.6s)
  ✓  27 [chromium] › tests/e2e/resultado.spec.ts:75:5 › História: ver áreas, litros, galões e custo › CA8: orientação quando altura vazia (1.5s)
  ✓  28 [chromium] › tests/e2e/resultado.spec.ts:75:5 › História: ver áreas, litros, galões e custo › CA8: orientação quando comprimento 0 (1.8s)
  ✓  29 [chromium] › tests/e2e/resultado.spec.ts:75:5 › História: ver áreas, litros, galões e custo › CA8: orientação quando altura 0 (1.7s)
Totais da execução:
  1 failed
  32 passed (33.4s)

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:07:38Z. Leituras literais:
{
 "situacoes": [
  {
   "situacao": "ao abrir",
   "cartao": "Resultado | Informe o comprimento total e a altura das paredes para ver o resultado.",
   "tem_resultado": false
  },
  {
   "situacao": "comprimento 14,00, altura vazia",
   "cartao": "Resultado | Informe o comprimento total e a altura das paredes para ver o resultado.",
   "tem_resultado": false
  },
  {
   "situacao": "comprimento 14,00, altura 0",
   "cartao": "Resultado | Informe o comprimento total e a altura das paredes para ver o resultado.",
   "tem_resultado": false
  },
  {
   "situacao": "comprimento 0, altura 2,70",
   "cartao": "Resultado | Informe o comprimento total e a altura das paredes para ver o resultado.",
   "tem_resultado": false
  },
  {
   "situacao": "comprimento vazio, altura 2,70",
   "cartao": "Resultado | Informe o comprimento total e a altura das paredes para ver o resultado.",
   "tem_resultado": false
  }
 ]
}
```

**Evidência (print):** Ao abrir. · [prints/CT8.png](prints/CT8.png)

![Ao abrir.](prints/CT8.png)

**Evidência (print):** 14,00 e altura 0. · [prints/CT8-p2.png](prints/CT8-p2.png)

![14,00 e altura 0.](prints/CT8-p2.png)

**Evidência (gif):** Jornada da H10. · [gifs/H10.gif](gifs/H10.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

### CT9 · CA9 · Aprovado

**Requisito:** Não há resultado e aparece exatamente: "A porta e a janela somam mais que as paredes. Revise as medidas."

- **Resultado:** Aprovado
- **História:** H11 · Como consumidor, quero receber orientação em vez de resultado quando as áreas da porta e da janela forem iguais ou superiores às das paredes, para não usar uma estimativa inviável.
- **Resultado esperado:** Prints 1 e 2 (1,00 × 1,00 e 2,88 × 1,00): o cartão Resultado não mostra área, litros, galões, custo nem sobra e mostra exatamente: "A porta e a janela somam mais que as paredes. Revise as medidas." Print 3 (2,89 × 1,00): a mensagem some e o resultado aparece, com Área a pintar 0,01 m². O teste CA9 passa. A aparência do estado de erro (posição, cor, tamanho do texto) não tem linha da Especificação: o print 1 vai ao PM sem comparação. Aprovado: tudo isso observado. Reprovado: algum número de resultado aparece nos prints 1 ou 2, o texto difere em qualquer caractere ou não aparece, ou a mensagem persiste no print 3. Bloqueado: npm ci, o Chromium ou o servidor não sobem, com a saída do erro.
- **Observado:** 1,00 × 1,00 e 2,88 × 1,00: cartão só com 'A porta e a janela somam mais que as paredes. Revise as medidas.', sem números; 2,89 × 1,00: a mensagem some e aparece o resultado com Área a pintar 0,01 m² (mostra '1 galões de 3,6 L', ressalva A14 não testada). Apoio: teste CA9 ✓. Peso computado no print 3: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida); prints 1 e 2 sem detalhamento. Comportamento conforme.
- **Defeitos:** DF1

**O que foi feito**

1. Abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160 e digitar 1,00 em Comprimento total das paredes e 1,00 em Altura das paredes (paredes 1,00 m² contra aberturas 2,88 m²).
2. Ler o conteúdo inteiro do cartão Resultado e fotografar a Tela T1 inteira no estado de erro (print 1).
3. Trocar para 2,88 no comprimento e 1,00 na altura (paredes 2,88 m², igual às aberturas); ler o cartão Resultado e fotografar o cartão (print 2).
4. Trocar o comprimento para 2,89 (paredes 2,89 m², maior que 2,88 m²); ler o cartão Resultado e fotografar o cartão (print 3).
5. Como apoio, rodar npm run test:e2e -- tests/e2e/resultado.spec.ts -g "CA9:" e guardar a saída.

**Evidência (texto):** 1,00 × 1,00 e 2,88 × 1,00: cartão só com 'A porta e a janela somam mais que as paredes. Revise as medidas.', sem números; 2,89 × 1,00: a mensagem some e aparece o resultado com Área a pintar 0,01 m² (mostra '1 galões de 3,6 L', ressalva A14 não testada). Apoio: teste CA9 ✓. Peso computado no print 3: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida); prints 1 e 2 sem detalhamento. Comportamento conforme. · [textos/CT9-2.txt](textos/CT9-2.txt)

```

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:28:56Z:
$ node /tmp/evid/casos2.cjs CT9
Leituras literais:
{
 "situacoes": [
  {
   "situacao": "1,00 × 1,00",
   "cartao": "Resultado | A porta e a janela somam mais que as paredes. Revise as medidas.",
   "tem_resultado": false
  },
  {
   "situacao": "2,88 × 1,00",
   "cartao": "Resultado | A porta e a janela somam mais que as paredes. Revise as medidas.",
   "tem_resultado": false
  },
  {
   "situacao": "2,89 × 1,00",
   "cartao": "Resultado | 1 galões de 3,6 L | Fosco Sempre Limpo · 2 demãos | Área das paredes | 2,89 m × 1,00 m | 2,89 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 0,01 m² | Tinta necessária | 10 m² por litro, por demão | 0,002 L | Custo estimado | R$ 189,90 | 1 galões de R$ 189,90. Sobram 3,598 L.",
   "tem_resultado": true
  }
 ]
}

Peso computado no momento de cada print (getComputedStyle; document.fonts carregadas: Work Sans 300, Work Sans 500, Work Sans 600, Work Sans 700, Work Sans 800):
prints/CT9-2.png: sem detalhamento na tela (nenhum .detalhe-valor).
prints/CT9-p2-2.png: sem detalhamento na tela (nenhum .detalhe-valor).
prints/CT9-p3-2.png: valores do detalhamento 2,89 m² font-weight 600, 17px, "Work Sans", sans-serif; 2,88 m² font-weight 600, 17px, "Work Sans", sans-serif; 0,01 m² font-weight 600, 17px, "Work Sans", sans-serif; 0,002 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 189,90 700; Custo estimado Custo estimado 600.
T1-S11-L11 pede os valores "negrito, mais pesados que os rótulos" (como_medir: getComputedStyle font-weight comparado) e as Especificações de tela 2bd2565a e b47d2ba2 registram em faltas "Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação.": a relação escrita (valores mais pesados que os rótulos) se cumpre em cada print acima; não há valor absoluto escrito para comparar com o computado.

Apoio:
$ cd repos/sd-demo-calculadora-de-tinta && E2E_WORKERS=1 npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:27:54Z, saída completa uma vez para todos os casos desta volta
Trecho literal da saída com os testes de resultado.spec.ts (CA9:):
  ✓  30 [chromium] › tests/e2e/resultado.spec.ts:83:3 › História: ver áreas, litros, galões e custo › CA9: mensagem quando porta e janela somam área igual ou maior que a das paredes (372ms)
Totais da execução:
Running 33 tests using 1 worker
  33 passed (17.9s)
```

**Evidência (print):** Print 1: estado de erro (1,00 × 1,00), para o PM ver no aceite; sem linha da Especificação para comparar. · [prints/CT9-2.png](prints/CT9-2.png)

![Print 1: estado de erro (1,00 × 1,00), para o PM ver no aceite; sem linha da Especificação para comparar.](prints/CT9-2.png)

**Evidência (print):** Print 2: 2,88 × 1,00, mesma mensagem, sem números. · [prints/CT9-p2-2.png](prints/CT9-p2-2.png)

![Print 2: 2,88 × 1,00, mesma mensagem, sem números.](prints/CT9-p2-2.png)

**Evidência (print):** Print 3: 2,89 × 1,00, Área a pintar 0,01 m². · [prints/CT9-p3-2.png](prints/CT9-p3-2.png)

![Print 3: 2,89 × 1,00, Área a pintar 0,01 m².](prints/CT9-p3-2.png)

**Evidência (gif):** Jornada da história H11 nesta volta (CT9), 4 quadros. · [gifs/H11-2.gif](gifs/H11-2.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

### CT10 · CA10 · Aprovado

**Requisito:** A tela volta ao estado de abertura: comprimento e altura das paredes vazios; porta 0,80 × 2,10 m; janela 1,20 × 1,00 m; Fosco Sempre Limpo e 2 demãos; sem resultado e com orientação para informar as paredes.

- **Resultado:** Aprovado
- **História:** H12 · Como consumidor, quero usar Limpar para restaurar a tela ao estado de abertura e começar novamente dentro do escopo de um cômodo.
- **Resultado esperado:** O teste CA10 passa. Depois de LIMPAR a tela volta ao estado de abertura: Comprimento total e Altura das paredes vazios; porta 0,80 × 2,10; janela 1,20 × 1,00; Fosco Sempre Limpo e 2 demãos selecionados; sem resultado e com a orientação "Informe o comprimento total e a altura das paredes para ver o resultado." Aprovado: tudo isso observado no print 2. Reprovado: o teste falha ou algum campo, escolha ou o cartão Resultado não volta ao estado de abertura. Bloqueado: npm ci, o Chromium ou o servidor não sobem, com a saída do erro.
- **Observado:** Teste CA10 ✓. Antes: 14,00, 2,70, 0,90, 2,00, 1,50, 1,20, Toque Fosco Completo e 3 demãos. Depois de LIMPAR: paredes vazias, porta 0,80 e 2,10, janela 1,20 e 1,00, Fosco Sempre Limpo e 2 demãos selecionados, cartão só com a orientação. Peso computado no print 1: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme.
- **Defeitos:** DF1

**O que foi feito**

1. Rodar npm run test:e2e -- tests/e2e/medidas.spec.ts -g "CA10:" e guardar a saída.
2. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160.
3. Digitar 14,00 e 2,70 nas paredes, 0,90 e 2,00 na porta, 1,50 e 1,20 na janela.
4. Selecionar Toque Fosco Completo e a demão 3; fotografar a Tela T1 inteira antes de limpar (print 1).
5. Clicar em LIMPAR.
6. Ler o valor dos seis campos, a linha e a demão selecionadas e o conteúdo do cartão Resultado; fotografar a Tela T1 inteira depois de limpar (print 2).

**Evidência (texto):** Teste CA10 ✓. Antes: 14,00, 2,70, 0,90, 2,00, 1,50, 1,20, Toque Fosco Completo e 3 demãos. Depois de LIMPAR: paredes vazias, porta 0,80 e 2,10, janela 1,20 e 1,00, Fosco Sempre Limpo e 2 demãos selecionados, cartão só com a orientação. Peso computado no print 1: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme. · [textos/CT10-2.txt](textos/CT10-2.txt)

```
$ cd repos/sd-demo-calculadora-de-tinta && E2E_WORKERS=1 npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:27:54Z, saída completa uma vez para todos os casos desta volta
Trecho literal da saída com os testes de medidas.spec.ts (CA10:):
  ✓  12 [chromium] › tests/e2e/medidas.spec.ts:59:3 › História: informar as medidas do cômodo › CA10: Limpar volta a tela ao estado de abertura (484ms)
Totais da execução:
Running 33 tests using 1 worker
  33 passed (17.9s)

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:28:59Z:
$ node /tmp/evid/casos2.cjs CT10
Leituras literais:
{
 "antes": {
  "valores": {
   "Comprimento total das paredes": "14,00",
   "Altura das paredes": "2,70",
   "Largura da porta": "0,90",
   "Altura da porta": "2,00",
   "Largura da janela": "1,50",
   "Altura da janela": "1,20"
  },
  "escolhas": [
   {
    "nome": "Rende & Cobre Muito",
    "checked": "false"
   },
   {
    "nome": "Fosco Sempre Limpo",
    "checked": "false"
   },
   {
    "nome": "Toque Fosco Completo",
    "checked": "true"
   },
   {
    "nome": "1 demão",
    "checked": "false"
   },
   {
    "nome": "2 demãos",
    "checked": "false"
   },
   {
    "nome": "3 demãos",
    "checked": "true"
   }
  ],
  "cartao": "Resultado | 4 galões de 3,6 L | Toque Fosco Completo · 3 demãos | Área das paredes | 14,00 m × 2,70 m | 37,80 m² | Porta e janela | descontadas da área | 3,60 m² | Área a pintar | 34,20 m² | Tinta necessária | 9 m² por litro, por demão | 11,400 L | Custo estimado | R$ 879,60 | 4 galões de R$ 219,90. Sobram 3,000 L."
 },
 "depois": {
  "valores": {
   "Comprimento total das paredes": "",
   "Altura das paredes": "",
   "Largura da porta": "0,80",
   "Altura da porta": "2,10",
   "Largura da janela": "1,20",
   "Altura da janela": "1,00"
  },
  "escolhas": [
   {
    "nome": "Rende & Cobre Muito",
    "checked": "false"
   },
   {
    "nome": "Fosco Sempre Limpo",
    "checked": "true"
   },
   {
    "nome": "Toque Fosco Completo",
    "checked": "false"
   },
   {
    "nome": "1 demão",
    "checked": "false"
   },
   {
    "nome": "2 demãos",
    "checked": "true"
   },
   {
    "nome": "3 demãos",
    "checked": "false"
   }
  ],
  "cartao": "Resultado | Informe o comprimento total e a altura das paredes para ver o resultado."
 }
}

Peso computado no momento de cada print (getComputedStyle; document.fonts carregadas: Work Sans 300, Work Sans 500, Work Sans 600, Work Sans 700, Work Sans 800):
prints/CT10-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 3,60 m² font-weight 600, 17px, "Work Sans", sans-serif; 34,20 m² font-weight 600, 17px, "Work Sans", sans-serif; 11,400 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 879,60 700; Custo estimado Custo estimado 600.
prints/CT10-p2-2.png: sem detalhamento na tela (nenhum .detalhe-valor).
T1-S11-L11 pede os valores "negrito, mais pesados que os rótulos" (como_medir: getComputedStyle font-weight comparado) e as Especificações de tela 2bd2565a e b47d2ba2 registram em faltas "Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação.": a relação escrita (valores mais pesados que os rótulos) se cumpre em cada print acima; não há valor absoluto escrito para comparar com o computado.
```

**Evidência (print):** Print 1: antes de limpar (Toque Fosco Completo, 3 demãos, 4 galões, R$ 879,60). · [prints/CT10-2.png](prints/CT10-2.png)

![Print 1: antes de limpar (Toque Fosco Completo, 3 demãos, 4 galões, R$ 879,60).](prints/CT10-2.png)

**Evidência (print):** Print 2: depois de LIMPAR, estado de abertura. · [prints/CT10-p2-2.png](prints/CT10-p2-2.png)

![Print 2: depois de LIMPAR, estado de abertura.](prints/CT10-p2-2.png)

**Evidência (gif):** Jornada da história H12 nesta volta (CT10, CT13), 6 quadros. · [gifs/H12-2.gif](gifs/H12-2.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

### CT11 · CA11 · Aprovado

**Requisito:** Os números usam vírgula decimal; áreas são exibidas com duas casas e m², litros com três casas e L, e custo em R$ com duas casas.

- **Resultado:** Aprovado
- **História:** H13 · Como consumidor, quero ver os números e unidades no formato brasileiro para compreender as medidas e os resultados da calculadora.
- **Resultado esperado:** Os testes CA11 e de formato passam. Todos os números usam vírgula decimal, nunca ponto decimal: áreas com duas casas e m² (37,80 m², 2,88 m², 34,92 m²); litros com três casas e L (6,984 L e sobra 0,216 L); custo em R$ com duas casas (R$ 379,80 e R$ 189,90 no rodapé). Aprovado: todos os textos com esse formato. Reprovado: algum número com ponto decimal, número de casas diferente ou unidade ausente ou trocada. Bloqueado: npm ci, o Chromium ou o servidor não sobem, com a saída do erro.
- **Observado:** Teste CA11 ✓ e formato.test.ts ✓. Textos: 37,80 m², 2,88 m², 34,92 m², 6,984 L, R$ 379,80 e '2 galões de R$ 189,90. Sobram 0,216 L.': vírgula decimal, duas casas nas áreas e no custo, três nos litros, unidades m², L e R$. Peso computado no print: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme.
- **Defeitos:** DF1

**O que foi feito**

1. Rodar npm run test:e2e -- tests/e2e/resultado.spec.ts -g "CA11:" e guardar a saída.
2. Rodar npm test -- --run tests/unit/formato.test.ts e guardar a saída.
3. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160 e digitar 14,00 e 2,70 nas paredes.
4. Ler o texto exibido de Área das paredes, Porta e janela, Área a pintar, Tinta necessária, Custo estimado e do rodapé (preço e sobra).
5. Fotografar o cartão Resultado (print).

**Evidência (texto):** Teste CA11 ✓ e formato.test.ts ✓. Textos: 37,80 m², 2,88 m², 34,92 m², 6,984 L, R$ 379,80 e '2 galões de R$ 189,90. Sobram 0,216 L.': vírgula decimal, duas casas nas áreas e no custo, três nos litros, unidades m², L e R$. Peso computado no print: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme. · [textos/CT11-2.txt](textos/CT11-2.txt)

```
$ cd repos/sd-demo-calculadora-de-tinta && E2E_WORKERS=1 npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:27:54Z, saída completa uma vez para todos os casos desta volta
Trecho literal da saída com os testes de resultado.spec.ts (CA11:):
  ✓  31 [chromium] › tests/e2e/resultado.spec.ts:95:3 › História: ver áreas, litros, galões e custo › CA11: formato dos números (vírgula decimal, casas e unidades) (428ms)
Totais da execução:
Running 33 tests using 1 worker
  33 passed (17.9s)

$ cd repos/sd-demo-calculadora-de-tinta && npm test -- --run   # executado em 2026-12-14T15:27:53Z
Trecho literal da saída:
 ✓ tests/unit/formato.test.ts (4 tests) 6ms
 Test Files  5 passed (5)
      Tests  52 passed (52)

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:29:01Z:
$ node /tmp/evid/casos2.cjs CT11
Leituras literais:
{
 "textos": {
  "area_paredes": "Área das paredes\n14,00 m × 2,70 m\n37,80 m²",
  "area_aberturas": "Porta e janela\ndescontadas da área\n2,88 m²",
  "area_pintar": "Área a pintar\n34,92 m²",
  "litros": "Tinta necessária\n10 m² por litro, por demão\n6,984 L",
  "custo": "Custo estimado\nR$ 379,80",
  "rodape": "2 galões de R$ 189,90. Sobram 0,216 L."
 }
}

Peso computado no momento de cada print (getComputedStyle; document.fonts carregadas: Work Sans 300, Work Sans 500, Work Sans 600, Work Sans 700, Work Sans 800):
prints/CT11-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 2,88 m² font-weight 600, 17px, "Work Sans", sans-serif; 34,92 m² font-weight 600, 17px, "Work Sans", sans-serif; 6,984 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 379,80 700; Custo estimado Custo estimado 600.
T1-S11-L11 pede os valores "negrito, mais pesados que os rótulos" (como_medir: getComputedStyle font-weight comparado) e as Especificações de tela 2bd2565a e b47d2ba2 registram em faltas "Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação.": a relação escrita (valores mais pesados que os rótulos) se cumpre em cada print acima; não há valor absoluto escrito para comparar com o computado.
```

**Evidência (print):** Cartão Resultado com os números no formato brasileiro. · [prints/CT11-2.png](prints/CT11-2.png)

![Cartão Resultado com os números no formato brasileiro.](prints/CT11-2.png)

**Evidência (gif):** Jornada da história H13 nesta volta (CT11), 3 quadros. · [gifs/H13-2.gif](gifs/H13-2.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

### CT12 · CA12 · Aprovado

**Requisito:** A tela segue os protótipos vazio e preenchido da pasta da iniciativa; os números das imagens são ilustrativos e os resultados exibidos seguem as regras de cálculo.

- **Resultado:** Aprovado
- **História:** H14 · Como consumidor, quero usar a calculadora em uma tela conforme os protótipos preenchido e vazio da iniciativa, para informar medidas e consultar a estimativa. Os números do protótipo são ilustrativos; a conferência é em 1440 px no Chromium.
- **Resultado esperado:** Cada seção igual às linhas da Especificação de tela e ao print do Material: T1-S01, T1-S02, T1-S03, T1-S04, T1-S05, T1-S06, T1-S07, T1-S08 e T1-S09 (estado vazio) iguais às 117 linhas da Especificação 2bd2565a e a M2; T1-S10, T1-S11, T1-S12 e T1-S13 (estado sucesso) iguais às 43 linhas da Especificação b47d2ba2 e a M1, com os valores das regras e não os da imagem (2 galões de 3,6 L; Fosco Sempre Limpo · 2 demãos; 37,80 m²; 2,88 m²; 34,92 m²; 6,984 L; R$ 379,80; 2 galões de R$ 189,90. Sobram 0,216 L.); T1-S12-L4 com zero pixels diferentes fora das caixas; toda relação de peso escrita cumprida pelo valor computado. Aprovado: nenhuma linha com diferença visível lado a lado e nenhum valor computado diferente do escrito na linha; diferença medida que não se distingue a olho com captura e Material lado a lado fica registrada com a linha e a medida e vai ao PM (tolerância dos itens TEL-T1-S01 a TEL-T1-S13 da Lista de conferência 9785f6dc). Reprovado: alguma linha com diferença visível (seção, ordem, texto, componente, disposição, alinhamento, cor, destaque, borda, largura) ou com valor computado diferente do escrito, citando o código da linha. Bloqueado: o Chromium não abre a 1440 × 1160, a aplicação não sobe ou os Materiais não se extraem do commit, com a saída do erro.
- **Observado:** Comportamento e aparência conformes. 115 conferências de valor escrito (cores, bordas, raios, sombras, tamanhos e relações de peso), 0 diferentes. T1-S11-L11: valores do detalhamento font-weight 600, rótulos 500: a relação escrita "mais pesados que os rótulos" se cumpre; "negrito" não tem valor absoluto escrito (Especificações 2bd2565a e b47d2ba2, faltas: "pesos cobrados por relação"), e o computado fica registrado sem comparar espessura de traço. T1-S01-L7: Suvinil 800, mais pesado que todos os outros (cumprida). Posições e caixas de tinta das 13 seções com 0 a 2 px de diferença do Material, sem diferença visível lado a lado (ressalvas A4 a A12, A18 e A21 medidas no commit entregue). T1-S12-L4: 0 pixels diferentes. Esta execução não confirma o DF1 (registrado na primeira execução do CT12 com a leitura negrito = 700).
- **Defeitos:** DF1

**O que foi feito**

1. Registrar a máquina e o navegador: uname -a; nproc; grep -m1 'model name' /proc/cpuinfo; head -2 /etc/os-release; binário e versão do Chromium (browser.version()).
2. No clone, extrair os Materiais do commit 51c73629191d4892eaa68f496a696feb28500ea3: git show 51c73629191d4892eaa68f496a696feb28500ea3:.factor/iniciativas/sd-tc04-uc-01/prototipo/tela-calculadora-vazia.png \> M2.png e o mesmo para tela-calculadora-preenchida.png \> M1.png; conferir que medem 1440 × 1160.
3. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium, viewport 1440 × 1160, deviceScaleFactor 1, sem digitar nada, e gravar a captura da página (captura-vazia.png, print 1).
4. Para cada linha das seções T1-S01 a T1-S09 da Especificação 2bd2565a, medir o aspecto que a linha cobra: texto pelo conteúdo; cor, fonte (tamanho, peso, espaçamento entre letras, altura de linha), borda, raio e sombra por getComputedStyle; posição e tamanho por getBoundingClientRect e pela caixa de tinta na captura contra M2.png; registrar, por linha, o esperado, o obtido e ok ou diferença.
5. Nas linhas das ressalvas, registrar a medida exata: T1-S01-L6, L9 e L13; T1-S02-L5 e L10; T1-S03-L7, L9 e L12; T1-S05-L3 e L15; T1-S06-L12; T1-S07-L7; T1-S08 (largura de LIMPAR e início de 1,20 e 1,00); T1-S09-L3 e L8.
6. Digitar 14,00 em Comprimento total das paredes e 2,70 em Altura das paredes (resto como abre: porta 0,80 × 2,10, janela 1,20 × 1,00, Fosco Sempre Limpo, 2 demãos) e gravar a captura (captura-preenchida.png, print 2).
7. Para cada linha das seções T1-S10 a T1-S13 da Especificação b47d2ba2, medir como no passo 4, contra M1.png; registrar a medida exata de T1-S10-L6, L8 e L11; T1-S11-L11, L12 e L14 (com font-size e letter-spacing computados de .detalhe-valor); T1-S12-L3; T1-S13-L4, L6 e L7.
8. Para T1-S12-L4, fazer a diferença de pixels entre captura-vazia.png e captura-preenchida.png fora de x 821 a 1303 / y 312 a 895 e de x 178 a 513 / y 670 a 683, e contar os pixels diferentes.
9. Registrar o font-weight computado de cada texto das 13 seções; para cada linha que cobra peso por relação (mesmo peso, mais pesado, mais leve), conferir a relação pelos valores computados (normal 400, médio 500, seminegrito 600, negrito 700); para as linhas sem valor de peso escrito, registrar o computado e a falta (Especificação de interface b62cf36e, faltas), sem comparar espessura de traço entre o print e a captura.
10. Montar um recorte lado a lado captura × Material por seção (13 recortes: T1-S01 a T1-S09 com M2, T1-S10 a T1-S13 com M1) e fotografar cada um (prints 3 a 15).
11. Como apoio, rodar npm run test:e2e -- tests/e2e/prototipo.spec.ts e guardar a saída.

**Evidência (texto):** Máquina e Chromium 136.0.7103.113; M1 e M2 extraídos do commit 51c73629 (1440 × 1160); caixas de tinta captura × material das 73 linhas medidas (diferenças de 0 a 2 px, as mesmas da primeira execução, nenhuma visível lado a lado), pixels de bordas e fundos iguais ao material, T1-S12-L4 com 0 pixels diferentes; relações de peso com o computado; apoio: os 3 testes CA12 de prototipo.spec.ts ✓. · [textos/CT12-2.txt](textos/CT12-2.txt)

```
Máquina e navegador:
$ uname -a
Linux 4e6a1142-1b5f-48db-907b-f7963ae614aa 6.8.0-151-generic #151-Ubuntu SMP PREEMPT_DYNAMIC Wed Nov 11 01:28:36 UTC 2026 x86_64 Linux
$ nproc
48
$ grep -m1 'model name' /proc/cpuinfo
model name	: AMD EPYC 9254 24-Core Processor
$ grep PRETTY_NAME /etc/os-release
PRETTY_NAME="Alpine Linux v3.21"
$ /usr/lib/chromium/chromium --version
Chromium 136.0.7103.113 
$ npx playwright --version
Version 1.66.0
$ cat ~/.cache/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell
#!/bin/sh
exec /usr/lib/chromium/chromium --no-sandbox "$@"

$ node /tmp/evid/ct12b.cjs   # capturas e estilos computados, executado em 2026-12-14T15:28:41Z, Chromium 136.0.7103.113
$ python3 /tmp/evid/medir2.py; python3 /tmp/evid/estilo2.py; python3 /tmp/evid/recortes2.py

Materiais extraídos:
$ git show 51c73629191d4892eaa68f496a696feb28500ea3:.factor/iniciativas/sd-tc04-uc-01/prototipo/tela-calculadora-vazia.png > M2.png  (1440 × 1160, RGB)
$ git show 51c73629191d4892eaa68f496a696feb28500ea3:.factor/iniciativas/sd-tc04-uc-01/prototipo/tela-calculadora-preenchida.png > M1.png  (1440 × 1160, RGB)

Capturas 1440 × 1160 (deviceScaleFactor 1): prints/CT12-captura-vazia-2.png e prints/CT12-captura-preenchida-2.png (14,00 e 2,70 digitados; resto como abre).

Estilo computado: 115 conferências contra valores escritos, 0 diferentes (textos/CT12-estilo-2.json). Regra de peso: Pesos conferidos só pelas relações escritas nas linhas (como_medir: getComputedStyle font-weight comparado). As duas Especificações de tela (2bd2565a e b47d2ba2) registram em faltas: Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação. Por isso "negrito" nas linhas T1-S01-L7, T1-S06-L3, T1-S11-L11 e T1-S13-L6 não é cobrado como 700: o computado fica registrado, sem valor escrito para comparar.
Relações de peso conferidas (linha | computado | resultado):
T1-S01-L7 | Suvinil 800; Medidas 600; maior dos outros 700 (relação escrita conferida; "negrito" sem valor absoluto escrito: Especificações 2bd2565a e b47d2ba2, faltas: "Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação.") | ok
T1-S01-L12 | Fale 500; Produtos 500 | ok
T1-S02-L9 | atual 600; outros [500, 500, 500] | ok
T1-S03-L3 | caminho 500; Fale 500 | ok
T1-S03-L8 | título 300; Medidas 600; Paredes 700 | ok
T1-S03-L12 | introdução 500; caminho 500 | ok
T1-S05-L4 | Medidas 600; Resultado 600; Linha de tinta 500; título 300 | ok
T1-S05-L14 | selecionada [600]; não selecionadas [500, 500] | ok
T1-S05-L17 | 2: [600]; 1 e 3: [500, 500] | ok
T1-S06-L3 | Paredes 700; rótulo 500 (relação escrita conferida; "negrito" sem valor absoluto escrito: Especificações 2bd2565a e b47d2ba2, faltas: "Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação.") | ok
T1-S07-L1 | Porta 15px/700; Paredes 15px/700 | ok
T1-S08-L1 | Janela 15px/700; Paredes 15px/700 | ok
T1-S07-L3/T1-S08-L3 | ['13px/500/#666666'] | ok
T1-S08-L11 | LIMPAR 600; Largura da janela 500 | ok
T1-S09-L3 | Resultado 20px/600; Medidas 20px/600 | ok
T1-S09-L7 | orientação 500; introdução 500 | ok
T1-S10-L7 | número 600; texto 300 | ok
T1-S10-L11 | linha e demãos 500; secundários [500, 500, 500] | ok
T1-S11-L10 | rótulos [500, 500, 500, 500]; secundários [500, 500, 500] | ok
T1-S11-L11 | valores [600, 600, 600, 600]; rótulos [500, 500, 500, 500] (relação escrita conferida; "negrito" sem valor absoluto escrito: Especificações 2bd2565a e b47d2ba2, faltas: "Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação.") | ok
T1-S13-L4 | Custo estimado 600; Área das paredes 500 | ok
T1-S13-L6 | valor 700; Custo estimado 600 (relação escrita conferida; "negrito" sem valor absoluto escrito: Especificações 2bd2565a e b47d2ba2, faltas: "Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação.") | ok
T1-S13-L10 | rodapé 500; linha e demãos 500 | ok

Caixas de tinta (x0, y0, x1, y1) por linha, cap
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

**Evidência (texto):** getComputedStyle e document.fonts (Work Sans 300, 500, 600, 700, 800 carregadas): 115 conferências contra valores escritos, 0 diferentes. Pesos conferidos só pelas relações escritas: as Especificações 2bd2565a e b47d2ba2 registram em faltas 'Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação.'. T1-S11-L11: valores 600 \> rótulos 500 (cumprida); T1-S01-L7: Suvinil 800 \> todos os outros (cumprida); T1-S06-L3: Paredes 700 \> rótulo 500; T1-S13-L6: valor do custo 700 \> Custo estimado 600. 'Negrito' sem valor absoluto escrito: o computado fica registrado (fonte\_computada\_por\_texto), sem comparação de espessura de traço. · [textos/CT12-estilo-2.json](textos/CT12-estilo-2.json)

```
{
 "executado_em": "2026-12-14T15:28:41Z",
 "navegador": "136.0.7103.113",
 "executavel": "/usr/lib/chromium/chromium",
 "innerWidth": 1440,
 "devicePixelRatio": 1,
 "fontes_carregadas": [
  {
   "family": "Work Sans",
   "weight": "300",
   "style": "normal",
   "status": "loaded",
   "unicodeRange": "U+0-FF, U+131, U+152-153, U+2B"
  },
  {
   "family": "Work Sans",
   "weight": "500",
   "style": "normal",
   "status": "loaded",
   "unicodeRange": "U+0-FF, U+131, U+152-153, U+2B"
  },
  {
   "family": "Work Sans",
   "weight": "600",
   "style": "normal",
   "status": "loaded",
   "unicodeRange": "U+0-FF, U+131, U+152-153, U+2B"
  },
  {
   "family": "Work Sans",
   "weight": "700",
   "style": "normal",
   "status": "loaded",
   "unicodeRange": "U+0-FF, U+131, U+152-153, U+2B"
  },
  {
   "family": "Work Sans",
   "weight": "800",
   "style": "normal",
   "status": "loaded",
   "unicodeRange": "U+0-FF, U+131, U+152-153, U+2B"
  }
 ],
 "conferencias_valor_escrito": [
  {
   "linha": "T1-S01-L8",
   "alvo": "Suvinil",
   "propriedade": "color",
   "esperado": "#000000",
   "computado": "#000000",
   "resultado": "ok"
  },
  {
   "linha": "T1-S01-L11",
   "alvo": "Fale com a gente",
   "propriedade": "color",
   "esperado": "#666666",
   "computado": "#666666",
   "resultado": "ok"
  },
  {
   "linha": "T1-S02-L7",
   "alvo": "Calculadora de tinta",
   "propriedade": "color",
   "esperado": "#f66602",
   "computado": "#f66602",
   "resultado": "ok"
  },
  {
   "linha": "T1-S03-L2",
   "alvo": "caminho",
   "propriedade": "color",
   "esperado": "#999999",
   "computado": "#999999",
   "resultado": "ok"
  },
  {
   "linha": "T1-S03-L6",
   "alvo": "título",
   "propriedade": "color",
   "esperado": "#000000",
   "computado": "#000000",
   "resultado": "ok"
  },
  {
   "linha": "T1-S03-L11",
   "alvo": "introdução",
   "propriedade": "color",
   "esperado": "#666666",
   "computado": "#666666",
   "resultado": "ok"
  },
  {
   "linha": "T1-S05-L2",
   "alvo": "Medidas do cômodo",
   "propriedade": "color",
   "esperado": "#000000",
   "computado": "#000000",
   "resultado": "ok"
  },
  {
   "linha": "T1-S05-L7",
   "alvo": "Linha de tinta",
   "propriedade": "color",
   "esperado": "#666666",
   "computado": "#666666",
   "resultado": "ok"
  },
  {
   "linha": "T1-S05-L7",
   "alvo": "Demãos",
   "propriedade": "color",
   "esperado": "#666666",
   "computado": "#666666",
   "resultado": "ok"
  },
  {
   "linha": "T1-S06-L2",
   "alvo": "Paredes",
   "propriedade": "color",
   "esperado": "#000000",
   "computado": "#000000",
   "resultado": "ok"
  },
  {
   "linha": "T1-S07-L1",
   "alvo": "Porta",
   "propriedade": "color",
   "esperado": "#000000",
   "computado": "#000000",
   "resultado": "ok"
  },
  {
   "linha": "T1-S08-L1",
   "alvo": "Janela",
   "propriedade": "color",
   "esperado": "#000000",
   "computado": "#000000",
   "resultado": "ok"
  },
  {
   "linha": "T1-S08-L10",
   "alvo": "texto LIMPAR",
   "propriedade": "color",
   "esperado": "#f66602",
   "computado": "#f66602",
   "resultado": "ok"
  },
  {
   "linha": "T1-S09-L2",
   "alvo": "Resultado",
   "propriedade": "color",
   "esperado": "#000000",
   "computado": "#000000",
   "resultado": "ok"
  },
  {
   "linha": "T1-S09-L6",
   "alvo": "orientação",
   "propriedade": "color",
   "esperado": "#666666",
   "computado": "#666666",
   "resultado": "ok"
  },
  {
   "linha": "T1-S10-L4",
   "alvo": "número de galões",
   "propriedade": "color",
   "esperado": "#f66602",
   "computado": "#f66602",
   "resultado": "ok"
  },
  {
   "linha": "T1-S10-L5",
   "alvo": "galões de 3,6 L",
   "propriedade": "color",
   "esperado": "#000000",
   "computado": "#000000",
   "resultado": "ok"
  },
  {
   "linha": "T1-S10-L10",
   "alvo": "linha e demãos",
   "propriedade": "color",
   "esperado": "#666666",
   "computado": "#666666",
   "resultado": "ok"
  },
  {
   "linha": "T1-S13-L3",
   "alvo": "Custo estimado",
   "propriedade": "color",
   "esperado": "#000000",
   
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

**Evidência (texto):** Medidas brutas: caixas de tinta, faixas de caracteres, pixels e a diferença T1-S12-L4. · [textos/CT12-medidas-2.json](textos/CT12-medidas-2.json)

```
{
 "tinta": {
  "T1-S01-L4": {
   "alvo": "símbolo laranja",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    136,
    21,
    157,
    42
   ],
   "material_x0y0x1y1": [
    135,
    20,
    158,
    43
   ],
   "delta": [
    1,
    1,
    -1,
    -1
   ],
   "max_delta_px": 1
  },
  "T1-S01-L6": {
   "alvo": "S de Suvinil",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    166,
    22,
    179,
    41
   ],
   "material_x0y0x1y1": [
    166,
    22,
    179,
    41
   ],
   "delta": [
    0,
    0,
    0,
    0
   ],
   "max_delta_px": 0
  },
  "T1-S01-L9": {
   "alvo": "palavra Suvinil",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    166,
    20,
    256,
    41
   ],
   "material_x0y0x1y1": [
    166,
    20,
    256,
    41
   ],
   "delta": [
    0,
    0,
    0,
    0
   ],
   "max_delta_px": 0
  },
  "T1-S01-L12": {
   "alvo": "F de Fale",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    1187,
    28,
    1194,
    36
   ],
   "material_x0y0x1y1": [
    1187,
    27,
    1194,
    35
   ],
   "delta": [
    0,
    1,
    0,
    1
   ],
   "max_delta_px": 1
  },
  "T1-S01-L13": {
   "alvo": "Fale com a gente",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    1187,
    27,
    1303,
    39
   ],
   "material_x0y0x1y1": [
    1187,
    26,
    1303,
    38
   ],
   "delta": [
    0,
    1,
    0,
    1
   ],
   "max_delta_px": 1
  },
  "T1-S02-L5a": {
   "alvo": "Produtos",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    472,
    82,
    531,
    91
   ],
   "material_x0y0x1y1": [
    471,
    82,
    530,
    91
   ],
   "delta": [
    1,
    0,
    1,
    0
   ],
   "max_delta_px": 1
  },
  "T1-S02-L5b": {
   "alvo": "Cores",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    581,
    83,
    618,
    91
   ],
   "material_x0y0x1y1": [
    580,
    83,
    617,
    91
   ],
   "delta": [
    1,
    0,
    1,
    0
   ],
   "max_delta_px": 1
  },
  "T1-S02-L5c": {
   "alvo": "Ideias de pintura",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    669,
    82,
    783,
    94
   ],
   "material_x0y0x1y1": [
    668,
    82,
    781,
    94
   ],
   "delta": [
    1,
    0,
    2,
    0
   ],
   "max_delta_px": 2
  },
  "T1-S02-L5d": {
   "alvo": "Calculadora de tinta",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    830,
    82,
    968,
    91
   ],
   "material_x0y0x1y1": [
    830,
    81,
    969,
    90
   ],
   "delta": [
    0,
    1,
    -1,
    1
   ],
   "max_delta_px": 1
  },
  "T1-S02-L8": {
   "alvo": "P de Produtos",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    472,
    83,
    478,
    91
   ],
   "material_x0y0x1y1": [
    471,
    83,
    477,
    91
   ],
   "delta": [
    1,
    0,
    1,
    0
   ],
   "max_delta_px": 1
  },
  "T1-S02-L10": {
   "alvo": "sublinhado laranja",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    829,
    110,
    968,
    111
   ],
   "material_x0y0x1y1": [
    830,
    110,
    969,
    111
   ],
   "delta": [
    -1,
    0,
    -1,
    0
   ],
   "max_delta_px": 1
  },
  "T1-S03-L3": {
   "alvo": "I de Início",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    137,
    157,
    138,
    165
   ],
   "material_x0y0x1y1": [
    137,
    157,
    138,
    165
   ],
   "delta": [
    0,
    0,
    0,
    0
   ],
   "max_delta_px": 0
  },
  "T1-S03-L4": {
   "alvo": "caminho",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    137,
    155,
    313,
    166
   ],
   "material_x0y0x1y1": [
    137,
    156,
    312,
    166
   ],
   "delta": [
    0,
    -1,
    1,
    0
   ],
   "max_delta_px": 1
  },
  "T1-S03-L9": {
   "alvo": "título",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    138,
    191,
    706,
    221
   ],
   "material_x0y0x1y1": [
    137,
    191,
    706,
    221
   ],
   "delta": [
    1,
    0,
    0,
    0
   ],
   "max_delta_px": 1
  },
  "T1-S03-L12": {
   "alvo": "I da introdução",
   "estado": "vazio",
   "captura_x0y0x1y1": [
    137,
    239,
    139,
    248
   ],
   "material_x0y0x1y1": [
    137,
    238,
    138,
    
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

**Evidência (print):** Janela 1440 × 720 do estado vazio. · [prints/CT12-2.png](prints/CT12-2.png)

![Janela 1440 × 720 do estado vazio.](prints/CT12-2.png)

**Evidência (print):** Janela 1440 × 720 do estado preenchido (14,00 × 2,70). · [prints/CT12-p2-2.png](prints/CT12-p2-2.png)

![Janela 1440 × 720 do estado preenchido (14,00 × 2,70).](prints/CT12-p2-2.png)

**Evidência (print):** Captura 1440 × 1160 do estado vazio (comparada com M2). · [prints/CT12-captura-vazia-2.png](prints/CT12-captura-vazia-2.png)

![Captura 1440 × 1160 do estado vazio (comparada com M2).](prints/CT12-captura-vazia-2.png)

**Evidência (print):** Captura 1440 × 1160 do estado preenchido (comparada com M1). · [prints/CT12-captura-preenchida-2.png](prints/CT12-captura-preenchida-2.png)

![Captura 1440 × 1160 do estado preenchido (comparada com M1).](prints/CT12-captura-preenchida-2.png)

**Evidência (print):** T1-S01 captura × M2: igual; diferenças de até 1 px. · [prints/CT12-T1-S01-2.png](prints/CT12-T1-S01-2.png)

![T1-S01 captura × M2: igual; diferenças de até 1 px.](prints/CT12-T1-S01-2.png)

**Evidência (print):** T1-S02 captura × M2: igual; itens e sublinhado com 1 a 2 px de diferença. · [prints/CT12-T1-S02-2.png](prints/CT12-T1-S02-2.png)

![T1-S02 captura × M2: igual; itens e sublinhado com 1 a 2 px de diferença.](prints/CT12-T1-S02-2.png)

**Evidência (print):** T1-S03 captura × M2: igual; diferenças de 1 px. · [prints/CT12-T1-S03-2.png](prints/CT12-T1-S03-2.png)

![T1-S03 captura × M2: igual; diferenças de 1 px.](prints/CT12-T1-S03-2.png)

**Evidência (print):** T1-S04 captura × M2: cartões nas mesmas posições e tamanhos. · [prints/CT12-T1-S04-2.png](prints/CT12-T1-S04-2.png)

![T1-S04 captura × M2: cartões nas mesmas posições e tamanhos.](prints/CT12-T1-S04-2.png)

**Evidência (print):** T1-S05 captura × M2: cápsulas idênticas; título 1 px. · [prints/CT12-T1-S05-2.png](prints/CT12-T1-S05-2.png)

![T1-S05 captura × M2: cápsulas idênticas; título 1 px.](prints/CT12-T1-S05-2.png)

**Evidência (print):** T1-S06 captura × M2: igual; placeholder e unidade 1 px. · [prints/CT12-T1-S06-2.png](prints/CT12-T1-S06-2.png)

![T1-S06 captura × M2: igual; placeholder e unidade 1 px.](prints/CT12-T1-S06-2.png)

**Evidência (print):** T1-S07 captura × M2: igual; valores 1 px. · [prints/CT12-T1-S07-2.png](prints/CT12-T1-S07-2.png)

![T1-S07 captura × M2: igual; valores 1 px.](prints/CT12-T1-S07-2.png)

**Evidência (print):** T1-S08 captura × M2: igual; LIMPAR 1 px mais largo de cada lado. · [prints/CT12-T1-S08-2.png](prints/CT12-T1-S08-2.png)

![T1-S08 captura × M2: igual; LIMPAR 1 px mais largo de cada lado.](prints/CT12-T1-S08-2.png)

**Evidência (print):** T1-S09 captura × M2: igual; 1 px. · [prints/CT12-T1-S09-2.png](prints/CT12-T1-S09-2.png)

![T1-S09 captura × M2: igual; 1 px.](prints/CT12-T1-S09-2.png)

**Evidência (print):** T1-S10 captura × M1: igual; 2 e 'galões' 1 px à direita. · [prints/CT12-T1-S10-2.png](prints/CT12-T1-S10-2.png)

![T1-S10 captura × M1: igual; 2 e 'galões' 1 px à direita.](prints/CT12-T1-S10-2.png)

**Evidência (print):** T1-S11 captura × M1: textos, ordem e faixas de y iguais; valores (font-weight 600, rótulos 500) começam 2 px à esquerda e terminam em x 1275 (material 1274). · [prints/CT12-T1-S11-2.png](prints/CT12-T1-S11-2.png)

![T1-S11 captura × M1: textos, ordem e faixas de y iguais; valores (font-weight 600, rótulos 500) começam 2 px à esquerda e terminam em x 1275 (material 1274).](prints/CT12-T1-S11-2.png)

**Evidência (print):** T1-S12 captura × M1: 14,00 e 2,70 iguais; 1 px. · [prints/CT12-T1-S12-2.png](prints/CT12-T1-S12-2.png)

![T1-S12 captura × M1: 14,00 e 2,70 iguais; 1 px.](prints/CT12-T1-S12-2.png)

**Evidência (print):** T1-S13 captura × M1: igual; diferenças de 1 a 2 px. · [prints/CT12-T1-S13-2.png](prints/CT12-T1-S13-2.png)

![T1-S13 captura × M1: igual; diferenças de 1 a 2 px.](prints/CT12-T1-S13-2.png)

**Evidência (gif):** Jornada da história H14 nesta volta (CT12, CT18), 8 quadros. · [gifs/H14-2.gif](gifs/H14-2.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

### CT13 · CA13 · Aprovado

**Requisito:** A calculadora volta ao estado de abertura e nenhum dado da sessão permanece guardado após recarregar ou fechar a página.

- **Resultado:** Aprovado
- **História:** H12 · Como consumidor, quero usar Limpar para restaurar a tela ao estado de abertura e começar novamente dentro do escopo de um cômodo.
- **Resultado esperado:** Os 2 testes CA13 passam. Depois de recarregar (print 2) e depois de fechar e reabrir (print 3), a calculadora está no estado de abertura (paredes vazias, porta 0,80 × 2,10, janela 1,20 × 1,00, Fosco Sempre Limpo, 2 demãos, sem resultado e com a orientação de paredes) e nenhum dado da sessão fica guardado: localStorage.length 0, sessionStorage.length 0, document.cookie vazio e indexedDB.databases() lista vazia. Aprovado: tudo isso observado. Reprovado: alguma medida ou escolha volta preenchida ou algum armazenamento guarda dado. Bloqueado: npm ci, o Chromium ou o servidor não sobem, com a saída do erro.
- **Observado:** 2 testes CA13 ✓. Depois de recarregar e depois de fechar e reabrir: paredes vazias, porta 0,80 e 2,10, janela 1,20 e 1,00, Fosco Sempre Limpo e 2 demãos, só a orientação; localStorage 0, sessionStorage 0, cookie '', indexedDB \[\]. Peso computado no print 1: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme.
- **Defeitos:** DF1

**O que foi feito**

1. Rodar npm run test:e2e -- tests/e2e/privacidade.spec.ts -g "CA13:" e guardar a saída (2 testes: recarregar; fechar e reabrir).
2. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160; digitar 14,00 e 2,70 nas paredes; selecionar Toque Fosco Completo e a demão 3; fotografar a Tela T1 (print 1).
3. Recarregar a página (F5); ler os seis campos, as escolhas e o cartão Resultado; no console, ler localStorage.length, sessionStorage.length, document.cookie e await indexedDB.databases(); fotografar a Tela T1 (print 2).
4. Preencher de novo como no passo 2, fechar a aba, abrir uma aba nova no mesmo navegador em http://127.0.0.1:5173/; ler os campos, as escolhas, o cartão Resultado e os mesmos armazenamentos do passo 3; fotografar a Tela T1 (print 3).

**Evidência (texto):** 2 testes CA13 ✓. Depois de recarregar e depois de fechar e reabrir: paredes vazias, porta 0,80 e 2,10, janela 1,20 e 1,00, Fosco Sempre Limpo e 2 demãos, só a orientação; localStorage 0, sessionStorage 0, cookie '', indexedDB \[\]. Peso computado no print 1: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme. · [textos/CT13-2.txt](textos/CT13-2.txt)

```
$ cd repos/sd-demo-calculadora-de-tinta && E2E_WORKERS=1 npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:27:54Z, saída completa uma vez para todos os casos desta volta
Trecho literal da saída com os testes de privacidade.spec.ts (CA13:):
  ✓  13 [chromium] › tests/e2e/privacidade.spec.ts:29:3 › CA13: nada da sessão permanece após recarregar ou fechar a página › recarregar volta ao estado de abertura sem dado guardado (573ms)
  ✓  14 [chromium] › tests/e2e/privacidade.spec.ts:38:3 › CA13: nada da sessão permanece após recarregar ou fechar a página › fechar e reabrir a página volta ao estado de abertura sem dado guardado (1.1s)
Totais da execução:
Running 33 tests using 1 worker
  33 passed (17.9s)

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:29:03Z:
$ node /tmp/evid/casos2.cjs CT13
Leituras literais:
{
 "preenchido": {
  "valores": {
   "Comprimento total das paredes": "14,00",
   "Altura das paredes": "2,70",
   "Largura da porta": "0,80",
   "Altura da porta": "2,10",
   "Largura da janela": "1,20",
   "Altura da janela": "1,00"
  },
  "cartao": "Resultado | 4 galões de 3,6 L | Toque Fosco Completo · 3 demãos | Área das paredes | 14,00 m × 2,70 m | 37,80 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 34,92 m² | Tinta necessária | 9 m² por litro, por demão | 11,640 L | Custo estimado | R$ 879,60 | 4 galões de R$ 219,90. Sobram 2,760 L."
 },
 "apos_recarregar": {
  "valores": {
   "Comprimento total das paredes": "",
   "Altura das paredes": "",
   "Largura da porta": "0,80",
   "Altura da porta": "2,10",
   "Largura da janela": "1,20",
   "Altura da janela": "1,00"
  },
  "escolhas": [
   {
    "nome": "Rende & Cobre Muito",
    "checked": "false"
   },
   {
    "nome": "Fosco Sempre Limpo",
    "checked": "true"
   },
   {
    "nome": "Toque Fosco Completo",
    "checked": "false"
   },
   {
    "nome": "1 demão",
    "checked": "false"
   },
   {
    "nome": "2 demãos",
    "checked": "true"
   },
   {
    "nome": "3 demãos",
    "checked": "false"
   }
  ],
  "cartao": "Resultado | Informe o comprimento total e a altura das paredes para ver o resultado.",
  "armazenamento": {
   "localStorage": 0,
   "sessionStorage": 0,
   "cookie": "",
   "indexedDB": []
  }
 },
 "apos_fechar_reabrir": {
  "valores": {
   "Comprimento total das paredes": "",
   "Altura das paredes": "",
   "Largura da porta": "0,80",
   "Altura da porta": "2,10",
   "Largura da janela": "1,20",
   "Altura da janela": "1,00"
  },
  "escolhas": [
   {
    "nome": "Rende & Cobre Muito",
    "checked": "false"
   },
   {
    "nome": "Fosco Sempre Limpo",
    "checked": "true"
   },
   {
    "nome": "Toque Fosco Completo",
    "checked": "false"
   },
   {
    "nome": "1 demão",
    "checked": "false"
   },
   {
    "nome": "2 demãos",
    "checked": "true"
   },
   {
    "nome": "3 demãos",
    "checked": "false"
   }
  ],
  "cartao": "Resultado | Informe o comprimento total e a altura das paredes para ver o resultado.",
  "armazenamento": {
   "localStorage": 0,
   "sessionStorage": 0,
   "cookie": "",
   "indexedDB": []
  }
 }
}

Peso computado no momento de cada print (getComputedStyle; document.fonts carregadas: Work Sans 300, Work Sans 500, Work Sans 600, Work Sans 700, Work Sans 800):
prints/CT13-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 2,88 m² font-weight 600, 17px, "Work Sans", sans-serif; 34,92 m² font-weight 600, 17px, "Work Sans", sans-serif; 11,640 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 879,60 700; Custo estimado Custo estimado 600.
prints/CT13-p2-2.png: sem detalhamento na tela (nenhum .detalhe-valor).
prints/CT13-p3-2.png: sem detalhamento na tela (nenhum .detalhe-valor).
T1-S11-L11 pede
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

**Evidência (print):** Print 1: preenchido (14,00 × 2,70, Toque Fosco Completo, 3 demãos). · [prints/CT13-2.png](prints/CT13-2.png)

![Print 1: preenchido (14,00 × 2,70, Toque Fosco Completo, 3 demãos).](prints/CT13-2.png)

**Evidência (print):** Print 2: depois de recarregar, estado de abertura. · [prints/CT13-p2-2.png](prints/CT13-p2-2.png)

![Print 2: depois de recarregar, estado de abertura.](prints/CT13-p2-2.png)

**Evidência (print):** Print 3: depois de fechar e reabrir, estado de abertura. · [prints/CT13-p3-2.png](prints/CT13-p3-2.png)

![Print 3: depois de fechar e reabrir, estado de abertura.](prints/CT13-p3-2.png)

**Evidência (gif):** Jornada da história H12 nesta volta (CT10, CT13), 6 quadros. · [gifs/H12-2.gif](gifs/H12-2.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

### CT14 · CA14 · Aprovado

**Requisito:** A calculadora pode ser usada sem login e nenhum dado pessoal é solicitado ou tratado durante seu uso.

- **Resultado:** Aprovado
- **História:** H5 · Como consumidor, quero informar as medidas das paredes, de uma porta e de uma janela para estimar a pintura de um cômodo. A entrada se limita a um cômodo, uma porta e uma janela.
- **Resultado esperado:** O teste CA14 passa. A calculadora é usada sem login (nenhuma tela ou pedido de autenticação entre os prints 1 e 2); os únicos campos são as seis medidas (Comprimento total das paredes, Altura das paredes, Largura e Altura da porta, Largura e Altura da janela) e as escolhas de linha e demãos; nenhum dado pessoal é pedido; as requisições são só GET da própria origem 127.0.0.1:5173, sem corpo, e nenhuma leva as medidas digitadas. Aprovado: tudo isso observado. Reprovado: há login, campo de dado pessoal ou requisição que envia dado para fora ou com corpo. Bloqueado: npm ci, o Chromium ou o servidor não sobem, com a saída do erro.
- **Observado:** Teste CA14 ✓. Contexto novo, sem sessão: nenhuma tela de login; 6 inputs type=text (as seis medidas), 0 formulários, nenhum texto de login, senha, e-mail, telefone ou documento; requisições todas GET de http://127.0.0.1:5173/, sem corpo. Peso computado no print 2: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme.
- **Defeitos:** DF1

**O que foi feito**

1. Rodar npm run test:e2e -- tests/e2e/privacidade.spec.ts -g "CA14:" e guardar a saída.
2. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160 numa janela anônima, com a aba Rede do DevTools gravando; fotografar a Tela T1 ao abrir (print 1).
3. Listar todos os campos de entrada da página (input, select, textarea, com tipo, rótulo e autocomplete) e procurar formulário de login, senha, e-mail, nome, telefone ou documento.
4. Digitar 14,00 e 2,70 nas paredes e trocar a linha para Rende &amp; Cobre Muito; fotografar a Tela T1 com o resultado (print 2).
5. Exportar a lista de requisições da aba Rede (método, endereço, corpo) feitas desde a abertura.

**Evidência (texto):** Teste CA14 ✓. Contexto novo, sem sessão: nenhuma tela de login; 6 inputs type=text (as seis medidas), 0 formulários, nenhum texto de login, senha, e-mail, telefone ou documento; requisições todas GET de http://127.0.0.1:5173/, sem corpo. Peso computado no print 2: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme. · [textos/CT14-2.txt](textos/CT14-2.txt)

```
$ cd repos/sd-demo-calculadora-de-tinta && E2E_WORKERS=1 npm run test:e2e   # commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1, executado em 2026-12-14T15:27:54Z, saída completa uma vez para todos os casos desta volta
Trecho literal da saída com os testes de privacidade.spec.ts (CA14:):
  ✓  15 [chromium] › tests/e2e/privacidade.spec.ts:61:1 › CA14: uso sem login e sem dado pessoal (460ms)
Totais da execução:
Running 33 tests using 1 worker
  33 passed (17.9s)

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:29:08Z:
$ node /tmp/evid/casos2.cjs CT14
Leituras literais:
{
 "requisicoes": [
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/@vite/client",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/main.tsx",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/@react-refresh",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/node_modules/.vite/deps/react.js?v=f69ee2d8",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/node_modules/.vite/deps/react-dom_client.js?v=9501b556",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/node_modules/@fontsource/work-sans/300.css",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/node_modules/@fontsource/work-sans/400.css",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/node_modules/@fontsource/work-sans/500.css",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/node_modules/@fontsource/work-sans/600.css",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/node_modules/@fontsource/work-sans/700.css",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/node_modules/@fontsource/work-sans/800.css",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/styles/app.css",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/App.tsx",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=f69ee2d8",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/node_modules/vite/dist/client/env.mjs",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/node_modules/.vite/deps/react-Bzcp1ajZ.js?v=ab44c2cd",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/node_modules/.vite/deps/react-dom-C82kRs59.js?v=ab44c2cd",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/components/ErrorBoundary.tsx",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/components/Pagina.tsx",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/components/Cabecalho.tsx",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/components/Calculadora.tsx",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/domain/catalogo.ts",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/domain/calculo.ts",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/domain/estado.ts",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/components/CampoMedida.tsx",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/components/Resultado.tsx",
   "corpo": null
  },
  {
   "metodo": "GET",
   "endereco": "http://127.0.0.1:5173/src/domain/validac
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

**Evidência (print):** Print 1: Tela T1 ao abrir, sem login. · [prints/CT14-2.png](prints/CT14-2.png)

![Print 1: Tela T1 ao abrir, sem login.](prints/CT14-2.png)

**Evidência (print):** Print 2: 14,00 × 2,70 com Rende &amp; Cobre Muito, resultado sem pedido de dado pessoal. · [prints/CT14-p2-2.png](prints/CT14-p2-2.png)

![Print 2: 14,00 × 2,70 com Rende &amp; Cobre Muito, resultado sem pedido de dado pessoal.](prints/CT14-p2-2.png)

**Evidência (gif):** Jornada da história H5 nesta volta (CT1 e CT14), 4 quadros. · [gifs/H5-2.gif](gifs/H5-2.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

## Jornadas por história

### H5 · Como consumidor, quero informar as medidas das paredes, de uma porta e de uma janela para estimar a pintura de um cômodo. A entrada se limita a um cômodo, uma porta e uma janela.

Casos da jornada: CT1, CT2, CT14

![Jornada H5](gifs/H5-2.gif)

### H6 · Como consumidor, quero escolher a linha de tinta e o número de demãos para obter a estimativa correspondente, dentro das opções e do catálogo do PRD.

Casos da jornada: CT3

![Jornada H6](gifs/H6.gif)

### H7 · Como consumidor, quero ver as áreas das paredes, das aberturas e a área a pintar para conhecer a superfície considerada na estimativa do cômodo.

Casos da jornada: CT4, CT5

![Jornada H7](gifs/H7-2.gif)

### H8 · Como consumidor, quero ver os litros necessários, a quantidade de galões, o custo e a sobra para estimar a compra. A versão considera somente galões de 3,6 L.

Casos da jornada: CT6

![Jornada H8](gifs/H8-2.gif)

### H9 · Como consumidor, quero que o resultado seja atualizado automaticamente quando altero um campo para acompanhar a estimativa, com atualização em menos de 1 segundo.

Casos da jornada: CT7

![Jornada H9](gifs/H9-2.gif)

### H10 · Como consumidor, quero receber orientação em vez de resultado quando faltarem as medidas necessárias das paredes, para saber que o cálculo ainda não está disponível.

Casos da jornada: CT8

![Jornada H10](gifs/H10.gif)

### H11 · Como consumidor, quero receber orientação em vez de resultado quando as áreas da porta e da janela forem iguais ou superiores às das paredes, para não usar uma estimativa inviável.

Casos da jornada: CT9

![Jornada H11](gifs/H11-2.gif)

### H12 · Como consumidor, quero usar Limpar para restaurar a tela ao estado de abertura e começar novamente dentro do escopo de um cômodo.

Casos da jornada: CT10, CT13

![Jornada H12](gifs/H12-2.gif)

### H13 · Como consumidor, quero ver os números e unidades no formato brasileiro para compreender as medidas e os resultados da calculadora.

Casos da jornada: CT11

![Jornada H13](gifs/H13-2.gif)

### H14 · Como consumidor, quero usar a calculadora em uma tela conforme os protótipos preenchido e vazio da iniciativa, para informar medidas e consultar a estimativa. Os números do protótipo são ilustrativos; a conferência é em 1440 px no Chromium.

Casos da jornada: CT12, CT18

![Jornada H14](gifs/H14-2.gif)

## Requisitos não funcionais

### CT15 · RNF1 · Aprovado

**Requisito:** Menos de 1 segundo entre a mudança de qualquer campo e a atualização do resultado; a fonte não especifica carga adicional.

- **Resultado:** Aprovado
- **Resultado esperado:** Menos de 1 segundo entre a mudança de qualquer campo e a atualização do resultado (RNF1, criterio\_mensuravel): cada uma das 24 medidas (6 campos, linha e demãos, 3 vezes) abaixo de 1000 ms, na máquina e no Chromium do passo 1, e o resultado muda sem clique em botão; com Toque Fosco Completo e 3 demãos o resultado final é 11,640 L, 4 galões de 3,6 L e R$ 879,60 (34,92 × 3 ÷ 9). Aprovado: todas abaixo de 1000 ms. Reprovado: alguma medida ≥ 1000 ms ou o resultado não muda depois da ação. Bloqueado: o Chromium ou a aplicação não sobem, ou a máquina não pôde ser identificada, com a saída do erro.
- **Observado:** 24 medidas, todas abaixo de 1000 ms (maior 32 ms), sem clique em botão; final Toque Fosco Completo e 3 demãos: 11,640 L, 4 galões de 3,6 L, R$ 879,60. Máquina Linux x86\_64, 48 CPUs AMD EPYC 9254, Alpine; Chromium 136.0.7103.113.

**O que foi feito**

1. Registrar a máquina e o navegador: uname -a; nproc; grep -m1 'model name' /proc/cpuinfo; head -2 /etc/os-release; binário e versão do Chromium (browser.version()).
2. Com a aplicação de pé (npm run dev -- --host 127.0.0.1 --port 5173), abrir http://127.0.0.1:5173/ no Chromium por Playwright, viewport 1440 × 1160, e digitar 14,00 e 2,70 nas paredes.
3. Instalar na página um MutationObserver no cartão Resultado que grava performance.now() na primeira mudança de texto depois de cada ação; antes de cada ação, gravar t0 = performance.now() na página; tempo da ação = t1 − t0.
4. Medir, uma a uma, sem clicar em nada além da própria ação: Comprimento total 14,00 → 15,00; Altura das paredes 2,70 → 2,80; Largura da porta 0,80 → 0,90; Altura da porta 2,10 → 2,00; Largura da janela 1,20 → 1,50; Altura da janela 1,00 → 1,20.
5. Voltar às medidas 14,00 × 2,70, porta 0,80 × 2,10 e janela 1,20 × 1,00; medir a troca de linha para Toque Fosco Completo e depois a troca de demãos para 3.
6. Repetir os passos 4 e 5 mais duas vezes (3 medidas por ação) e gravar a tabela ação × tempo (ms) e o texto do resultado depois de cada ação.
7. Ler o resultado final com Toque Fosco Completo e 3 demãos.

**Evidência (texto):** Máquina e tabela ação × tempo. · [textos/CT15.txt](textos/CT15.txt)

```
Máquina e navegador:
$ uname -a
Linux 4e6a1142-1b5f-48db-907b-f7963ae614aa 6.8.0-151-generic #151-Ubuntu SMP PREEMPT_DYNAMIC Wed Nov 11 01:28:36 UTC 2026 x86_64 Linux
$ nproc
48
$ grep -m1 'model name' /proc/cpuinfo
model name	: AMD EPYC 9254 24-Core Processor
$ head -2 /etc/os-release
NAME="Alpine Linux"
ID=alpine
$ /usr/lib/chromium/chromium --version
Chromium 136.0.7103.113 
$ npx playwright --version
Version 1.66.0
$ cat ~/.cache/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell
#!/bin/sh
exec /usr/lib/chromium/chromium --no-sandbox "$@"

Medida (Playwright + MutationObserver no cartão Resultado; t0 = performance.now() antes da ação, t1 = primeira mutação do cartão), executada em 2026-12-14T15:07:52Z, Chromium 136.0.7103.113, viewport 1440×1160:
rodada | ação | tempo | resultado depois da ação
1 | Comprimento total das paredes → 15,00    |    6.2 ms | Resultado | 3 galões de 3,6 L | Fosco Sempre Limpo · 2 demãos | Área das paredes | 15,00 m × 2,70 m | 40,50 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 37,62 m² | Tinta necessária | 10 m² por litro, por demão | 7,524 L | Custo estimado | R$ 569,70 | 3 galões de R$ 189,90. Sobram 3,276 L.
1 | Altura das paredes → 2,80                |   10.6 ms | Resultado | 3 galões de 3,6 L | Fosco Sempre Limpo · 2 demãos | Área das paredes | 15,00 m × 2,80 m | 42,00 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 39,12 m² | Tinta necessária | 10 m² por litro, por demão | 7,824 L | Custo estimado | R$ 569,70 | 3 galões de R$ 189,90. Sobram 2,976 L.
1 | Largura da porta → 0,90                  |   10.9 ms | Resultado | 3 galões de 3,6 L | Fosco Sempre Limpo · 2 demãos | Área das paredes | 15,00 m × 2,80 m | 42,00 m² | Porta e janela | descontadas da área | 3,09 m² | Área a pintar | 38,91 m² | Tinta necessária | 10 m² por litro, por demão | 7,782 L | Custo estimado | R$ 569,70 | 3 galões de R$ 189,90. Sobram 3,018 L.
1 | Altura da porta → 2,00                   |    9.7 ms | Resultado | 3 galões de 3,6 L | Fosco Sempre Limpo · 2 demãos | Área das paredes | 15,00 m × 2,80 m | 42,00 m² | Porta e janela | descontadas da área | 3,00 m² | Área a pintar | 39,00 m² | Tinta necessária | 10 m² por litro, por demão | 7,800 L | Custo estimado | R$ 569,70 | 3 galões de R$ 189,90. Sobram 3,000 L.
1 | Largura da janela → 1,50                 |   10.3 ms | Resultado | 3 galões de 3,6 L | Fosco Sempre Limpo · 2 demãos | Área das paredes | 15,00 m × 2,80 m | 42,00 m² | Porta e janela | descontadas da área | 3,30 m² | Área a pintar | 38,70 m² | Tinta necessária | 10 m² por litro, por demão | 7,740 L | Custo estimado | R$ 569,70 | 3 galões de R$ 189,90. Sobram 3,060 L.
1 | Altura da janela → 1,20                  |    6.6 ms | Resultado | 3 galões de 3,6 L | Fosco Sempre Limpo · 2 demãos | Área das paredes | 15,00 m × 2,80 m | 42,00 m² | Porta e janela | descontadas da área | 3,60 m² | Área a pintar | 38,40 m² | Tinta necessária | 10 m² por litro, por demão | 7,680 L | Custo estimado | R$ 569,70 | 3 galões de R$ 189,90. Sobram 3,120 L.
1 | linha → Toque Fosco Completo             |   16.2 ms | Resultado | 3 galões de 3,6 L | Toque Fosco Completo · 2 demãos | Área das paredes | 14,00 m × 2,70 m | 37,80 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 34,92 m² | Tinta necessária | 9 m² por litro, por demão | 7,760 L | Custo estimado | R$ 659,70 | 3 galões de R$ 219,90. Sobram 3,040 L.
1 | demãos → 3                               |   26.5 ms | Resultado | 4 galões de 3,6 L | Toque Fosco Completo · 3 demãos | Área das paredes | 14,00 m × 2,70 m | 37,80 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 34,92 m² | Tinta necessária | 9 m² por litro, por demão | 11,640 L | Custo estimado | R$ 879,60 | 4 galões de R$ 219,90. Sobram 2,760 L.
2 | Comprimento total das paredes → 15,00    |    5.8 ms | Resultado | 3 galões de 3,6 L | Fosco Sempre Limpo · 2 demãos | Área das paredes | 15,00 m ×
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

### CT16 · RNF2 · Aprovado

**Requisito:** Zero dados pessoais solicitados ou tratados durante o uso da calculadora.

- **Resultado:** Aprovado
- **Resultado esperado:** Zero dados pessoais solicitados ou tratados durante o uso da calculadora (RNF2, criterio\_mensuravel): o código e a página só têm os seis campos de medida e as escolhas de linha e demãos, sem campo de nome, e-mail, senha, telefone, documento ou localização e sem formulário de login; não há chamada de envio de dados (fetch, XMLHttpRequest, sendBeacon, WebSocket); as requisições são só GET dos arquivos da própria origem 127.0.0.1:5173, sem corpo. Aprovado: zero dado pessoal pedido ou enviado. Reprovado: qualquer campo de dado pessoal, login ou requisição que envie dado. Bloqueado: o clone, o Chromium ou a aplicação não sobem, com a saída do erro.
- **Observado:** Código: só o input de CampoMedida.tsx; nenhuma chamada de envio de dados. Página: 6 campos de medida; 34 requisições GET da própria origem, sem corpo. Zero dado pessoal.

**O que foi feito**

1. No clone, rodar grep -rnE "\<input\|\<textarea\|\<select\|\<form\|type=\\"(email\|password\|tel)\\"\|autocomplete" src e guardar a saída.
2. No clone, rodar grep -rnE "fetch\\(\|XMLHttpRequest\|sendBeacon\|WebSocket\|axios\|navigator\\.(geolocation\|contacts)" src e guardar a saída.
3. Com a aplicação de pé, abrir http://127.0.0.1:5173/ no Chromium a 1440 × 1160 com a gravação de rede ligada (Playwright page.on('request') ou aba Rede do DevTools).
4. Preencher as seis medidas (14,00; 2,70; 0,80; 2,10; 1,20; 1,00), trocar a linha para Toque Fosco Completo e as demãos para 3, e clicar em LIMPAR.
5. Listar os campos de entrada da página (tipo e rótulo) e exportar todas as requisições feitas desde a abertura (método, endereço, corpo).

**Evidência (texto):** Grep no código, campos e requisições. · [textos/CT16.txt](textos/CT16.txt)

```
$ grep -rnE "<input|<textarea|<select|<form|type=\"(email|password|tel)\"|autocomplete" src
src/components/CampoMedida.tsx:19:        <input
(saída: 0)

$ grep -rnE "fetch\(|XMLHttpRequest|sendBeacon|WebSocket|axios|navigator\.(geolocation|contacts)" src
(saída: 1)

Gravação de rede (page.on('request')) e campos da página, executado em 2026-12-14T15:07:55Z:
Campos: [{"tag": "input", "tipo": "text", "rotulo": "Comprimento total das paredes"}, {"tag": "input", "tipo": "text", "rotulo": "Altura das paredes"}, {"tag": "input", "tipo": "text", "rotulo": "Largura da porta"}, {"tag": "input", "tipo": "text", "rotulo": "Altura da porta"}, {"tag": "input", "tipo": "text", "rotulo": "Largura da janela"}, {"tag": "input", "tipo": "text", "rotulo": "Altura da janela"}]
Requisições (34): 
GET http://127.0.0.1:5173/ corpo=None
GET http://127.0.0.1:5173/@vite/client corpo=None
GET http://127.0.0.1:5173/src/main.tsx corpo=None
GET http://127.0.0.1:5173/@react-refresh corpo=None
GET http://127.0.0.1:5173/node_modules/.vite/deps/react.js?v=f69ee2d8 corpo=None
GET http://127.0.0.1:5173/node_modules/.vite/deps/react-dom_client.js?v=9501b556 corpo=None
GET http://127.0.0.1:5173/node_modules/@fontsource/work-sans/300.css corpo=None
GET http://127.0.0.1:5173/node_modules/@fontsource/work-sans/400.css corpo=None
GET http://127.0.0.1:5173/node_modules/@fontsource/work-sans/500.css corpo=None
GET http://127.0.0.1:5173/node_modules/@fontsource/work-sans/600.css corpo=None
GET http://127.0.0.1:5173/node_modules/@fontsource/work-sans/700.css corpo=None
GET http://127.0.0.1:5173/node_modules/@fontsource/work-sans/800.css corpo=None
GET http://127.0.0.1:5173/src/styles/app.css corpo=None
GET http://127.0.0.1:5173/src/App.tsx corpo=None
GET http://127.0.0.1:5173/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=f69ee2d8 corpo=None
GET http://127.0.0.1:5173/node_modules/vite/dist/client/env.mjs corpo=None
GET http://127.0.0.1:5173/node_modules/.vite/deps/react-Bzcp1ajZ.js?v=ab44c2cd corpo=None
GET http://127.0.0.1:5173/node_modules/.vite/deps/react-dom-C82kRs59.js?v=ab44c2cd corpo=None
GET http://127.0.0.1:5173/src/components/ErrorBoundary.tsx corpo=None
GET http://127.0.0.1:5173/src/components/Pagina.tsx corpo=None
GET http://127.0.0.1:5173/src/components/Cabecalho.tsx corpo=None
GET http://127.0.0.1:5173/src/components/Calculadora.tsx corpo=None
GET http://127.0.0.1:5173/src/domain/catalogo.ts corpo=None
GET http://127.0.0.1:5173/src/domain/calculo.ts corpo=None
GET http://127.0.0.1:5173/src/domain/estado.ts corpo=None
GET http://127.0.0.1:5173/src/components/CampoMedida.tsx corpo=None
GET http://127.0.0.1:5173/src/components/Resultado.tsx corpo=None
GET http://127.0.0.1:5173/src/domain/validacao.ts corpo=None
GET http://127.0.0.1:5173/src/domain/formato.ts corpo=None
GET http://127.0.0.1:5173/node_modules/@fontsource/work-sans/files/work-sans-latin-500-normal.woff2 corpo=None
GET http://127.0.0.1:5173/node_modules/@fontsource/work-sans/files/work-sans-latin-300-normal.woff2 corpo=None
GET http://127.0.0.1:5173/node_modules/@fontsource/work-sans/files/work-sans-latin-600-normal.woff2 corpo=None
GET http://127.0.0.1:5173/node_modules/@fontsource/work-sans/files/work-sans-latin-700-normal.woff2 corpo=None
GET http://127.0.0.1:5173/node_modules/@fontsource/work-sans/files/work-sans-latin-800-normal.woff2 corpo=None
Requisições com corpo ou fora de http://127.0.0.1:5173/: []
```

### CT17 · RNF3 · Aprovado

**Requisito:** Zero dados da sessão permanecem guardados após fechar ou recarregar a página.

- **Resultado:** Aprovado
- **Resultado esperado:** Zero dados da sessão permanecem guardados após fechar ou recarregar a página (RNF3, criterio\_mensuravel): depois de recarregar e depois de fechar e reabrir, a página está no estado de abertura (paredes vazias, porta 0,80 × 2,10, janela 1,20 × 1,00, Fosco Sempre Limpo, 2 demãos, sem resultado) e localStorage.length 0, sessionStorage.length 0, document.cookie vazio, indexedDB.databases() vazia, caches.keys() vazia, context.cookies() vazio e storageState sem origem com dados. Aprovado: zero dado guardado nas duas situações. Reprovado: qualquer medida ou escolha volta preenchida ou qualquer armazenamento guarda dado. Bloqueado: o Chromium ou a aplicação não sobem, com a saída do erro.
- **Observado:** Chamada 'node /tmp/evid/casos2.cjs CT17' com a aplicação de pé em http://127.0.0.1:5173/; contexto (chromium.launch, newContext 1440×1160) e a sequência literal de chamadas Playwright da função CT17 (abrir, ler armazenamento, preencher as seis medidas e escolhas, page.reload, ler; preencher, page.close, ctx.newPage, abrir, ler; ctx.cookies e ctx.storageState); saída literal: base, depois de recarregar e depois de fechar e reabrir com localStorage 0, sessionStorage 0, cookie '', indexedDB \[\], caches \[\], cookies \[\], storageState {cookies: \[\], origins: \[\]}; página no estado de abertura nas duas situações. Zero dado guardado.

**O que foi feito**

1. Abrir http://127.0.0.1:5173/ no Chromium por Playwright, viewport 1440 × 1160; ler localStorage.length, sessionStorage.length, document.cookie, await indexedDB.databases() e caches.keys() (linha de base).
2. Preencher 14,00 e 2,70 nas paredes, 0,90 e 2,00 na porta, 1,50 e 1,20 na janela; selecionar Toque Fosco Completo e a demão 3.
3. Recarregar a página; ler os seis campos, a linha, as demãos e o cartão Resultado, e de novo os armazenamentos do passo 1; listar também context.cookies() e context.storageState().
4. Preencher de novo como no passo 2; fechar a página (page.close()), abrir uma página nova no mesmo contexto em http://127.0.0.1:5173/ e repetir as leituras do passo 3.
5. Guardar a saída de cada leitura em texto.

**Evidência (texto):** Chamada 'node /tmp/evid/casos2.cjs CT17' com a aplicação de pé em http://127.0.0.1:5173/; contexto (chromium.launch, newContext 1440×1160) e a sequência literal de chamadas Playwright da função CT17 (abrir, ler armazenamento, preencher as seis medidas e escolhas, page.reload, ler; preencher, page.close, ctx.newPage, abrir, ler; ctx.cookies e ctx.storageState); saída literal: base, depois de recarregar e depois de fechar e reabrir com localStorage 0, sessionStorage 0, cookie '', indexedDB \[\], caches \[\], cookies \[\], storageState {cookies: \[\], origins: \[\]}; página no estado de abertura nas duas situações. Zero dado guardado. · [textos/CT17-2.txt](textos/CT17-2.txt)

```
Chamada:
$ cd repos/sd-demo-calculadora-de-tinta && node /tmp/evid/casos2.cjs CT17   # executado em 2026-12-14T15:29:10Z, aplicação de pé em http://127.0.0.1:5173/ (npm run dev -- --host 127.0.0.1 --port 5173, commit ddc2e4cf7bc4d093246b9e878babd453223c4ec1)

Navegador e contexto (Playwright do Repositório, node_modules/playwright):
chromium.launch({ executablePath: "/usr/lib/chromium/chromium", args: ["--no-sandbox"] }); novaPagina = browser.newContext({ viewport: { width: 1440, height: 1160 }, deviceScaleFactor: 1 }).newPage(); abrir = page.goto("http://127.0.0.1:5173/") + waitForLoadState("networkidle") + document.fonts.ready + heading visível

Sequência literal de chamadas Playwright do caso (função CT17 do script, como rodou):
async CT17(b) {
    const { ctx, p } = await novaPagina(b); const o = { executado_em: agora() };
    const armaz = async (pg) => pg.evaluate(async () => ({ localStorage: localStorage.length, sessionStorage: sessionStorage.length, cookie: document.cookie, indexedDB: (await indexedDB.databases()).map((d) => d.name), caches: await caches.keys() }));
    const ctxs = async () => ({ cookies: await ctx.cookies(), storageState: await ctx.storageState() });
    const preencher = async (pg) => { const v = ['14,00', '2,70', '0,90', '2,00', '1,50', '1,20']; for (let i = 0; i < 6; i++) await digitar(pg, C[i], v[i]); await pg.getByRole('radio', { name: 'Toque Fosco Completo' }).click(); await pg.getByRole('radio', { name: '3 demãos' }).click(); };
    await abrir(p); o.base = await armaz(p);
    await preencher(p); o.preenchido = await valores(p);
    await p.reload(); await pronto(p);
    o.apos_recarregar = { valores: await valores(p), escolhas: (await escolhas(p)).filter((x) => x.checked === 'true').map((x) => x.nome), cartao: await cartao(p), armazenamento: await armaz(p), ...(await ctxs()) };
    await preencher(p); await p.close();
    const p2 = await ctx.newPage(); await abrir(p2);
    o.apos_fechar_reabrir = { valores: await valores(p2), escolhas: (await escolhas(p2)).filter((x) => x.checked === 'true').map((x) => x.nome), cartao: await cartao(p2), armazenamento: await armaz(p2), ...(await ctxs()) };
    await ctx.close(); return o;
  }

Saída literal (leituras gravadas pela função, JSON):
{
 "base": {
  "localStorage": 0,
  "sessionStorage": 0,
  "cookie": "",
  "indexedDB": [],
  "caches": []
 },
 "preenchido": {
  "Comprimento total das paredes": "14,00",
  "Altura das paredes": "2,70",
  "Largura da porta": "0,90",
  "Altura da porta": "2,00",
  "Largura da janela": "1,50",
  "Altura da janela": "1,20"
 },
 "apos_recarregar": {
  "valores": {
   "Comprimento total das paredes": "",
   "Altura das paredes": "",
   "Largura da porta": "0,80",
   "Altura da porta": "2,10",
   "Largura da janela": "1,20",
   "Altura da janela": "1,00"
  },
  "escolhas": [
   "Fosco Sempre Limpo",
   "2 demãos"
  ],
  "cartao": "Resultado | Informe o comprimento total e a altura das paredes para ver o resultado.",
  "armazenamento": {
   "localStorage": 0,
   "sessionStorage": 0,
   "cookie": "",
   "indexedDB": [],
   "caches": []
  },
  "cookies": [],
  "storageState": {
   "cookies": [],
   "origins": []
  }
 },
 "apos_fechar_reabrir": {
  "valores": {
   "Comprimento total das paredes": "",
   "Altura das paredes": "",
   "Largura da porta": "0,80",
   "Altura da porta": "2,10",
   "Largura da janela": "1,20",
   "Altura da janela": "1,00"
  },
  "escolhas": [
   "Fosco Sempre Limpo",
   "2 demãos"
  ],
  "cartao": "Resultado | Informe o comprimento total e a altura das paredes para ver o resultado.",
  "armazenamento": {
   "localStorage": 0,
   "sessionStorage": 0,
   "cookie": "",
   "indexedDB": [],
   "caches": []
  },
  "cookies": [],
  "storageState": {
   "cookies": [],
   "origins": []
  }
 }
}

Saída do script no terminal:
CT17 ok 2026-12-14T15:29:10Z
```

### CT18 · RNF4 · Aprovado

**Requisito:** Conferir em 1 navegador, Chromium, com largura de 1440 px; outros navegadores e larguras menores não são exigidos nesta entrega.

- **Resultado:** Aprovado
- **História:** H14 · Como consumidor, quero usar a calculadora em uma tela conforme os protótipos preenchido e vazio da iniciativa, para informar medidas e consultar a estimativa. Os números do protótipo são ilustrativos; a conferência é em 1440 px no Chromium.
- **Resultado esperado:** Conferir em 1 navegador, Chromium, com largura de 1440 px (RNF4, criterio\_mensuravel): o binário é um Chromium (caminho e versão registrados), userAgentData.brands traz Chromium, window.innerWidth = 1440; todos os fluxos (medidas, resultado, troca de linha e demãos, orientação de aberturas, LIMPAR) funcionam nesse navegador e os estados vazio e preenchido aparecem com a disposição de M2 e M1 (a conferência linha a linha é a do CT12); o npm run test:e2e passa no projeto chromium. Aprovado: tudo isso observado. Reprovado: algum fluxo não funciona no Chromium a 1440 px ou a largura efetiva não é 1440. Bloqueado: não há Chromium instalável no ambiente ou a aplicação não sobe, com a saída do erro.
- **Observado:** Binário /usr/lib/chromium/chromium, Chromium 136.0.7103.113 (o headless shell do Playwright 1.66 aponta para ele); userAgentData.brands com Chromium, innerWidth 1440, devicePixelRatio 1. Fluxos medidas, resultado, troca de linha e demãos, orientação de aberturas (1,00 × 1,00) e LIMPAR funcionaram. E2E\_WORKERS=1 npm run test:e2e: 33 passed no projeto chromium. Peso computado no print 2: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme.
- **Defeitos:** DF1

**O que foi feito**

1. Registrar a máquina e o navegador: uname -a; nproc; grep -m1 'model name' /proc/cpuinfo; head -2 /etc/os-release; o caminho do binário do Chromium (browserType.executablePath()) e a versão (browser.version()).
2. Abrir http://127.0.0.1:5173/ no Chromium com viewport 1440 × 1160, sem emulação de dispositivo de outro navegador; ler navigator.userAgent, navigator.userAgentData.brands, window.innerWidth e window.devicePixelRatio.
3. Fotografar a Tela T1 no estado vazio (print 1) e comparar, de olho, com o Material M2 (.factor/iniciativas/sd-tc04-uc-01/prototipo/tela-calculadora-vazia.png, commit 51c73629191d4892eaa68f496a696feb28500ea3).
4. Percorrer os fluxos: digitar 14,00 e 2,70 nas paredes; fotografar o estado preenchido (print 2) e comparar, de olho, com o Material M1 (tela-calculadora-preenchida.png, mesmo commit); trocar a linha para Rende &amp; Cobre Muito e as demãos para 3; digitar 1,00 × 1,00 nas paredes; clicar em LIMPAR; anotar se algum passo não pôde ser feito.
5. Rodar npm run test:e2e e guardar o total de testes do projeto chromium que passaram.

**Evidência (texto):** Binário /usr/lib/chromium/chromium, Chromium 136.0.7103.113 (o headless shell do Playwright 1.66 aponta para ele); userAgentData.brands com Chromium, innerWidth 1440, devicePixelRatio 1. Fluxos medidas, resultado, troca de linha e demãos, orientação de aberturas (1,00 × 1,00) e LIMPAR funcionaram. E2E\_WORKERS=1 npm run test:e2e: 33 passed no projeto chromium. Peso computado no print 2: valores 600, rótulos 500 (relação de T1-S11-L11 cumprida). Comportamento conforme. · [textos/CT18-2.txt](textos/CT18-2.txt)

```
Máquina e navegador:
$ uname -a
Linux 4e6a1142-1b5f-48db-907b-f7963ae614aa 6.8.0-151-generic #151-Ubuntu SMP PREEMPT_DYNAMIC Wed Nov 11 01:28:36 UTC 2026 x86_64 Linux
$ nproc
48
$ grep -m1 'model name' /proc/cpuinfo
model name	: AMD EPYC 9254 24-Core Processor
$ grep PRETTY_NAME /etc/os-release
PRETTY_NAME="Alpine Linux v3.21"
$ /usr/lib/chromium/chromium --version
Chromium 136.0.7103.113 
$ npx playwright --version
Version 1.66.0
$ cat ~/.cache/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell
#!/bin/sh
exec /usr/lib/chromium/chromium --no-sandbox "$@"

Passos no navegador (Chromium 136.0.7103.113, /usr/lib/chromium/chromium, viewport 1440×1160, deviceScaleFactor 1; prints da janela 1440×720), executado em 2026-12-14T15:29:13Z:
$ node /tmp/evid/casos2.cjs CT18
Leituras literais:
{
 "executable": "/usr/lib/chromium/chromium (executablePath da execução)",
 "browser_version": "136.0.7103.113",
 "fluxos": [
  {
   "passo": "paredes 14,00 × 2,70",
   "cartao": "Resultado | 2 galões de 3,6 L | Fosco Sempre Limpo · 2 demãos | Área das paredes | 14,00 m × 2,70 m | 37,80 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 34,92 m² | Tinta necessária | 10 m² por litro, por demão | 6,984 L | Custo estimado | R$ 379,80 | 2 galões de R$ 189,90. Sobram 0,216 L."
  },
  {
   "passo": "Rende & Cobre Muito, 3 demãos",
   "cartao": "Resultado | 3 galões de 3,6 L | Rende & Cobre Muito · 3 demãos | Área das paredes | 14,00 m × 2,70 m | 37,80 m² | Porta e janela | descontadas da área | 2,88 m² | Área a pintar | 34,92 m² | Tinta necessária | 12 m² por litro, por demão | 8,730 L | Custo estimado | R$ 479,70 | 3 galões de R$ 159,90. Sobram 2,070 L."
  },
  {
   "passo": "paredes 1,00 × 1,00",
   "cartao": "Resultado | A porta e a janela somam mais que as paredes. Revise as medidas."
  },
  {
   "passo": "LIMPAR",
   "valores": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "escolhas": [
    "Fosco Sempre Limpo",
    "2 demãos"
   ],
   "cartao": "Resultado | Informe o comprimento total e a altura das paredes para ver o resultado."
  }
 ],
 "navegador": {
  "userAgent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/136.0.0.0 Safari/537.36",
  "brands": [
   {
    "brand": "Not.A/Brand",
    "version": "99"
   },
   {
    "brand": "Chromium",
    "version": "136"
   }
  ],
  "innerWidth": 1440,
  "devicePixelRatio": 1
 }
}

Peso computado no momento de cada print (getComputedStyle; document.fonts carregadas: Work Sans 300, Work Sans 500, Work Sans 600, Work Sans 700, Work Sans 800):
prints/CT18-2.png: sem detalhamento na tela (nenhum .detalhe-valor).
prints/CT18-p2-2.png: valores do detalhamento 37,80 m² font-weight 600, 17px, "Work Sans", sans-serif; 2,88 m² font-weight 600, 17px, "Work Sans", sans-serif; 34,92 m² font-weight 600, 17px, "Work Sans", sans-serif; 6,984 L font-weight 600, 17px, "Work Sans", sans-serif; rótulos Área das paredes 500; Porta e janela 500; Área a pintar 500; Tinta necessária 500; valor do custo R$ 379,80 700; Custo estimado Custo estimado 600.
T1-S11-L11 pede os valores "negrito, mais pesados que os rótulos" (como_medir: getComputedStyle font-weight comparado) e as Especificações de tela 2bd2565a e b47d2ba2 registram em faltas "Família tipográfica e pesos numéricos: sem fonte escrita; pesos cobrados por relação.": a relação escrita (valores mais pesados que os rótulos) se cumpre em cada print acima; não há valor absoluto escrito para comparar com o computado.

Testes de aceite no projeto chromium (execução completa com 1 worker):
$ E2E_WORKERS=1 npm run test:e2e   # executado em 2026-12-14T15:27:54Z
Running 33 tests using 1 worker
  33 passed (17.9s)
```

**Evidência (print):** Print 1: estado vazio, mesma disposição de M2. · [prints/CT18-2.png](prints/CT18-2.png)

![Print 1: estado vazio, mesma disposição de M2.](prints/CT18-2.png)

**Evidência (print):** Print 2: estado preenchido (14,00 × 2,70), mesma disposição de M1. · [prints/CT18-p2-2.png](prints/CT18-p2-2.png)

![Print 2: estado preenchido (14,00 × 2,70), mesma disposição de M1.](prints/CT18-p2-2.png)

**Evidência (gif):** Jornada da história H14 nesta volta (CT12, CT18), 8 quadros. · [gifs/H14-2.gif](gifs/H14-2.gif)

_O GIF da jornada aparece uma vez, em Jornadas por história._

## Defeitos

- **DF1** · severidade Alta · Encerrado · caso CT12: T1-S11-L11 pede os valores do detalhamento 'negrito, mais pesados que os rótulos' (negrito = 700 pela tabela do CSS). O computado dos quatro valores (37,80 m², 2,88 m², 34,92 m², 6,984 L) é font-weight 600 (seminegrito), font-size 17px, letter-spacing -0.8px; rótulos 500 (textos/CT12-estilo.json). A altura dos dígitos cumpre a linha (3 de 37,80 de y 514 a 525). Na captura os valores começam 2 px à esquerda do material (x 1210 contra 1212) e terminam em x 1275 contra 1274 (textos/CT12.txt; recorte lado a lado prints/CT12-T1-S11.png; captura prints/CT12-captura-preenchida.png).

## Aceite do PM

- **Resultado:** Aceito
- **Avaliador:** Italo Domingues, Sponsor e PM da iniciativa
- **Data:** 2026-12-14T12:42:54-03:00
- **Observações:** Entrega aceita. O DF1 não é defeito: valores em 600 e rótulos em 500 cumprem 'mais pesados que os rótulos'. 'Negrito' vale como 700 ou mais onde o protótipo não fixa valor; Suvinil em 800 está certo. Aceito de forma explícita as 2 pendências do juiz (RNF1/CT15 e RNF2/CT16), faltas do pacote de evidências, não do software. O singular '1 galões' e '1 demãos' (A14) é aceito como está. A tela ficou no padrão do protótipo nos estados vazio e preenchido. Sem ressalvas.

---

_Gerado por gera\_evidencias.py 1.2.0 a partir de resultados.json (resultados-verificacao@1). Não editar à mão: corrija o resultados.json e gere de novo._

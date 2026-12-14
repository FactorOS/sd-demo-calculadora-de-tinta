# Calculadora de tinta de um cômodo

Aplicação web só de front-end (React + Vite + TypeScript), sem back-end, sem banco, sem login e sem guardar nada no navegador. A pessoa informa as paredes, a porta e a janela de um cômodo, escolhe a linha de tinta e as demãos, e vê a área, os litros, os galões de 3,6 L, o custo e a sobra, atualizados a cada alteração.

O protótipo da tela está em `.factor/iniciativas/sd-tc04-uc-01/prototipo/` (duas imagens).

Caso de demonstração do Pack de Software Delivery. Os nomes de produto, os rendimentos e os preços são ilustrativos.

## Requisitos

- Node.js 20 ou mais novo e npm.
- Para os testes de aceite: o Chromium do Playwright (`npx playwright install chromium`; em Linux sem as bibliotecas do navegador, `npx playwright install --with-deps chromium`).

## Comando único (instala, sobe o que precisa e roda todos os testes)

A partir de um clone limpo:

```sh
npm run test:tudo
```

Ele encadeia `npm ci`, os testes de unidade (`npm test -- --run`), a instalação do Chromium do Playwright e os testes de aceite (`npm run test:e2e`). Os testes de aceite sobem o próprio servidor Vite numa **porta livre escolhida na hora** (não usam a 5173), então o comando funciona com ou sem a aplicação de pé em `127.0.0.1:5173`. Para fixar a porta dos testes: `E2E_PORT=5199 npm run test:e2e`. Para mudar o número de workers: `E2E_WORKERS=2`.

## Comandos

| O quê | Comando |
| --- | --- |
| Instalar | `npm ci` |
| Subir a aplicação | `npm run dev -- --host 127.0.0.1 --port 5173` e abrir http://127.0.0.1:5173/ |
| Gerar o build | `npm run build` |
| Testes de unidade (Vitest) | `npm test -- --run` |
| Testes de aceite (Playwright, Chromium, 1440 px) | `npm run test:e2e` |
| Tudo, do clone limpo | `npm run test:tudo` |
| Auditoria de dependências | `npm audit --audit-level=high` |

## Estrutura

- `src/main.tsx`, `src/App.tsx`: entrada e raiz (com tratamento de erro que mostra só uma mensagem genérica).
- `src/components/`: a tela (cabeçalho, navegação, cartão de medidas, cartão Resultado).
- `src/domain/`: validação das medidas (`validacao.ts`), cálculo (`calculo.ts`), formatação brasileira (`formato.ts`), estado da calculadora em memória (`estado.ts`) e o catálogo fixo das linhas (`catalogo.ts`).
- `src/styles/`: CSS da tela a 1440 px.
- `tests/unit/`: testes de unidade das regras (Vitest).
- `tests/e2e/`: testes de aceite pela tela (Playwright, Chromium, 1440 px).

## Regras de cálculo

- Área das paredes = comprimento total × altura; porta e janela = área da porta + área da janela; área a pintar = paredes − porta e janela.
- Litros = área a pintar × demãos ÷ rendimento da linha (três casas); galões = litros ÷ 3,6 arredondado para cima; custo = galões × preço do galão; sobra = galões × 3,6 − litros.
- Catálogo: Rende & Cobre Muito (12 m²/L por demão, R$ 159,90), Fosco Sempre Limpo (10, R$ 189,90), Toque Fosco Completo (9, R$ 219,90).
- Cada medida aceita de 0 a 99,99 m, só dígitos e uma vírgula, com até duas casas. Abertura com medida vazia ou zero não é descontada.
- Sem comprimento ou altura das paredes (vazio ou zero), ou com porta e janela iguais ou maiores que as paredes, não há resultado e aparece a orientação.

Toda a aritmética é feita em inteiros (centímetros, centavos, mililitros) para não haver erro de ponto flutuante.

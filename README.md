# Calculadora de tinta de um cômodo

Aplicação web só de front-end (React + Vite + TypeScript), sem back-end, banco, login nem dado pessoal.
Uma tela: a pessoa informa as paredes, a porta e a janela de um cômodo, escolhe a linha de tinta e as demãos,
e vê a área, os litros, os galões de 3,6 L, o custo e a sobra, atualizados a cada alteração.
Nada é guardado: recarregar ou fechar a página volta ao estado de abertura.

O protótipo da tela está em `.factor/iniciativas/sd-tc04-uc-01/prototipo/` (duas imagens).

Caso de demonstração do Pack de Software Delivery. Os nomes de produto, os rendimentos e os preços são ilustrativos.

## Requisitos

- Node.js 20 ou mais novo e npm.
- Chromium: o do Playwright (`npx playwright install chromium`, que o comando único já roda).
  Em sistema musl (Alpine), onde o Chromium do Playwright não roda, use o do sistema
  (`apk add chromium`); ele é achado em `/usr/bin/chromium-browser` ou pela variável `CHROMIUM_PATH`.

## Comando único (instala e roda todos os testes)

A partir de um clone limpo, na pasta do repositório:

```sh
npm run verificar
```

Ele faz, em ordem: `npm ci`; instala o Chromium do Playwright (se não for usar o do sistema);
testes de unidade (`npm test -- --run`); testes de aceite (`npm run test:e2e`) no Chromium a 1440 px.
Os testes de aceite sobem o próprio Vite numa porta livre a partir de 5174, então o comando passa
também com a aplicação de pé em `npm run dev -- --host 127.0.0.1 --port 5173` em outro terminal.
Sai com código 0 só se tudo passar.

## Comandos

| O que | Comando |
| --- | --- |
| Instalar | `npm ci` |
| Subir a aplicação | `npm run dev -- --host 127.0.0.1 --port 5173` e abrir http://127.0.0.1:5173/ |
| Gerar o build | `npm run build` |
| Testes de unidade (Vitest, `tests/unit/`) | `npm test -- --run` |
| Testes de aceite (Playwright, Chromium, `tests/e2e/`) | `npm run test:e2e` |
| Tudo, a partir de um clone limpo | `npm run verificar` |

`npm run test:e2e` sozinho usa a porta 5173 (e reaproveita a aplicação se ela já estiver de pé);
com `E2E_PORT=<porta>` sobe o Vite naquela porta. `E2E_WORKERS` muda o número de workers (padrão 4).

## Estrutura

- `src/domain/`: regras de negócio, sem tela: `medidas.ts` (validação das medidas, RN4 e RN5),
  `calculo.ts` (áreas, litros, galões, custo, sobra e as orientações RN17 e RN18), `catalogo.ts`
  (catálogo fixo das linhas, RN9), `formato.ts` (formato brasileiro, CA11) e `estado.ts`
  (estado em memória, abertura e Limpar, RN6 a RN8).
- `src/components/`: a tela (cabeçalho, navegação, cartão de medidas e cartão Resultado).
- `src/styles/app.css`: o estilo da tela, a 1440 px, seguindo o protótipo.
- `tests/unit/`: um teste por regra de negócio; `tests/e2e/`: um teste de aceite por critério (CA1 a CA14).

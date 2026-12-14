import { expect, test, type BrowserContext, type Page } from '@playwright/test';
import { abrir, conferirEstadoDeAbertura, demaos, linha, preencherParedes } from './apoio';

async function alterarTudo(page: Page) {
  await preencherParedes(page, '14,00', '2,70');
  await linha(page, 'Rende & Cobre Muito').click();
  await demaos(page, 3).click();
}

async function conferirArmazenamentoVazio(page: Page, contexto: BrowserContext) {
  expect(await contexto.cookies()).toEqual([]);
  const armazenado = await page.evaluate(async () => ({
    local: window.localStorage.length,
    sessao: window.sessionStorage.length,
    bancos: (await indexedDB.databases()).length,
    cookie: document.cookie,
  }));
  expect(armazenado).toEqual({ local: 0, sessao: 0, bancos: 0, cookie: '' });
}

test('CA13: recarregar a página volta ao estado de abertura e não guarda dado da sessão', async ({ page, context }) => {
  await abrir(page);
  await alterarTudo(page);
  await conferirArmazenamentoVazio(page, context);
  await page.reload();
  await conferirEstadoDeAbertura(page);
  await conferirArmazenamentoVazio(page, context);
});

test('CA13: fechar e reabrir a página volta ao estado de abertura e não guarda dado da sessão', async ({ page, context }) => {
  await abrir(page);
  await alterarTudo(page);
  await page.close();
  const nova = await context.newPage();
  await abrir(nova);
  await conferirEstadoDeAbertura(nova);
  await conferirArmazenamentoVazio(nova, context);
});

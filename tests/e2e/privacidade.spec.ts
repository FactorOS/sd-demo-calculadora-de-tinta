import { test, expect, type Page, type BrowserContext } from '@playwright/test';
import { abrir, campo, esperarEstadoAbertura, preencherParedes } from './apoio';

async function armazenamentos(page: Page, context: BrowserContext) {
  const dados = await page.evaluate(async () => {
    const bancos = typeof indexedDB.databases === 'function' ? await indexedDB.databases() : [];
    return {
      local: localStorage.length,
      sessao: sessionStorage.length,
      cookieDocumento: document.cookie,
      indexedDB: bancos.length,
    };
  });
  const cookies = await context.cookies();
  return { ...dados, cookies: cookies.length };
}

async function alterarTudo(page: Page) {
  await preencherParedes(page, '14,00', '2,70');
  await campo(page, 'Largura da porta').fill('0,90');
  await page.getByRole('radio', { name: 'Toque Fosco Completo' }).click();
  await page.getByRole('radio', { name: '3 demãos' }).click();
  await expect(page.getByTestId('resultado')).toBeVisible();
}

const VAZIO = { local: 0, sessao: 0, cookieDocumento: '', indexedDB: 0, cookies: 0 };

test.describe('CA13: nada da sessão permanece após recarregar ou fechar a página', () => {
  test('recarregar volta ao estado de abertura sem dado guardado', async ({ page, context }) => {
    await abrir(page);
    await alterarTudo(page);
    expect(await armazenamentos(page, context)).toEqual(VAZIO);
    await page.reload();
    await esperarEstadoAbertura(page);
    expect(await armazenamentos(page, context)).toEqual(VAZIO);
  });

  test('fechar e reabrir a página volta ao estado de abertura sem dado guardado', async ({ browser }) => {
    const contexto = await browser.newContext();
    const pagina = await contexto.newPage();
    await abrir(pagina);
    await alterarTudo(pagina);
    expect(await armazenamentos(pagina, contexto)).toEqual(VAZIO);
    await pagina.close();
    // Reabre no mesmo contexto (mesma "sessão do navegador").
    const reaberta = await contexto.newPage();
    await abrir(reaberta);
    await esperarEstadoAbertura(reaberta);
    expect(await armazenamentos(reaberta, contexto)).toEqual(VAZIO);
    expect((await contexto.storageState()).origins).toEqual([]);
    await contexto.close();
    // E num contexto novo.
    const novo = await browser.newContext();
    const p2 = await novo.newPage();
    await abrir(p2);
    await esperarEstadoAbertura(p2);
    await novo.close();
  });
});

test('CA14: uso sem login e sem dado pessoal', async ({ page, baseURL }) => {
  const requisicoes: { metodo: string; url: string; corpo: string | null }[] = [];
  page.on('request', (r) => requisicoes.push({ metodo: r.method(), url: r.url(), corpo: r.postData() }));
  // Contexto: um consumidor acessa a calculadora, sem autenticação.
  await abrir(page);
  await expect(page.getByLabel(/senha|e-?mail|nome|cpf|telefone|login/i)).toHaveCount(0);
  await expect(page.getByRole('button', { name: /entrar|login/i })).toHaveCount(0);
  await expect(page.locator('input[type=password], input[type=email], input[type=tel], form')).toHaveCount(0);
  // Ação: preenche as medidas.
  await alterarTudo(page);
  // Os únicos campos são as seis medidas.
  const nomes = await page.locator('input').evaluateAll((els) => els.map((e) => (e as HTMLInputElement).name));
  expect(nomes).toEqual(['comprimento_paredes', 'altura_paredes', 'largura_porta', 'altura_porta', 'largura_janela', 'altura_janela']);
  // Nenhum dado sai do navegador: só GET dos arquivos da própria aplicação, sem corpo.
  const origem = new URL(baseURL!).origin;
  for (const r of requisicoes) {
    expect(r.metodo).toBe('GET');
    expect(r.corpo).toBeNull();
    expect(new URL(r.url).origin).toBe(origem);
    expect(r.url).not.toMatch(/14,00|2,70|0,90/);
  }
});

import { expect, test } from '@playwright/test';
import { abrir, cartaoResultado, preencherParedes } from './apoio';

/**
 * CA12: a tela segue os protótipos vazio e preenchido (1440 px, Chromium).
 * A comparação linha a linha é dos itens TEL-T1-S01 a TEL-T1-S13; aqui se capturam
 * os dois estados e se conferem a estrutura e as caixas principais dos protótipos.
 */
async function caixa(locator: import('@playwright/test').Locator) {
  const b = await locator.boundingBox();
  if (!b) throw new Error('sem caixa');
  return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) };
}

test('CA12: tela sem as medidas das paredes segue o protótipo vazio', async ({ page }, info) => {
  await abrir(page);
  await page.evaluate(() => document.fonts.ready);
  expect(page.viewportSize()?.width).toBe(1440);
  await expect(page.locator('.cabecalho')).toContainText('Suvinil');
  await expect(page.locator('.cabecalho')).toContainText('Fale com a gente');
  await expect(page.getByRole('navigation').getByRole('listitem')).toHaveText(['Produtos', 'Cores', 'Ideias de pintura', 'Calculadora de tinta']);
  await expect(page.locator('.caminho')).toHaveText('Início / Calculadora de tinta');
  expect(await caixa(page.locator('.cabecalho'))).toEqual({ x: 0, y: 0, w: 1440, h: 64 });
  expect(await caixa(page.locator('.cartao--medidas'))).toEqual({ x: 136, y: 312, w: 653, h: 778 });
  expect(await caixa(cartaoResultado(page))).toEqual({ x: 821, y: 312, w: 483, h: 165 });
  expect(await caixa(page.getByRole('button', { name: 'LIMPAR' }))).toEqual({ x: 646, y: 1017, w: 114, h: 44 });
  await page.screenshot({ path: info.outputPath('t1-vazio.png') });
});

test('CA12: tela com as medidas preenchidas segue o protótipo preenchido, com números das regras', async ({ page }, info) => {
  await abrir(page);
  await preencherParedes(page, '14,00', '2,70');
  await page.locator('body').click({ position: { x: 1400, y: 1150 } });
  await page.evaluate(() => document.fonts.ready);
  const r = cartaoResultado(page);
  expect(await caixa(r)).toEqual({ x: 821, y: 312, w: 483, h: 584 });
  await expect(r.locator('.resultado__item')).toHaveCount(4);
  await expect(r.locator('.resultado__rotulo')).toHaveText(['Área das paredes', 'Porta e janela', 'Área a pintar', 'Tinta necessária']);
  // números das regras (CA4, CA6), não das imagens
  await expect(r.getByTestId('destaque-galoes')).toHaveText('2 galões de 3,6 L');
  await expect(r.getByTestId('custo')).toContainText('R$ 379,80');
  await page.screenshot({ path: info.outputPath('t1-preenchido.png') });
});

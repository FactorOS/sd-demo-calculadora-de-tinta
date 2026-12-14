import { expect, test } from '@playwright/test';
import { abrir, campo, cartaoResultado, preencherParedes, ROTULOS } from './apoio';

test('QLD-4: texto com HTML ou javascript: digitado nos campos nunca é interpretado', async ({ page }) => {
  const dialogos: string[] = [];
  page.on('dialog', async (d) => {
    dialogos.push(d.message());
    await d.dismiss();
  });
  await abrir(page);
  for (const rotulo of ROTULOS) {
    for (const ataque of ['<img src=x onerror=alert(1)>', 'javascript:alert(1)']) {
      const c = campo(page, rotulo);
      const antes = await c.inputValue();
      await c.fill(ataque);
      await expect(c).toHaveValue(antes);
      await c.pressSequentially(ataque);
      await expect(c).toHaveValue(/^[\d,]*$/);
    }
  }
  await expect(page.locator('img')).toHaveCount(0);
  await expect(page.locator('a[href]:not([href^="http:"]):not([href^="https:"])')).toHaveCount(0);
  expect(dialogos).toEqual([]);
});

test('QLD-5: entradas extremas não mostram detalhe interno nem quebram a página', async ({ page }) => {
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') erros.push(m.text());
  });
  await abrir(page);
  const proibido = /NaN|Infinity|undefined|null|Error|stack|\.tsx?|\.js/;
  const conferir = async () => {
    await expect(page.locator('body')).not.toContainText(proibido);
    await expect(cartaoResultado(page)).toBeVisible();
  };
  await conferir();
  // tudo vazio
  for (const rotulo of ROTULOS) await campo(page, rotulo).fill('');
  await conferir();
  // tudo 99,99
  for (const rotulo of ROTULOS) await campo(page, rotulo).fill('99,99');
  await conferir();
  // paredes no máximo e aberturas zeradas
  for (const rotulo of ROTULOS.slice(2)) await campo(page, rotulo).fill('0');
  await conferir();
  await expect(cartaoResultado(page).getByTestId('resultado')).toHaveCount(1);
  // texto colado inválido
  await campo(page, 'Comprimento total das paredes').fill('1e400');
  await campo(page, 'Altura das paredes').fill('-0,5');
  await conferir();
  // área zero e vírgula sozinha
  await preencherParedes(page, ',', ',');
  await conferir();
  await preencherParedes(page, '0,01', '0,01');
  await conferir();
  expect(erros).toEqual([]);
});

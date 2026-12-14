import { test, expect } from '@playwright/test';
import { abrir, campo, CAMPOS, preencherParedes } from './apoio';

test('QLD-4: dado vindo do usuário nunca exibido como HTML; links só relativos ou http(s)', async ({ page }) => {
  const dialogos: string[] = [];
  page.on('dialog', async (d) => {
    dialogos.push(d.message());
    await d.dismiss();
  });
  await abrir(page);
  const ataque = '<img src=x onerror=alert(1)>';
  for (const c of CAMPOS) {
    const f = campo(page, c.rotulo);
    await f.fill(ataque);
    await f.pressSequentially('<b>oi</b>');
  }
  await page.waitForTimeout(200);
  expect(dialogos).toEqual([]);
  await expect(page.locator('img, b')).toHaveCount(0);
  // Nenhum campo ficou com o texto do ataque.
  for (const c of CAMPOS) await expect(campo(page, c.rotulo)).not.toHaveValue(/[<>a-z]/i);
  // Todo link é relativo ou http/https.
  const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
  for (const h of hrefs) expect(h).toMatch(/^(\/|\.|#|https?:\/\/)/);
});

test('QLD-5: entradas extremas sem erro técnico nem detalhe interno', async ({ page }) => {
  const errosPagina: string[] = [];
  const errosConsole: string[] = [];
  page.on('pageerror', (e) => errosPagina.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errosConsole.push(m.text());
  });
  await abrir(page);
  const proibido = /NaN|Infinity|undefined|null|Error|at .*\.tsx?|stack|exception/;
  const conferir = async () => {
    const texto = await page.locator('body').innerText();
    expect(texto).not.toMatch(proibido);
  };
  // Campos vazios
  for (const c of CAMPOS) await campo(page, c.rotulo).fill('');
  await conferir();
  // Zeros
  for (const c of CAMPOS) await campo(page, c.rotulo).fill('0');
  await conferir();
  // Máximos
  for (const c of CAMPOS) await campo(page, c.rotulo).fill('99,99');
  await conferir();
  await preencherParedes(page, '99,99', '99,99');
  await campo(page, 'Largura da porta').fill('0');
  await campo(page, 'Largura da janela').fill('0');
  await page.getByRole('radio', { name: 'Toque Fosco Completo' }).click();
  await page.getByRole('radio', { name: '3 demãos' }).click();
  await expect(page.getByTestId('resultado')).toBeVisible();
  await conferir();
  // Texto colado muito longo e caracteres inválidos
  const longo = '9'.repeat(10_001);
  for (const c of CAMPOS) {
    await campo(page, c.rotulo).fill(longo);
    await campo(page, c.rotulo).fill('#$%¨&*()çé😀');
  }
  await conferir();
  await page.getByRole('button', { name: 'LIMPAR' }).click();
  await conferir();
  expect(errosPagina).toEqual([]);
  expect(errosConsole).toEqual([]);
});

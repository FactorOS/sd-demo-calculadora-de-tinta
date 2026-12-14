import { expect, test } from '@playwright/test';
import { abrir, cartaoResultado, digitar, ORIENTACAO_PAREDES, preencherParedes } from './apoio';

async function conferirOrientacao(page: import('@playwright/test').Page) {
  const r = cartaoResultado(page);
  await expect(r.getByTestId('orientacao')).toHaveText(ORIENTACAO_PAREDES);
  await expect(r.getByTestId('resultado')).toHaveCount(0);
  await expect(r).not.toContainText('m²');
  await expect(r).not.toContainText('R$');
}

test('CA8: ao abrir, sem paredes, não há resultado e aparece a orientação', async ({ page }) => {
  await abrir(page);
  await conferirOrientacao(page);
});

const CASOS: [string, string, string][] = [
  ['comprimento vazio', '', '2,70'],
  ['altura vazia', '14,00', ''],
  ['comprimento 0', '0', '2,70'],
  ['altura 0', '14,00', '0,00'],
];

for (const [nome, comprimento, altura] of CASOS) {
  test(`CA8: ${nome}: não há resultado e aparece a orientação`, async ({ page }) => {
    await abrir(page);
    await preencherParedes(page, '14,00', '2,70');
    await expect(cartaoResultado(page).getByTestId('resultado')).toHaveCount(1);
    await digitar(page, 'Comprimento total das paredes', comprimento);
    await digitar(page, 'Altura das paredes', altura);
    await conferirOrientacao(page);
  });
}

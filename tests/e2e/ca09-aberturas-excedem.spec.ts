import { expect, test } from '@playwright/test';
import { abrir, cartaoResultado, digitar, ORIENTACAO_ABERTURAS, preencherParedes } from './apoio';

test('CA9 / TEL-T1-ERRO: paredes 1,00 × 1,00 m com aberturas iniciais: sem resultado e a mensagem no cartão Resultado', async ({ page }) => {
  await abrir(page);
  await preencherParedes(page, '1,00', '1,00');
  const r = cartaoResultado(page);
  await expect(r.getByTestId('orientacao')).toHaveText(ORIENTACAO_ABERTURAS);
  await expect(r.getByTestId('resultado')).toHaveCount(0);
  await expect(r).toHaveText(`Resultado${ORIENTACAO_ABERTURAS}`);
  await expect(r).not.toContainText(/\d/);
  // o cartão Resultado é o da coluna direita, x 821–1303
  const caixa = await r.boundingBox();
  expect(caixa && Math.round(caixa.x)).toBe(821);
  expect(caixa && Math.round(caixa.width)).toBe(483);
});

test('CA9: aberturas com área igual à das paredes também não dão resultado', async ({ page }) => {
  await abrir(page);
  // aberturas iniciais = 2,88 m²; paredes 2,88 × 1,00 = 2,88 m²
  await preencherParedes(page, '2,88', '1,00');
  await expect(cartaoResultado(page).getByTestId('orientacao')).toHaveText(ORIENTACAO_ABERTURAS);
  await expect(cartaoResultado(page).getByTestId('resultado')).toHaveCount(0);
  // ao corrigir as medidas, o resultado volta
  await digitar(page, 'Comprimento total das paredes', '14,00');
  await expect(cartaoResultado(page).getByTestId('resultado')).toHaveCount(1);
});

import { expect, test } from '@playwright/test';
import { abrir, cartaoResultado, preencherParedes } from './apoio';

test('CA4: paredes de 37,80 m², porta e janela somando 2,88 m² e área a pintar de 34,92 m²', async ({ page }) => {
  // Contexto: a porta mede 0,80 × 2,10 m e a janela 1,20 × 1,00 m.
  await abrir(page);
  // Ação: a pessoa informa paredes com comprimento total de 14,00 m e altura de 2,70 m.
  await preencherParedes(page, '14,00', '2,70');
  const r = cartaoResultado(page);
  await expect(r.getByTestId('area-paredes')).toContainText('Área das paredes');
  await expect(r.getByTestId('area-paredes')).toContainText('37,80 m²');
  await expect(r.getByTestId('area-paredes')).toContainText('14,00 m × 2,70 m');
  await expect(r.getByTestId('area-aberturas')).toContainText('2,88 m²');
  await expect(r.getByTestId('area-pintar')).toContainText('34,92 m²');
});

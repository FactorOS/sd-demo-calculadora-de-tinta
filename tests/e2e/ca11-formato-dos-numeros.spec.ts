import { expect, test } from '@playwright/test';
import { abrir, cartaoResultado, preencherParedes } from './apoio';

test('CA11: vírgula decimal; áreas com duas casas e m², litros com três casas e L, custo em R$ com duas casas', async ({ page }) => {
  await abrir(page);
  await preencherParedes(page, '14,00', '2,70');
  const r = cartaoResultado(page);
  for (const id of ['area-paredes', 'area-aberturas', 'area-pintar']) {
    await expect(r.getByTestId(id).locator('.resultado__valor')).toHaveText(/^\d{1,3}(\.\d{3})*,\d{2} m²$/);
  }
  await expect(r.getByTestId('area-pintar').locator('.resultado__valor')).toHaveText('34,92 m²');
  await expect(r.getByTestId('tinta-necessaria').locator('.resultado__valor')).toHaveText('6,984 L');
  await expect(r.getByTestId('custo').locator('.resultado__custo-valor')).toHaveText('R$ 379,80');
  await expect(r.getByTestId('rodape')).toHaveText(/R\$ \d+,\d{2}\. Sobram \d+,\d{3} L\.$/);
  // nenhum número com ponto decimal
  await expect(r).not.toContainText(/\d\.\d{1,2}(?!\d)/);
});

test('CA11: área com mais casas é exibida com duas e o milhar com ponto', async ({ page }) => {
  await abrir(page);
  await preencherParedes(page, '99,99', '99,99');
  const r = cartaoResultado(page);
  await expect(r.getByTestId('area-paredes').locator('.resultado__valor')).toHaveText('9.998,00 m²');
  await expect(r.getByTestId('tinta-necessaria').locator('.resultado__valor')).toHaveText(/^\d{1,3}(\.\d{3})*,\d{3} L$/);
  await expect(r.getByTestId('custo').locator('.resultado__custo-valor')).toHaveText(/^R\$ \d{1,3}(\.\d{3})*,\d{2}$/);
});

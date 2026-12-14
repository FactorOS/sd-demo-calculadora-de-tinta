import { expect, test } from '@playwright/test';
import { abrir, campo, cartaoResultado, digitar, preencherParedes } from './apoio';

test.beforeEach(async ({ page }) => {
  // Contexto: paredes 14,00 × 2,70 m, porta 0,80 × 2,10 m e janela 1,20 × 1,00 m.
  await abrir(page);
  await preencherParedes(page, '14,00', '2,70');
  await expect(cartaoResultado(page).getByTestId('area-aberturas')).toContainText('2,88 m²');
});

test('CA5: zerar uma medida da porta não desconta a porta; a janela continua descontada', async ({ page }) => {
  await digitar(page, 'Largura da porta', '0');
  const r = cartaoResultado(page);
  await expect(r.getByTestId('area-aberturas')).toContainText('1,20 m²');
  await expect(r.getByTestId('area-pintar')).toContainText('36,60 m²');
  await expect(campo(page, 'Largura da porta')).toHaveValue('0');
});

test('CA5: zerar uma medida da janela não desconta a janela; a porta continua descontada', async ({ page }) => {
  await digitar(page, 'Altura da janela', '0,00');
  const r = cartaoResultado(page);
  await expect(r.getByTestId('area-aberturas')).toContainText('1,68 m²');
  await expect(r.getByTestId('area-pintar')).toContainText('36,12 m²');
  await expect(campo(page, 'Altura da janela')).toHaveValue('0,00');
});

import { expect, test } from '@playwright/test';
import { abrir, campo, cartaoResultado, preencherParedes, ROTULOS } from './apoio';

test('CA1: a tela permite informar as seis medidas de um único cômodo, com uma porta e uma janela', async ({ page }) => {
  // Contexto: a calculadora está no estado de abertura.
  await abrir(page);
  await expect(page.locator('input')).toHaveCount(6);
  for (const rotulo of ROTULOS) await expect(campo(page, rotulo)).toBeEditable();
  await expect(page.getByRole('group', { name: 'Paredes' })).toHaveCount(1);
  await expect(page.getByRole('group', { name: 'Porta' })).toHaveCount(1);
  await expect(page.getByRole('group', { name: 'Janela' })).toHaveCount(1);
  // inicialmente as paredes estão vazias, a porta mede 0,80 × 2,10 m e a janela 1,20 × 1,00 m
  await expect(campo(page, 'Comprimento total das paredes')).toHaveValue('');
  await expect(campo(page, 'Altura das paredes')).toHaveValue('');
  await expect(campo(page, 'Largura da porta')).toHaveValue('0,80');
  await expect(campo(page, 'Altura da porta')).toHaveValue('2,10');
  await expect(campo(page, 'Largura da janela')).toHaveValue('1,20');
  await expect(campo(page, 'Altura da janela')).toHaveValue('1,00');

  // Ação: a pessoa informa comprimento total e altura das paredes e as dimensões da porta e da janela.
  await preencherParedes(page, '12,50', '2,80');
  await campo(page, 'Largura da porta').fill('0,90');
  await campo(page, 'Altura da porta').fill('2,00');
  await campo(page, 'Largura da janela').fill('1,50');
  await campo(page, 'Altura da janela').fill('1,20');
  for (const [rotulo, valor] of [
    ['Comprimento total das paredes', '12,50'],
    ['Altura das paredes', '2,80'],
    ['Largura da porta', '0,90'],
    ['Altura da porta', '2,00'],
    ['Largura da janela', '1,50'],
    ['Altura da janela', '1,20'],
  ] as const) {
    await expect(campo(page, rotulo)).toHaveValue(valor);
  }
  // 12,50 × 2,80 = 35,00; 0,90 × 2,00 + 1,50 × 1,20 = 3,60
  await expect(cartaoResultado(page).getByTestId('area-paredes')).toContainText('35,00 m²');
  await expect(cartaoResultado(page).getByTestId('area-aberturas')).toContainText('3,60 m²');
});

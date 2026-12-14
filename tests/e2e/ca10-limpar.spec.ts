import { expect, test } from '@playwright/test';
import { abrir, campo, cartaoResultado, conferirEstadoDeAbertura, demaos, digitar, linha, preencherParedes } from './apoio';

test('CA10: LIMPAR restaura o estado de abertura', async ({ page }) => {
  // Contexto: a pessoa alterou as medidas, a linha e as demãos.
  await abrir(page);
  await preencherParedes(page, '14,00', '2,70');
  await digitar(page, 'Largura da porta', '1,10');
  await digitar(page, 'Altura da janela', '0');
  await linha(page, 'Toque Fosco Completo').click();
  await demaos(page, 3).click();
  await expect(cartaoResultado(page).getByTestId('resultado')).toHaveCount(1);
  await expect(campo(page, 'Largura da porta')).toHaveValue('1,10');

  // Ação: a pessoa aciona Limpar.
  await page.getByRole('button', { name: 'LIMPAR' }).click();
  await conferirEstadoDeAbertura(page);
});

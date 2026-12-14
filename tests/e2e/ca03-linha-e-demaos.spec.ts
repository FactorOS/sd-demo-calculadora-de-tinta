import { expect, test } from '@playwright/test';
import { abrir, demaos, linha } from './apoio';

test('CA3: linha inicial Fosco Sempre Limpo, escolha única entre as três linhas e demãos 1, 2 e 3 com 2 inicial', async ({ page }) => {
  // Contexto: a calculadora acaba de abrir.
  await abrir(page);
  const linhas = page.getByRole('radiogroup', { name: 'Linha de tinta' }).getByRole('radio');
  await expect(linhas).toHaveText(['Rende & Cobre Muito', 'Fosco Sempre Limpo', 'Toque Fosco Completo']);
  await expect(linha(page, 'Fosco Sempre Limpo')).toHaveAttribute('aria-checked', 'true');
  const opcoesDemaos = page.getByRole('radiogroup', { name: 'Demãos' }).getByRole('radio');
  await expect(opcoesDemaos).toHaveText(['1', '2', '3']);
  await expect(demaos(page, 2)).toHaveAttribute('aria-checked', 'true');

  // Ação: a pessoa consulta e altera a linha de tinta e as demãos.
  for (const nome of ['Rende & Cobre Muito', 'Toque Fosco Completo', 'Fosco Sempre Limpo']) {
    await linha(page, nome).click();
    await expect(linha(page, nome)).toHaveAttribute('aria-checked', 'true');
    await expect(linhas.and(page.locator('[aria-checked="true"]'))).toHaveCount(1);
  }
  for (const n of [1, 3, 2] as const) {
    await demaos(page, n).click();
    await expect(demaos(page, n)).toHaveAttribute('aria-checked', 'true');
    await expect(opcoesDemaos.and(page.locator('[aria-checked="true"]'))).toHaveCount(1);
  }
});

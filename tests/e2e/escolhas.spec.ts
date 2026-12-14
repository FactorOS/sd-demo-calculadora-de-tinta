import { test, expect } from '@playwright/test';
import { abrir } from './apoio';

test('CA3: linha inicial, escolha única de linha e opções de demãos', async ({ page }) => {
  // Contexto: a calculadora acaba de abrir.
  await abrir(page);
  const linhas = page.getByRole('radiogroup', { name: 'Linha de tinta' }).getByRole('radio');
  await expect(linhas).toHaveText(['Rende & Cobre Muito', 'Fosco Sempre Limpo', 'Toque Fosco Completo']);
  await expect(page.getByRole('radio', { name: 'Fosco Sempre Limpo' })).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('[role=radiogroup][aria-labelledby=rotulo-linha] [aria-checked=true]')).toHaveCount(1);

  const demaos = page.getByRole('radiogroup', { name: 'Demãos' }).getByRole('radio');
  await expect(demaos).toHaveText(['1', '2', '3']);
  await expect(page.getByRole('radio', { name: '2 demãos' })).toHaveAttribute('aria-checked', 'true');

  // Ação: a pessoa altera a linha e as demãos; continua havendo uma só escolha.
  for (const nome of ['Rende & Cobre Muito', 'Toque Fosco Completo', 'Fosco Sempre Limpo']) {
    await page.getByRole('radio', { name: nome }).click();
    await expect(page.getByRole('radio', { name: nome })).toHaveAttribute('aria-checked', 'true');
    await expect(page.locator('[role=radiogroup][aria-labelledby=rotulo-linha] [aria-checked=true]')).toHaveCount(1);
  }
  for (const n of ['1 demão', '3 demãos', '2 demãos']) {
    await page.getByRole('radio', { name: n }).click();
    await expect(page.getByRole('radio', { name: n })).toHaveAttribute('aria-checked', 'true');
    await expect(page.locator('[role=radiogroup][aria-labelledby=rotulo-demaos] [aria-checked=true]')).toHaveCount(1);
  }
});

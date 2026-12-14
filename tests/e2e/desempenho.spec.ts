import { test, expect, type Page } from '@playwright/test';
import { abrir, campo, CAMPOS, preencherParedes } from './apoio';

/** Mede o tempo entre a ação e o resultado novo aparecer na tela. */
async function medir(page: Page, acao: () => Promise<void>, esperado: { testid: string; texto: string }) {
  const inicio = Date.now();
  await acao();
  await expect(page.getByTestId(esperado.testid)).toContainText(esperado.texto, { timeout: 1000 });
  return Date.now() - inicio;
}

test.describe('CA7: atualização automática em menos de 1 segundo, sem botão de calcular', () => {
  test('não há botão de calcular', async ({ page }) => {
    await abrir(page);
    // Os únicos botões da tela são as escolhas e o LIMPAR.
    await expect(page.locator('button')).toHaveText([
      'Rende & Cobre Muito',
      'Fosco Sempre Limpo',
      'Toque Fosco Completo',
      '1',
      '2',
      '3',
      'LIMPAR',
    ]);
    await expect(page.getByRole('button', { name: /calcular/i })).toHaveCount(0);
    await expect(page.getByText(/calcular/i)).toHaveCount(0);
  });

  test('cada campo de medida atualiza o resultado em menos de 1 s', async ({ page }) => {
    await abrir(page);
    await preencherParedes(page, '14,00', '2,70');
    await expect(page.getByTestId('area-pintar')).toContainText('34,92 m²');
    // Para cada campo, um valor novo e a área a pintar que ele produz (regras RN10–RN12).
    const alteracoes: [string, string, string][] = [
      [CAMPOS[0].rotulo, '10,00', '24,12 m²'], // 10 × 2,70 − 2,88
      [CAMPOS[1].rotulo, '3,00', '27,12 m²'], // 10 × 3 − 2,88
      [CAMPOS[2].rotulo, '1,00', '26,70 m²'], // 30 − (1 × 2,10 + 1,20)
      [CAMPOS[3].rotulo, '2,00', '26,80 m²'], // 30 − (2 + 1,20)
      [CAMPOS[4].rotulo, '1,50', '26,50 m²'], // 30 − (2 + 1,50)
      [CAMPOS[5].rotulo, '1,20', '26,20 m²'], // 30 − (2 + 1,80)
    ];
    for (const [rotulo, valor, area] of alteracoes) {
      const ms = await medir(page, () => campo(page, rotulo).fill(valor), { testid: 'area-pintar', texto: area });
      expect(ms, `${rotulo} levou ${ms} ms`).toBeLessThan(1000);
    }
  });

  test('trocar a linha e as demãos atualiza em menos de 1 s (inclui Toque Fosco Completo e 3 demãos)', async ({ page }) => {
    await abrir(page);
    await preencherParedes(page, '14,00', '2,70');
    let ms = await medir(page, () => page.getByRole('radio', { name: 'Toque Fosco Completo' }).click(), {
      testid: 'litros',
      texto: '7,760 L',
    });
    expect(ms).toBeLessThan(1000);
    ms = await medir(page, () => page.getByRole('radio', { name: '3 demãos' }).click(), { testid: 'litros', texto: '11,640 L' });
    expect(ms).toBeLessThan(1000);
    await expect(page.getByTestId('custo')).toContainText('R$ 879,60');
    ms = await medir(page, () => page.getByRole('radio', { name: 'Rende & Cobre Muito' }).click(), {
      testid: 'litros',
      texto: '8,730 L',
    });
    expect(ms).toBeLessThan(1000);
    ms = await medir(page, () => page.getByRole('radio', { name: '1 demão' }).click(), { testid: 'litros', texto: '2,910 L' });
    expect(ms).toBeLessThan(1000);
  });
});

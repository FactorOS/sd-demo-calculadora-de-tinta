import { expect, test, type Page } from '@playwright/test';
import { abrir, cartaoResultado, preencherParedes } from './apoio';

/**
 * Mede, na página, o tempo entre a alteração e o texto esperado no resultado:
 * dispara a alteração e observa o DOM até o texto aparecer (limite: 1 segundo).
 */
async function medir(page: Page, alterar: string, alvo: string, esperado: string): Promise<number> {
  return page.evaluate(
    ({ alterar, alvo, esperado }) =>
      new Promise<number>((resolve) => {
        const inicio = performance.now();
        const confere = () => document.querySelector(`[data-testid="${alvo}"]`)?.textContent?.includes(esperado);
        const obs = new MutationObserver(() => {
          if (confere()) {
            obs.disconnect();
            resolve(performance.now() - inicio);
          }
        });
        obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true });
        const [tipo, alvoAlteracao, valor] = alterar.split('|');
        if (tipo === 'campo') {
          const entrada = document.getElementById(alvoAlteracao) as HTMLInputElement;
          const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
          setter?.call(entrada, valor);
          entrada.dispatchEvent(new Event('input', { bubbles: true }));
        } else {
          const botao = Array.from(document.querySelectorAll('[role="radio"]')).find(
            (b) => b.getAttribute('aria-label') === alvoAlteracao || b.textContent === alvoAlteracao,
          ) as HTMLButtonElement;
          botao.click();
        }
        setTimeout(() => resolve(confere() ? 0 : 9999), 1000);
      }),
    { alterar, alvo, esperado },
  );
}

test.beforeEach(async ({ page }) => {
  // Contexto: medidas que permitem cálculo válido, no Chromium a 1440 px.
  await abrir(page);
  await preencherParedes(page, '14,00', '2,70');
  await expect(cartaoResultado(page).getByTestId('area-pintar')).toContainText('34,92 m²');
});

test('CA7: não existe botão de calcular', async ({ page }) => {
  await expect(page.getByRole('button', { name: /calcular/i })).toHaveCount(0);
  await expect(page.getByRole('button').filter({ hasNotText: /^(LIMPAR|[123]|Rende & Cobre Muito|Fosco Sempre Limpo|Toque Fosco Completo)$/ })).toHaveCount(0);
});

const ALTERACOES: [string, string, string, string][] = [
  ['comprimento', 'campo|comprimento_paredes|10,00', 'area-paredes', '27,00 m²'],
  ['altura das paredes', 'campo|altura_paredes|3,00', 'area-paredes', '42,00 m²'],
  ['largura da porta', 'campo|largura_porta|1,00', 'area-aberturas', '3,30 m²'],
  ['altura da porta', 'campo|altura_porta|2,00', 'area-aberturas', '2,80 m²'],
  ['largura da janela', 'campo|largura_janela|2,00', 'area-aberturas', '3,68 m²'],
  ['altura da janela', 'campo|altura_janela|1,50', 'area-aberturas', '3,48 m²'],
  ['linha Toque Fosco Completo', 'radio|Toque Fosco Completo', 'tinta-necessaria', '7,760 L'],
  ['3 demãos', 'radio|3 demãos', 'tinta-necessaria', '10,476 L'],
];

for (const [nome, alterar, alvo, esperado] of ALTERACOES) {
  test(`CA7: alterar ${nome} atualiza o resultado em menos de 1 segundo`, async ({ page }) => {
    const ms = await medir(page, alterar, alvo, esperado);
    expect(ms).toBeLessThan(1000);
    await expect(cartaoResultado(page).getByTestId(alvo)).toContainText(esperado);
  });
}

test('CA7: Toque Fosco Completo e 3 demãos juntos atualizam em menos de 1 segundo', async ({ page }) => {
  expect(await medir(page, 'radio|Toque Fosco Completo', 'tinta-necessaria', '7,760 L')).toBeLessThan(1000);
  expect(await medir(page, 'radio|3 demãos', 'tinta-necessaria', '11,640 L')).toBeLessThan(1000);
  await expect(cartaoResultado(page).getByTestId('destaque-galoes')).toHaveText('4 galões de 3,6 L');
  await expect(cartaoResultado(page).getByTestId('custo')).toContainText('R$ 879,60');
});

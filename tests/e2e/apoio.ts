import { expect, type Page, type Locator } from '@playwright/test';

export const ORIENTACAO_PAREDES = 'Informe o comprimento total e a altura das paredes para ver o resultado.';
export const ORIENTACAO_ABERTURAS = 'A porta e a janela somam mais que as paredes. Revise as medidas.';

export const CAMPOS = [
  { id: 'comprimento_paredes', rotulo: 'Comprimento total das paredes' },
  { id: 'altura_paredes', rotulo: 'Altura das paredes' },
  { id: 'largura_porta', rotulo: 'Largura da porta' },
  { id: 'altura_porta', rotulo: 'Altura da porta' },
  { id: 'largura_janela', rotulo: 'Largura da janela' },
  { id: 'altura_janela', rotulo: 'Altura da janela' },
] as const;

export function campo(page: Page, rotulo: string): Locator {
  return page.getByLabel(rotulo, { exact: true });
}

export async function abrir(page: Page) {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Quanto de tinta este cômodo precisa?' })).toBeVisible();
}

export async function preencherParedes(page: Page, comprimento: string, altura: string) {
  await campo(page, 'Comprimento total das paredes').fill(comprimento);
  await campo(page, 'Altura das paredes').fill(altura);
}

export const cartaoResultado = (page: Page) => page.getByRole('region', { name: 'Resultado' });

export function linhaDetalhe(page: Page, testid: string) {
  return page.getByTestId(testid);
}

export async function valorDetalhe(page: Page, testid: string) {
  return (await page.getByTestId(testid).locator('.detalhe-valor').innerText()).trim();
}

export async function lerResultado(page: Page) {
  return {
    destaque: (await page.getByTestId('destaque').innerText()).trim(),
    linhaDemaos: (await page.getByTestId('linha-demaos').innerText()).trim(),
    paredes: await valorDetalhe(page, 'area-paredes'),
    aberturas: await valorDetalhe(page, 'area-aberturas'),
    pintar: await valorDetalhe(page, 'area-pintar'),
    litros: await valorDetalhe(page, 'litros'),
    custo: (await page.getByTestId('custo').locator('.custo-valor').innerText()).trim(),
    rodape: (await page.getByTestId('rodape').innerText()).trim(),
  };
}

export async function esperarEstadoAbertura(page: Page) {
  await expect(campo(page, 'Comprimento total das paredes')).toHaveValue('');
  await expect(campo(page, 'Altura das paredes')).toHaveValue('');
  await expect(campo(page, 'Largura da porta')).toHaveValue('0,80');
  await expect(campo(page, 'Altura da porta')).toHaveValue('2,10');
  await expect(campo(page, 'Largura da janela')).toHaveValue('1,20');
  await expect(campo(page, 'Altura da janela')).toHaveValue('1,00');
  await expect(page.getByRole('radio', { name: 'Fosco Sempre Limpo' })).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByRole('radio', { name: '2 demãos' })).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByTestId('resultado')).toHaveCount(0);
  await expect(page.getByTestId('orientacao')).toHaveText(ORIENTACAO_PAREDES);
}

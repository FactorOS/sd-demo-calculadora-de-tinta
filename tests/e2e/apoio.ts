import { expect, type Locator, type Page } from '@playwright/test';

export const ORIENTACAO_PAREDES = 'Informe o comprimento total e a altura das paredes para ver o resultado.';
export const ORIENTACAO_ABERTURAS = 'A porta e a janela somam mais que as paredes. Revise as medidas.';

export const ROTULOS = [
  'Comprimento total das paredes',
  'Altura das paredes',
  'Largura da porta',
  'Altura da porta',
  'Largura da janela',
  'Altura da janela',
] as const;

export type Rotulo = (typeof ROTULOS)[number];

export async function abrir(page: Page) {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Quanto de tinta este cômodo precisa?' })).toBeVisible();
}

export function campo(page: Page, rotulo: Rotulo): Locator {
  return page.getByLabel(rotulo, { exact: true });
}

/** Digita como uma pessoa, tecla a tecla, depois de esvaziar o campo. */
export async function digitar(page: Page, rotulo: Rotulo, texto: string) {
  const c = campo(page, rotulo);
  await c.fill('');
  await c.pressSequentially(texto);
}

export async function preencherParedes(page: Page, comprimento: string, altura: string) {
  await digitar(page, 'Comprimento total das paredes', comprimento);
  await digitar(page, 'Altura das paredes', altura);
}

export function cartaoResultado(page: Page): Locator {
  return page.getByRole('region', { name: 'Resultado' });
}

export function linha(page: Page, nome: string): Locator {
  return page.getByRole('radiogroup', { name: 'Linha de tinta' }).getByRole('radio', { name: nome, exact: true });
}

export function demaos(page: Page, n: 1 | 2 | 3): Locator {
  return page.getByRole('radiogroup', { name: 'Demãos' }).getByRole('radio', { name: `${n} ${n === 1 ? 'demão' : 'demãos'}` });
}

export async function conferirEstadoDeAbertura(page: Page) {
  await expect(campo(page, 'Comprimento total das paredes')).toHaveValue('');
  await expect(campo(page, 'Altura das paredes')).toHaveValue('');
  await expect(campo(page, 'Largura da porta')).toHaveValue('0,80');
  await expect(campo(page, 'Altura da porta')).toHaveValue('2,10');
  await expect(campo(page, 'Largura da janela')).toHaveValue('1,20');
  await expect(campo(page, 'Altura da janela')).toHaveValue('1,00');
  await expect(linha(page, 'Fosco Sempre Limpo')).toHaveAttribute('aria-checked', 'true');
  await expect(demaos(page, 2)).toHaveAttribute('aria-checked', 'true');
  await expect(cartaoResultado(page).getByTestId('resultado')).toHaveCount(0);
  await expect(cartaoResultado(page).getByTestId('orientacao')).toHaveText(ORIENTACAO_PAREDES);
}

import { test, expect, type Page } from '@playwright/test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { abrir, preencherParedes, ORIENTACAO_PAREDES } from './apoio';

/**
 * CA12: a tela segue os protótipos vazio (M2) e preenchido (M1) a 1440 px no
 * Chromium. As posições e cores esperadas são as da Especificação de tela
 * (medidas no print); a conferência visual seção a seção é feita à parte
 * (TEL-T1-S01 a TEL-T1-S13).
 */
const PASTA = '.factor/iniciativas/sd-tc04-uc-01/prototipo';
type Caixa = [x: number, y: number, largura: number, altura: number];

async function caixa(page: Page, seletor: string, indice = 0) {
  const r = await page.locator(seletor).nth(indice).boundingBox();
  if (!r) throw new Error(`sem caixa para ${seletor}`);
  return r;
}

async function conferirCaixa(page: Page, seletor: string, esperado: Caixa, indice = 0, tolerancia = 1) {
  const r = await caixa(page, seletor, indice);
  const [x, y, w, h] = esperado;
  expect.soft(Math.abs(r.x - x), `${seletor}[${indice}] x=${r.x}`).toBeLessThanOrEqual(tolerancia);
  expect.soft(Math.abs(r.y - y), `${seletor}[${indice}] y=${r.y}`).toBeLessThanOrEqual(tolerancia);
  expect.soft(Math.abs(r.width - w), `${seletor}[${indice}] largura=${r.width}`).toBeLessThanOrEqual(tolerancia);
  expect.soft(Math.abs(r.height - h), `${seletor}[${indice}] altura=${r.height}`).toBeLessThanOrEqual(tolerancia);
}

async function estilo(page: Page, seletor: string, prop: string, indice = 0) {
  return page.locator(seletor).nth(indice).evaluate((e, p) => getComputedStyle(e).getPropertyValue(p), prop);
}

test.describe('CA12: a tela segue os protótipos vazio e preenchido (Chromium, 1440 px)', () => {
  test('as imagens do protótipo existem na pasta da iniciativa', async () => {
    expect(existsSync(join(PASTA, 'tela-calculadora-vazia.png'))).toBe(true);
    expect(existsSync(join(PASTA, 'tela-calculadora-preenchida.png'))).toBe(true);
  });

  test('sem as medidas das paredes, a tela segue o protótipo vazio (M2)', async ({ page }) => {
    await abrir(page);
    expect(page.viewportSize()?.width).toBe(1440);
    // Cabeçalho e navegação (T1-S01, T1-S02)
    await conferirCaixa(page, '.cabecalho', [0, 0, 1440, 64]);
    await conferirCaixa(page, '.navegacao', [0, 64, 1440, 48]);
    await expect(page.locator('.navegacao-item')).toHaveText(['Produtos', 'Cores', 'Ideias de pintura', 'Calculadora de tinta']);
    expect(await estilo(page, '.navegacao-item-atual', 'color')).toBe('rgb(246, 102, 2)');
    await expect(page.locator('.marca-nome')).toHaveText('Suvinil');
    await expect(page.locator('.contato')).toHaveText('Fale com a gente');
    // Caminho, título e introdução (T1-S03)
    await expect(page.locator('.caminho')).toHaveText('Início / Calculadora de tinta');
    await expect(page.locator('h1')).toHaveText('Quanto de tinta este cômodo precisa?');
    await expect(page.locator('.introducao')).toHaveText(
      'Informe as paredes, a porta e a janela do cômodo. A calculadora mostra a área,os litros, os galões e o custo.',
    );
    // Dois cartões (T1-S04)
    await conferirCaixa(page, '.cartao-medidas', [136, 312, 653, 778]);
    await conferirCaixa(page, '.cartao-resultado', [821, 312, 483, 165]);
    expect(await estilo(page, '.cartao-resultado', 'background-color')).toBe('rgb(247, 247, 247)');
    expect(await estilo(page, '.cartao-medidas', 'box-shadow')).toBe('none');
    // Linha e demãos (T1-S05)
    await conferirCaixa(page, '.opcao', [165, 418, 187, 40], 0);
    await conferirCaixa(page, '.opcao', [362, 418, 186, 40], 1);
    await conferirCaixa(page, '.opcao', [558, 418, 199, 40], 2);
    await conferirCaixa(page, '.opcao', [165, 510, 56, 40], 3);
    expect(await estilo(page, '.opcao-selecionada', 'border-top-color')).toBe('rgb(246, 102, 2)');
    // Campos (T1-S06 a T1-S08)
    await conferirCaixa(page, '.campo-entrada', [165, 655, 289, 44], 0);
    await conferirCaixa(page, '.campo-entrada', [470, 655, 290, 44], 1);
    await conferirCaixa(page, '.campo-entrada', [165, 800, 289, 44], 2);
    await conferirCaixa(page, '.campo-entrada', [165, 945, 289, 44], 4);
    await expect(page.locator('#comprimento_paredes')).toHaveAttribute('placeholder', '0,00');
    await conferirCaixa(page, '.botao-limpar', [646, 1017, 114, 44]);
    // Resultado vazio (T1-S09)
    await expect(page.getByTestId('orientacao')).toHaveText(ORIENTACAO_PAREDES);
    await expect(page.getByTestId('resultado')).toHaveCount(0);
  });

  test('com as medidas preenchidas, a tela segue o protótipo preenchido (M1) e os números seguem as regras', async ({ page }) => {
    await abrir(page);
    await preencherParedes(page, '14,00', '2,70');
    await conferirCaixa(page, '.cartao-resultado', [821, 312, 483, 584]);
    await conferirCaixa(page, '.cartao-medidas', [136, 312, 653, 778]);
    await expect(page.locator('.detalhe-rotulo')).toHaveText(['Área das paredes', 'Porta e janela', 'Área a pintar', 'Tinta necessária']);
    await expect(page.locator('.custo-rotulo')).toHaveText('Custo estimado');
    // Valores à direita, terminando em x 1274 (T1-S11)
    for (let i = 0; i < 4; i++) {
      const r = await caixa(page, '.detalhe-valor', i);
      expect.soft(Math.abs(r.x + r.width - 1275)).toBeLessThanOrEqual(1);
    }
    // Divisor preto de 2 px em y 771 (T1-S13)
    const custo = await caixa(page, '.custo');
    expect.soft(Math.abs(custo.y - 771)).toBeLessThanOrEqual(1);
    expect(await estilo(page, '.custo', 'border-top-width')).toBe('2px');
    expect(await estilo(page, '.custo', 'border-top-color')).toBe('rgb(0, 0, 0)');
    expect(await estilo(page, '.destaque-numero', 'color')).toBe('rgb(246, 102, 2)');
    // Os números saem das regras, não da imagem.
    await expect(page.getByTestId('destaque')).toHaveText('2 galões de 3,6 L');
    await expect(page.getByTestId('custo')).toContainText('R$ 379,80');
  });
});

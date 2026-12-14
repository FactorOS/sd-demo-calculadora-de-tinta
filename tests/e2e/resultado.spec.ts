import { test, expect } from '@playwright/test';
import { abrir, campo, lerResultado, preencherParedes, valorDetalhe, ORIENTACAO_ABERTURAS, ORIENTACAO_PAREDES } from './apoio';

test.describe('História: ver áreas, litros, galões e custo', () => {
  test('CA4: áreas das paredes, da porta e janela e área a pintar', async ({ page }) => {
    // Contexto: porta 0,80 × 2,10 m e janela 1,20 × 1,00 m (abertura).
    await abrir(page);
    // Ação: paredes com 14,00 m e 2,70 m.
    await preencherParedes(page, '14,00', '2,70');
    expect(await valorDetalhe(page, 'area-paredes')).toBe('37,80 m²');
    expect(await valorDetalhe(page, 'area-aberturas')).toBe('2,88 m²');
    expect(await valorDetalhe(page, 'area-pintar')).toBe('34,92 m²');
    await expect(page.getByTestId('area-paredes')).toContainText('14,00 m × 2,70 m');
  });

  test('CA5: porta com medida zerada tem área zero e não é descontada', async ({ page }) => {
    await abrir(page);
    await preencherParedes(page, '14,00', '2,70');
    await campo(page, 'Largura da porta').fill('0');
    // Só a janela (1,20 m²) é descontada.
    expect(await valorDetalhe(page, 'area-aberturas')).toBe('1,20 m²');
    expect(await valorDetalhe(page, 'area-pintar')).toBe('36,60 m²');
  });

  test('CA5: janela com medida zerada tem área zero e não é descontada', async ({ page }) => {
    await abrir(page);
    await preencherParedes(page, '14,00', '2,70');
    await campo(page, 'Altura da janela').fill('0,00');
    // Só a porta (1,68 m²) é descontada.
    expect(await valorDetalhe(page, 'area-aberturas')).toBe('1,68 m²');
    expect(await valorDetalhe(page, 'area-pintar')).toBe('36,12 m²');
  });

  test('CA6: litros, galões, custo e sobra com Fosco Sempre Limpo e 2 demãos', async ({ page }) => {
    // Contexto: área a pintar de 34,92 m², Fosco Sempre Limpo e 2 demãos.
    await abrir(page);
    await preencherParedes(page, '14,00', '2,70');
    const r = await lerResultado(page);
    expect(r.pintar).toBe('34,92 m²');
    expect(r.litros).toBe('6,984 L');
    expect(r.destaque).toBe('2 galões de 3,6 L');
    expect(r.custo).toBe('R$ 379,80');
    expect(r.rodape).toBe('2 galões de R$ 189,90. Sobram 0,216 L.');
    await expect(page.getByTestId('litros')).toContainText('10 m² por litro, por demão');
  });

  const outras = [
    // litros = 34,92 × 2 ÷ rendimento; galões = teto(litros ÷ 3,6); custo = galões × preço; sobra = galões × 3,6 − litros
    { nome: 'Rende & Cobre Muito', rend: '12', litros: '5,820 L', galoes: 2, preco: 'R$ 159,90', custo: 'R$ 319,80', sobra: '1,380 L' },
    { nome: 'Toque Fosco Completo', rend: '9', litros: '7,760 L', galoes: 3, preco: 'R$ 219,90', custo: 'R$ 659,70', sobra: '3,040 L' },
  ];
  for (const o of outras) {
    test(`CA6: catálogo da linha ${o.nome}`, async ({ page }) => {
      await abrir(page);
      await preencherParedes(page, '14,00', '2,70');
      await page.getByRole('radio', { name: o.nome }).click();
      const r = await lerResultado(page);
      expect(r.litros).toBe(o.litros);
      expect(r.destaque).toBe(`${o.galoes} galões de 3,6 L`);
      expect(r.custo).toBe(o.custo);
      expect(r.rodape).toBe(`${o.galoes} galões de ${o.preco}. Sobram ${o.sobra}.`);
      expect(r.linhaDemaos).toBe(`${o.nome} · 2 demãos`);
      await expect(page.getByTestId('litros')).toContainText(`${o.rend} m² por litro, por demão`);
    });
  }

  const semParedes: [string, string, string][] = [
    ['ao abrir', '', ''],
    ['comprimento vazio', '', '2,70'],
    ['altura vazia', '14,00', ''],
    ['comprimento 0', '0', '2,70'],
    ['altura 0', '14,00', '0'],
  ];
  for (const [nome, c, a] of semParedes) {
    test(`CA8: orientação quando ${nome}`, async ({ page }) => {
      await abrir(page);
      if (c || a) await preencherParedes(page, c, a);
      await expect(page.getByTestId('resultado')).toHaveCount(0);
      await expect(page.getByTestId('orientacao')).toHaveText(ORIENTACAO_PAREDES);
    });
  }

  test('CA9: mensagem quando porta e janela somam área igual ou maior que a das paredes', async ({ page }) => {
    await abrir(page);
    // Paredes 1,00 × 1,00 m com as aberturas iniciais (2,88 m² ≥ 1,00 m²).
    await preencherParedes(page, '1,00', '1,00');
    await expect(page.getByTestId('resultado')).toHaveCount(0);
    await expect(page.getByTestId('orientacao')).toHaveText(ORIENTACAO_ABERTURAS);
    // Área igual (2,88 × 1,00 = 2,88 m²) também.
    await preencherParedes(page, '2,88', '1,00');
    await expect(page.getByTestId('orientacao')).toHaveText(ORIENTACAO_ABERTURAS);
    await expect(page.getByTestId('resultado')).toHaveCount(0);
  });

  test('CA11: formato dos números (vírgula decimal, casas e unidades)', async ({ page }) => {
    // Contexto: há um resultado calculado (34,92 m², 6,984 L e R$ 379,80).
    await abrir(page);
    await preencherParedes(page, '14,00', '2,70');
    const r = await lerResultado(page);
    for (const area of [r.paredes, r.aberturas, r.pintar]) expect(area).toMatch(/^\d{1,3}(\.\d{3})*,\d{2} m²$/);
    expect(r.litros).toMatch(/^\d{1,3}(\.\d{3})*,\d{3} L$/);
    expect(r.custo).toMatch(/^R\$ \d{1,3}(\.\d{3})*,\d{2}$/);
    expect([r.pintar, r.litros, r.custo]).toEqual(['34,92 m²', '6,984 L', 'R$ 379,80']);
    expect(r.rodape).toMatch(/Sobram \d+,\d{3} L\.$/);
    const texto = await page.getByTestId('resultado').innerText();
    expect(texto).not.toMatch(/\d\.\d{1,2}(?!\d)/); // nenhum ponto decimal
  });
});

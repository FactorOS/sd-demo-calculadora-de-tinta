import { expect, test } from '@playwright/test';
import { abrir, cartaoResultado, linha, preencherParedes } from './apoio';

const CASOS = [
  { nome: 'Fosco Sempre Limpo', litros: '6,984 L', galoes: '2 galões de 3,6 L', rendimento: '10 m² por litro, por demão', custo: 'R$ 379,80', rodape: '2 galões de R$ 189,90. Sobram 0,216 L.' },
  { nome: 'Rende & Cobre Muito', litros: '5,820 L', galoes: '2 galões de 3,6 L', rendimento: '12 m² por litro, por demão', custo: 'R$ 319,80', rodape: '2 galões de R$ 159,90. Sobram 1,380 L.' },
  { nome: 'Toque Fosco Completo', litros: '7,760 L', galoes: '3 galões de 3,6 L', rendimento: '9 m² por litro, por demão', custo: 'R$ 659,70', rodape: '3 galões de R$ 219,90. Sobram 3,040 L.' },
];

for (const c of CASOS) {
  test(`CA6: ${c.nome}, área a pintar 34,92 m² e 2 demãos`, async ({ page }) => {
    // Contexto: área a pintar de 34,92 m² (14,00 × 2,70 com aberturas iniciais); 2 demãos.
    await abrir(page);
    await preencherParedes(page, '14,00', '2,70');
    await linha(page, c.nome).click();
    const r = cartaoResultado(page);
    await expect(r.getByTestId('area-pintar')).toContainText('34,92 m²');
    await expect(r.getByTestId('tinta-necessaria')).toContainText(c.litros);
    await expect(r.getByTestId('tinta-necessaria')).toContainText(c.rendimento);
    await expect(r.getByTestId('destaque-galoes')).toHaveText(c.galoes);
    await expect(r.getByTestId('linha-demaos')).toHaveText(`${c.nome} · 2 demãos`);
    await expect(r.getByTestId('custo')).toContainText(c.custo);
    await expect(r.getByTestId('rodape')).toHaveText(c.rodape);
  });
}

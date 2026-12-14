import { test, expect } from '@playwright/test';
import { abrir, campo, CAMPOS, esperarEstadoAbertura } from './apoio';

test.describe('História: informar as medidas do cômodo', () => {
  test('CA1: seis medidas de um único cômodo, com uma porta e uma janela, e valores de abertura', async ({ page }) => {
    // Contexto: a calculadora está no estado de abertura.
    await abrir(page);
    // Os seis campos, e só eles, de um único cômodo com uma porta e uma janela.
    await expect(page.locator('input')).toHaveCount(6);
    await expect(page.getByRole('group', { name: 'Paredes' })).toHaveCount(1);
    await expect(page.getByRole('group', { name: 'Porta' })).toHaveCount(1);
    await expect(page.getByRole('group', { name: 'Janela' })).toHaveCount(1);
    // Inicialmente as paredes estão vazias, a porta mede 0,80 × 2,10 m e a janela 1,20 × 1,00 m.
    await expect(campo(page, 'Comprimento total das paredes')).toHaveValue('');
    await expect(campo(page, 'Altura das paredes')).toHaveValue('');
    await expect(campo(page, 'Largura da porta')).toHaveValue('0,80');
    await expect(campo(page, 'Altura da porta')).toHaveValue('2,10');
    await expect(campo(page, 'Largura da janela')).toHaveValue('1,20');
    await expect(campo(page, 'Altura da janela')).toHaveValue('1,00');
    // Ação: a pessoa informa as seis medidas.
    const valores = ['12,50', '2,60', '0,90', '2,10', '1,50', '1,20'];
    for (let i = 0; i < CAMPOS.length; i++) {
      await campo(page, CAMPOS[i].rotulo).fill(valores[i]);
      await expect(campo(page, CAMPOS[i].rotulo)).toHaveValue(valores[i]);
    }
    await expect(page.getByTestId('resultado')).toBeVisible();
  });

  for (const c of CAMPOS) {
    test(`CA2: limites e formato do campo ${c.rotulo}`, async ({ page }) => {
      await abrir(page);
      const f = campo(page, c.rotulo);
      // Aceita 0 a 99,99, só dígitos e uma vírgula, com até duas casas.
      for (const ok of ['0', '99,99', '7,5', '12,34']) {
        await f.fill(ok);
        await expect(f).toHaveValue(ok);
      }
      // Valor maior, outros caracteres, outra vírgula ou mais casas não são aceitos (colando).
      await f.fill('12,34');
      for (const ruim of ['100', '99,991', '1a', '1,2,3', '-1', '1.5', 'abc']) {
        await f.fill(ruim);
        await expect(f).toHaveValue('12,34');
      }
      // Digitando tecla a tecla, a tecla recusada não entra.
      const casos: [string, string][] = [
        ['100', '10'],
        ['99,991', '99,99'],
        ['1a', '1'],
        ['1,2,3', '1,23'],
      ];
      for (const [digitado, fica] of casos) {
        await f.fill('');
        await f.pressSequentially(digitado);
        await expect(f).toHaveValue(fica);
      }
    });
  }

  test('CA10: Limpar volta a tela ao estado de abertura', async ({ page }) => {
    await abrir(page);
    // Contexto: a pessoa alterou as medidas, a linha e as demãos.
    await campo(page, 'Comprimento total das paredes').fill('14,00');
    await campo(page, 'Altura das paredes').fill('2,70');
    await campo(page, 'Largura da porta').fill('0,70');
    await campo(page, 'Altura da janela').fill('1,50');
    await page.getByRole('radio', { name: 'Toque Fosco Completo' }).click();
    await page.getByRole('radio', { name: '3 demãos' }).click();
    await expect(page.getByTestId('resultado')).toBeVisible();
    // Ação: a pessoa aciona Limpar.
    await page.getByRole('button', { name: 'LIMPAR' }).click();
    // Volta ao estado de abertura, sem resultado e com a orientação.
    await esperarEstadoAbertura(page);
  });
});

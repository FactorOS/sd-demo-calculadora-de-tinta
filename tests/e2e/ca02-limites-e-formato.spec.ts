import { expect, test } from '@playwright/test';
import { abrir, campo, digitar, ROTULOS } from './apoio';

for (const rotulo of ROTULOS) {
  test(`CA2: o campo "${rotulo}" aceita 0 a 99,99 m, só dígitos e uma vírgula, até duas casas`, async ({ page }) => {
    await abrir(page);
    const c = campo(page, rotulo);

    // dentro dos limites
    for (const valor of ['0', '0,00', '7,5', '99,99']) {
      await digitar(page, rotulo, valor);
      await expect(c).toHaveValue(valor);
    }
    // valor maior que 99,99: o terceiro dígito inteiro não entra
    await digitar(page, rotulo, '100');
    await expect(c).toHaveValue('10');
    // outros caracteres não entram
    await digitar(page, rotulo, '1a.-b5');
    await expect(c).toHaveValue('15');
    // outra vírgula não entra
    await digitar(page, rotulo, '1,2,3');
    await expect(c).toHaveValue('1,23');
    // mais de duas casas não entram
    await digitar(page, rotulo, '12,345');
    await expect(c).toHaveValue('12,34');
    // texto colado inválido não substitui o valor
    await c.fill('2,5');
    await c.fill('123,456');
    await expect(c).toHaveValue('2,5');
    await c.fill('abc');
    await expect(c).toHaveValue('2,5');
  });
}

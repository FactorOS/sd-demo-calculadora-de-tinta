import { expect, test } from '@playwright/test';
import { abrir, cartaoResultado, demaos, linha, preencherParedes } from './apoio';

test('CA14: a calculadora é usada sem login e nenhum dado pessoal é solicitado ou tratado', async ({ page, baseURL }) => {
  const requisicoes: { metodo: string; url: string; corpo: string | null }[] = [];
  page.on('request', (req) => requisicoes.push({ metodo: req.method(), url: req.url(), corpo: req.postData() }));

  // Ação: abre a calculadora e preenche as medidas.
  await abrir(page);
  await preencherParedes(page, '14,00', '2,70');
  await linha(page, 'Toque Fosco Completo').click();
  await demaos(page, 1).click();
  await expect(cartaoResultado(page).getByTestId('resultado')).toHaveCount(1);

  // sem login: nenhuma tela, campo ou botão de entrar
  await expect(page.getByText(/login|entrar|senha|cadastr/i)).toHaveCount(0);
  await expect(page.locator('input[type="password"], input[type="email"], input[type="tel"]')).toHaveCount(0);
  // os campos do formulário são só as seis medidas
  const nomes = await page.locator('input').evaluateAll((els) => els.map((e) => (e as HTMLInputElement).name));
  expect(nomes).toEqual(['comprimento_paredes', 'altura_paredes', 'largura_porta', 'altura_porta', 'largura_janela', 'altura_janela']);
  await expect(page.locator('form')).toHaveCount(0);
  // nenhum dado sai do navegador: só leituras GET da própria aplicação, sem corpo
  const origem = new URL(baseURL ?? 'http://127.0.0.1:5173/').origin;
  for (const r of requisicoes) {
    expect(r.metodo).toBe('GET');
    expect(r.corpo).toBeNull();
    expect(new URL(r.url).origin).toBe(origem);
    expect(r.url).not.toContain('14,00');
    expect(r.url).not.toContain('14%2C00');
  }
});

import { describe, expect, it } from 'vitest';
import { calcular, MENSAGEM_ABERTURAS_EXCEDEM, MENSAGEM_PAREDES_AUSENTES, type EntradaCalculo, type Resultado } from '../../src/domain/calculo';
import { estadoInicial } from '../../src/domain/estado';
import { formatarArea, formatarLitros, formatarLitrosNumero, formatarReais } from '../../src/domain/formato';

function entrada(parcial: Partial<EntradaCalculo> = {}): EntradaCalculo {
  return { ...estadoInicial(), comprimento_paredes: '14,00', altura_paredes: '2,70', ...parcial };
}

function resultado(parcial: Partial<EntradaCalculo> = {}): Resultado {
  const c = calcular(entrada(parcial));
  if (c.tipo !== 'resultado') throw new Error(`esperado resultado, veio ${c.tipo}`);
  return c.resultado;
}

describe('RN10: área das paredes = comprimento × altura', () => {
  it('14,00 × 2,70 = 37,80 m²', () => {
    expect(formatarArea(resultado().area_paredes_dmm2)).toBe('37,80 m²');
  });
});

describe('RN11: porta e janela = área da porta + área da janela', () => {
  it('0,80 × 2,10 + 1,20 × 1,00 = 2,88 m²', () => {
    expect(formatarArea(resultado().area_aberturas_dmm2)).toBe('2,88 m²');
  });
});

describe('RN12: área a pintar = paredes − porta e janela (CA4)', () => {
  it('37,80 − 2,88 = 34,92 m²', () => {
    expect(formatarArea(resultado().area_pintar_dmm2)).toBe('34,92 m²');
  });
});

describe('RN3 e decisão D1: abertura zerada ou vazia tem área zero (CA5)', () => {
  it('porta com largura 0: só a janela é descontada', () => {
    const r = resultado({ largura_porta: '0' });
    expect(r.area_porta_dmm2).toBe(0);
    expect(formatarArea(r.area_aberturas_dmm2)).toBe('1,20 m²');
    expect(formatarArea(r.area_pintar_dmm2)).toBe('36,60 m²');
  });
  it('janela com altura 0,00: só a porta é descontada', () => {
    const r = resultado({ altura_janela: '0,00' });
    expect(r.area_janela_dmm2).toBe(0);
    expect(formatarArea(r.area_aberturas_dmm2)).toBe('1,68 m²');
    expect(formatarArea(r.area_pintar_dmm2)).toBe('36,12 m²');
  });
  it('abertura com medida vazia vale zero, sem aviso', () => {
    const r = resultado({ altura_porta: '' });
    expect(r.area_porta_dmm2).toBe(0);
    expect(formatarArea(r.area_aberturas_dmm2)).toBe('1,20 m²');
  });
});

describe('RN13: litros = área × demãos ÷ rendimento, 3 casas', () => {
  it('34,92 × 2 ÷ 10 = 6,984 L', () => {
    const r = resultado();
    expect(formatarLitros(r.litros_num, r.litros_den)).toBe('6,984 L');
  });
  it('Toque Fosco Completo e 3 demãos: 34,92 × 3 ÷ 9 = 11,640 L', () => {
    const r = resultado({ linha_nome: 'Toque Fosco Completo', demaos: 3 });
    expect(formatarLitros(r.litros_num, r.litros_den)).toBe('11,640 L');
  });
});

describe('RN14: galões = litros ÷ 3,6 arredondado para cima', () => {
  it('6,984 L exigem 2 galões', () => {
    expect(resultado().galoes).toBe(2);
  });
  it('exatamente 3,6 L dá 1 galão (não arredonda além)', () => {
    // 6,00 × 3,00 = 18 m², sem aberturas, 2 demãos ÷ 10 = 3,6 L
    const r = resultado({ comprimento_paredes: '6,00', altura_paredes: '3,00', largura_porta: '0', largura_janela: '0' });
    expect(formatarLitros(r.litros_num, r.litros_den)).toBe('3,600 L');
    expect(r.galoes).toBe(1);
  });
  it('um pouco acima de 3,6 L dá 2 galões', () => {
    const r = resultado({ comprimento_paredes: '6,01', altura_paredes: '3,00', largura_porta: '0', largura_janela: '0' });
    expect(r.galoes).toBe(2);
  });
});

describe('RN15: custo = galões × preço do galão', () => {
  it('2 × R$ 189,90 = R$ 379,80', () => {
    expect(formatarReais(resultado().custo_centavos)).toBe('R$ 379,80');
  });
});

describe('RN16: sobra = galões × 3,6 − litros', () => {
  it('2 × 3,6 − 6,984 = 0,216 L', () => {
    const r = resultado();
    expect(formatarLitrosNumero(r.sobra_num, r.litros_den)).toBe('0,216');
  });
});

describe('CA6: cada linha do catálogo', () => {
  const casos = [
    { linha: 'Rende & Cobre Muito', litros: '5,820 L', galoes: 2, custo: 'R$ 319,80', sobra: '1,380' },
    { linha: 'Fosco Sempre Limpo', litros: '6,984 L', galoes: 2, custo: 'R$ 379,80', sobra: '0,216' },
    { linha: 'Toque Fosco Completo', litros: '7,760 L', galoes: 3, custo: 'R$ 659,70', sobra: '3,040' },
  ] as const;
  for (const c of casos) {
    it(`${c.linha}, 2 demãos, 34,92 m²`, () => {
      const r = resultado({ linha_nome: c.linha });
      expect(formatarLitros(r.litros_num, r.litros_den)).toBe(c.litros);
      expect(r.galoes).toBe(c.galoes);
      expect(formatarReais(r.custo_centavos)).toBe(c.custo);
      expect(formatarLitrosNumero(r.sobra_num, r.litros_den)).toBe(c.sobra);
    });
  }
});

describe('RN17: paredes vazias ou zero não dão resultado (CA8)', () => {
  const casos: [string, Partial<EntradaCalculo>][] = [
    ['abertura', { comprimento_paredes: '', altura_paredes: '' }],
    ['comprimento vazio', { comprimento_paredes: '' }],
    ['altura vazia', { altura_paredes: '' }],
    ['comprimento 0', { comprimento_paredes: '0' }],
    ['altura 0,00', { altura_paredes: '0,00' }],
  ];
  for (const [nome, parcial] of casos) {
    it(nome, () => {
      expect(calcular(entrada(parcial))).toEqual({ tipo: 'paredes_ausentes', mensagem: MENSAGEM_PAREDES_AUSENTES });
    });
  }
  it('mensagem literal', () => {
    expect(MENSAGEM_PAREDES_AUSENTES).toBe('Informe o comprimento total e a altura das paredes para ver o resultado.');
  });
});

describe('RN18: aberturas com área igual ou maior que as paredes (CA9)', () => {
  it('paredes 1,00 × 1,00 com aberturas iniciais', () => {
    expect(calcular(entrada({ comprimento_paredes: '1,00', altura_paredes: '1,00' }))).toEqual({
      tipo: 'aberturas_excedem',
      mensagem: MENSAGEM_ABERTURAS_EXCEDEM,
    });
  });
  it('igual: paredes 2,88 × 1,00 com aberturas de 2,88 m²', () => {
    expect(calcular(entrada({ comprimento_paredes: '2,88', altura_paredes: '1,00' })).tipo).toBe('aberturas_excedem');
  });
  it('um pouco maior que as aberturas já dá resultado', () => {
    expect(calcular(entrada({ comprimento_paredes: '2,89', altura_paredes: '1,00' })).tipo).toBe('resultado');
  });
  it('RN17 vem antes: paredes ausentes não mostram a mensagem de aberturas', () => {
    expect(calcular(entrada({ comprimento_paredes: '0' })).tipo).toBe('paredes_ausentes');
  });
  it('mensagem literal', () => {
    expect(MENSAGEM_ABERTURAS_EXCEDEM).toBe('A porta e a janela somam mais que as paredes. Revise as medidas.');
  });
});

describe('Limites extremos sem erro técnico (QLD-5)', () => {
  it('todas as medidas 99,99 dão aberturas que excedem; paredes 99,99 e aberturas zero dão resultado finito', () => {
    const tudo = '99,99';
    expect(
      calcular(entrada({ comprimento_paredes: tudo, altura_paredes: tudo, largura_porta: tudo, altura_porta: tudo, largura_janela: tudo, altura_janela: tudo })).tipo,
    ).toBe('aberturas_excedem');
    const r = resultado({ comprimento_paredes: tudo, altura_paredes: tudo, largura_porta: '0', largura_janela: '0', linha_nome: 'Toque Fosco Completo', demaos: 3 });
    expect(formatarArea(r.area_pintar_dmm2)).toBe('9.998,00 m²');
    expect(Number.isFinite(r.custo_centavos)).toBe(true);
    expect(r.galoes).toBe(926);
  });
});

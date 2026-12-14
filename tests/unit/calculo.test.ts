import { describe, expect, it } from 'vitest';
import { calcular, MENSAGEM_ABERTURAS_EXCEDEM, MENSAGEM_PAREDES_AUSENTES, type ResultadoCalculado } from '../../src/domain/calculo';
import { formatarArea, formatarLitros, formatarReais } from '../../src/domain/formato';
import { CASO_REFERENCIA, estadoCom } from './helpers';

function ok(parcial: Parameters<typeof estadoCom>[0]): ResultadoCalculado {
  const r = calcular(estadoCom(parcial));
  if (r.tipo !== 'resultado') throw new Error(`esperava resultado, veio ${r.tipo}`);
  return r;
}

describe('RN10 — área das paredes = comprimento × altura', () => {
  it('14,00 × 2,70 = 37,80 m²', () => {
    expect(formatarArea(ok(CASO_REFERENCIA).area_paredes_m2_centesimos)).toBe('37,80 m²');
  });
});

describe('RN11 — porta e janela = área da porta + área da janela', () => {
  it('0,80 × 2,10 + 1,20 × 1,00 = 2,88 m²', () => {
    expect(formatarArea(ok(CASO_REFERENCIA).area_aberturas_m2_centesimos)).toBe('2,88 m²');
  });
});

describe('RN12 — área a pintar = paredes − porta e janela', () => {
  it('37,80 − 2,88 = 34,92 m²', () => {
    expect(formatarArea(ok(CASO_REFERENCIA).area_pintar_m2_centesimos)).toBe('34,92 m²');
  });
});

describe('RN3 — zerar a medida para não descontar a abertura (e decisão D1: vazio vale zero)', () => {
  it('porta zerada não é descontada; a janela continua', () => {
    const r = ok({ ...CASO_REFERENCIA, largura_porta: '0' });
    expect(formatarArea(r.area_aberturas_m2_centesimos)).toBe('1,20 m²');
    expect(formatarArea(r.area_pintar_m2_centesimos)).toBe('36,60 m²');
  });
  it('janela zerada não é descontada; a porta continua', () => {
    const r = ok({ ...CASO_REFERENCIA, altura_janela: '0,00' });
    expect(formatarArea(r.area_aberturas_m2_centesimos)).toBe('1,68 m²');
    expect(formatarArea(r.area_pintar_m2_centesimos)).toBe('36,12 m²');
  });
  it('dimensão de abertura vazia dá área zero, sem aviso', () => {
    const r = ok({ ...CASO_REFERENCIA, altura_porta: '' });
    expect(formatarArea(r.area_aberturas_m2_centesimos)).toBe('1,20 m²');
  });
});

describe('RN13 — litros = área × demãos ÷ rendimento, três casas', () => {
  it('34,92 × 2 ÷ 10 = 6,984 L', () => {
    expect(formatarLitros(ok(CASO_REFERENCIA).litros_milesimos)).toBe('6,984 L');
  });
  it('as outras linhas usam o próprio rendimento', () => {
    expect(formatarLitros(ok({ ...CASO_REFERENCIA, linha_nome: 'Rende & Cobre Muito' }).litros_milesimos)).toBe('5,820 L');
    expect(formatarLitros(ok({ ...CASO_REFERENCIA, linha_nome: 'Toque Fosco Completo', demaos: 3 }).litros_milesimos)).toBe('11,640 L');
  });
});

describe('RN14 — galões = litros ÷ 3,6 arredondado para cima', () => {
  it('6,984 L exigem 2 galões', () => {
    expect(ok(CASO_REFERENCIA).galoes).toBe(2);
  });
  it('litros exatamente 3,6 dão 1 galão; um pouco mais dá 2', () => {
    // 3,60 × 10,00 = 36 m² × 1 demão ÷ 10 = 3,6 L; aberturas zeradas
    const base = { comprimento_paredes: '3,60', altura_paredes: '10,00', largura_porta: '0', largura_janela: '0', demaos: 1 };
    expect(ok(base).galoes).toBe(1);
    expect(ok({ ...base, comprimento_paredes: '3,61' }).galoes).toBe(2);
  });
  it('11,640 L exigem 4 galões (Toque Fosco Completo, 3 demãos)', () => {
    expect(ok({ ...CASO_REFERENCIA, linha_nome: 'Toque Fosco Completo', demaos: 3 }).galoes).toBe(4);
  });
});

describe('RN15 — custo = galões × preço', () => {
  it('2 × R$ 189,90 = R$ 379,80', () => {
    expect(formatarReais(ok(CASO_REFERENCIA).custo_centavos)).toBe('R$ 379,80');
  });
  it('4 × R$ 219,90 = R$ 879,60', () => {
    expect(formatarReais(ok({ ...CASO_REFERENCIA, linha_nome: 'Toque Fosco Completo', demaos: 3 }).custo_centavos)).toBe('R$ 879,60');
  });
});

describe('RN16 — sobra = galões × 3,6 − litros', () => {
  it('2 × 3,6 − 6,984 = 0,216 L', () => {
    expect(formatarLitros(ok(CASO_REFERENCIA).sobra_milesimos)).toBe('0,216 L');
  });
  it('4 × 3,6 − 11,640 = 2,760 L', () => {
    expect(formatarLitros(ok({ ...CASO_REFERENCIA, linha_nome: 'Toque Fosco Completo', demaos: 3 }).sobra_milesimos)).toBe('2,760 L');
  });
});

describe('RN17 — sem comprimento ou altura das paredes não há resultado', () => {
  it.each([
    ['ao abrir', {}],
    ['comprimento vazio', { altura_paredes: '2,70' }],
    ['altura vazia', { comprimento_paredes: '14,00' }],
    ['comprimento 0', { comprimento_paredes: '0', altura_paredes: '2,70' }],
    ['altura 0,00', { comprimento_paredes: '14,00', altura_paredes: '0,00' }],
  ])('%s', (_nome, parcial) => {
    expect(calcular(estadoCom(parcial))).toEqual({ tipo: 'paredes_ausentes', mensagem: MENSAGEM_PAREDES_AUSENTES });
  });
  it('mensagem literal', () => {
    expect(MENSAGEM_PAREDES_AUSENTES).toBe('Informe o comprimento total e a altura das paredes para ver o resultado.');
  });
});

describe('RN18 — porta e janela iguais ou maiores que as paredes', () => {
  it('paredes 1,00 × 1,00 com aberturas iniciais', () => {
    expect(calcular(estadoCom({ comprimento_paredes: '1,00', altura_paredes: '1,00' }))).toEqual({
      tipo: 'aberturas_excedem',
      mensagem: MENSAGEM_ABERTURAS_EXCEDEM,
    });
  });
  it('área igual também bloqueia', () => {
    // paredes 2,88 × 1,00 = 2,88 m² = aberturas
    expect(calcular(estadoCom({ comprimento_paredes: '2,88', altura_paredes: '1,00' })).tipo).toBe('aberturas_excedem');
    expect(calcular(estadoCom({ comprimento_paredes: '2,89', altura_paredes: '1,00' })).tipo).toBe('resultado');
  });
  it('mensagem literal', () => {
    expect(MENSAGEM_ABERTURAS_EXCEDEM).toBe('A porta e a janela somam mais que as paredes. Revise as medidas.');
  });
});

describe('Extremos sem erro técnico (QLD-5)', () => {
  it('99,99 em tudo e 3 demãos dá números finitos', () => {
    const r = calcular(
      estadoCom({
        comprimento_paredes: '99,99',
        altura_paredes: '99,99',
        largura_porta: '0',
        demaos: 3,
        linha_nome: 'Toque Fosco Completo',
      }),
    );
    expect(r.tipo).toBe('resultado');
    if (r.tipo === 'resultado') {
      for (const v of [r.litros_milesimos, r.galoes, r.custo_centavos, r.sobra_milesimos]) expect(Number.isFinite(v)).toBe(true);
    }
  });
});

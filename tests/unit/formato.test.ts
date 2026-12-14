import { describe, expect, it } from 'vitest';
import { formatarArea, formatarLitros, formatarMedida, formatarReais, palavraDemaos, palavraGaloes } from '../../src/domain/formato';

describe('CA11 / R9: formato brasileiro dos números', () => {
  it('áreas com duas casas, vírgula e m²', () => {
    expect(formatarArea(349200)).toBe('34,92 m²');
    expect(formatarArea(378000)).toBe('37,80 m²');
    expect(formatarArea(0)).toBe('0,00 m²');
    // arredonda meio para cima na 2ª casa
    expect(formatarArea(383565)).toBe('38,36 m²');
    expect(formatarArea(99980001)).toBe('9.998,00 m²');
  });
  it('litros com três casas, vírgula e L', () => {
    expect(formatarLitros(698400, 10)).toBe('6,984 L');
    expect(formatarLitros(698400, 12)).toBe('5,820 L');
    expect(formatarLitros(1, 9)).toBe('0,000 L');
  });
  it('custo em R$ com duas casas e vírgula', () => {
    expect(formatarReais(37980)).toBe('R$ 379,80');
    expect(formatarReais(15990)).toBe('R$ 159,90');
    expect(formatarReais(203627)).toBe('R$ 2.036,27');
  });
  it('medidas das paredes com duas casas e m', () => {
    expect(formatarMedida(1400)).toBe('14,00 m');
    expect(formatarMedida(270)).toBe('2,70 m');
  });
  it('singular e plural', () => {
    expect(palavraGaloes(1)).toBe('galão');
    expect(palavraGaloes(2)).toBe('galões');
    expect(palavraDemaos(1)).toBe('demão');
    expect(palavraDemaos(3)).toBe('demãos');
  });
});

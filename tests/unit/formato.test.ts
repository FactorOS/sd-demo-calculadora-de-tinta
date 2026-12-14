import { describe, expect, it } from 'vitest';
import { formatarArea, formatarLitros, formatarMetros, formatarReais } from '../../src/domain/formato';

describe('CA11 — formato dos números (unidade da formatação)', () => {
  it('áreas com duas casas, vírgula e m²', () => {
    expect(formatarArea(3492)).toBe('34,92 m²');
    expect(formatarArea(0)).toBe('0,00 m²');
  });
  it('litros com três casas, vírgula e L', () => {
    expect(formatarLitros(6984)).toBe('6,984 L');
    expect(formatarLitros(216)).toBe('0,216 L');
  });
  it('custo em R$ com duas casas e vírgula', () => {
    expect(formatarReais(37980)).toBe('R$ 379,80');
    expect(formatarReais(151920)).toBe('R$ 1.519,20');
  });
  it('medidas em metros com duas casas', () => {
    expect(formatarMetros(1400)).toBe('14,00 m');
    expect(formatarMetros(270)).toBe('2,70 m');
  });
});

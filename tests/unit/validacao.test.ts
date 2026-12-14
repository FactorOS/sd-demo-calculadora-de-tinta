import { describe, expect, it } from 'vitest';
import { aceitaMedida, medidaEmCentesimos, proximoTextoMedida } from '../../src/domain/validacao';
import { reduzir, estadoInicial, type CampoMedida } from '../../src/domain/estado';
import { calcular } from '../../src/domain/calculo';

const CAMPOS: CampoMedida[] = [
  'comprimento_paredes',
  'altura_paredes',
  'largura_porta',
  'altura_porta',
  'largura_janela',
  'altura_janela',
];

describe('RN4 — cada medida vai de 0 a 99,99 m', () => {
  it('aceita 0, 0,00, 1, 99,99', () => {
    for (const t of ['0', '0,00', '1', '99,99', '14,00', '2,7']) expect(aceitaMedida(t)).toBe(true);
  });
  it('não aceita valor maior que 99,99 (100, 999, 100,00)', () => {
    for (const t of ['100', '999', '100,00', '123,4']) expect(aceitaMedida(t)).toBe(false);
  });
  it('converte para centésimos dentro da faixa', () => {
    expect(medidaEmCentesimos('99,99')).toBe(9999);
    expect(medidaEmCentesimos('0')).toBe(0);
    expect(medidaEmCentesimos('2,7')).toBe(270);
    expect(medidaEmCentesimos('14,00')).toBe(1400);
  });
});

describe('RN5 — só dígitos e uma vírgula, até duas casas', () => {
  it('recusa outros caracteres', () => {
    for (const t of ['1a', 'a', '1.5', '-1', '+1', ' 1', '1 ', '1e2', '<img src=x onerror=alert(1)>', '١']) {
      expect(aceitaMedida(t)).toBe(false);
    }
  });
  it('recusa segunda vírgula e mais de duas casas', () => {
    expect(aceitaMedida('1,2,3')).toBe(false);
    expect(aceitaMedida('99,991')).toBe(false);
    expect(aceitaMedida('1,234')).toBe(false);
  });
  it('campo mantém o texto anterior quando a nova tecla é recusada', () => {
    expect(proximoTextoMedida('99,99', '99,991')).toBe('99,99');
    expect(proximoTextoMedida('1', '1a')).toBe('1');
    expect(proximoTextoMedida('1,2', '1,2,')).toBe('1,2');
    expect(proximoTextoMedida('1,2', '1,23')).toBe('1,23');
  });
});

describe('QLD-3 — toda entrada validada antes do cálculo', () => {
  it('vazio é aceito e vale "sem medida" (RN6/RN17)', () => {
    expect(aceitaMedida('')).toBe(true);
    expect(medidaEmCentesimos('')).toBeNull();
  });
  it('colagem de texto longo (mais de 10.000 caracteres) é recusada sem erro', () => {
    const longo = '1'.repeat(10_001);
    expect(() => aceitaMedida(longo)).not.toThrow();
    expect(aceitaMedida(longo)).toBe(false);
    expect(aceitaMedida('12,34' + 'x'.repeat(10_000))).toBe(false);
    expect(medidaEmCentesimos(longo)).toBeNull();
  });
  it('tipo diferente de texto é recusado', () => {
    for (const v of [null, undefined, 12, {}, []]) {
      expect(aceitaMedida(v)).toBe(false);
      expect(medidaEmCentesimos(v)).toBeNull();
    }
  });
  it.each(CAMPOS)('o campo %s só muda com texto aceito e o cálculo nunca recebe texto inválido', (campo) => {
    let e = reduzir(estadoInicial(), { tipo: 'medida', campo, texto: '12,34' });
    expect(e[campo]).toBe('12,34');
    for (const ruim of ['100', '99,991', '1a', '1,2,3', '<b>x</b>', 'x'.repeat(10_001)]) {
      e = reduzir(e, { tipo: 'medida', campo, texto: ruim });
      expect(e[campo]).toBe('12,34');
    }
    expect(() => calcular(e)).not.toThrow();
  });
});

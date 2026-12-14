import { describe, expect, it } from 'vitest';
import { aplicarEdicao, lerCentesimos, medidaAceita } from '../../src/domain/medidas';
import { estadoInicial, reduzir, type CampoMedida } from '../../src/domain/estado';

const CAMPOS: CampoMedida[] = [
  'comprimento_paredes',
  'altura_paredes',
  'largura_porta',
  'altura_porta',
  'largura_janela',
  'altura_janela',
];

describe('RN4: cada medida vai de 0 a 99,99 m; não aceita valor maior', () => {
  it('aceita 0, 0,00, 1, 14,00 e o limite 99,99', () => {
    for (const v of ['0', '0,00', '1', '14,00', '2,7', '99,9', '99,99']) expect(medidaAceita(v)).toBe(true);
  });
  it('recusa valores maiores que 99,99 (três dígitos inteiros)', () => {
    for (const v of ['100', '100,00', '999', '123,4']) expect(medidaAceita(v)).toBe(false);
  });
  it('vazio é aceito (campo obrigatório existe, mas pode ficar vazio)', () => {
    expect(medidaAceita('')).toBe(true);
    expect(lerCentesimos('')).toBeNull();
  });
});

describe('RN5: só dígitos e uma vírgula, até 2 casas decimais', () => {
  it('recusa outros caracteres (tipo)', () => {
    for (const v of ['a', '1a', '1.5', '-1', '+1', ' 1', '1 ', '1e2', '<img src=x onerror=alert(1)>', 'javascript:alert(1)'])
      expect(medidaAceita(v)).toBe(false);
  });
  it('recusa segunda vírgula (formato)', () => {
    for (const v of ['1,2,3', ',,', '1,,2']) expect(medidaAceita(v)).toBe(false);
  });
  it('recusa mais de duas casas decimais (tamanho)', () => {
    for (const v of ['1,234', '12,345', '0,001']) expect(medidaAceita(v)).toBe(false);
  });
  it('lê a medida em centésimos de metro com vírgula decimal', () => {
    expect(lerCentesimos('14,00')).toBe(1400);
    expect(lerCentesimos('2,7')).toBe(270);
    expect(lerCentesimos(',5')).toBe(50);
    expect(lerCentesimos('99,99')).toBe(9999);
    expect(lerCentesimos(',')).toBeNull();
  });
  it('edição recusada deixa o campo como estava', () => {
    expect(aplicarEdicao('12', '123')).toBe('12');
    expect(aplicarEdicao('1,2', '1,2,')).toBe('1,2');
    expect(aplicarEdicao('1,23', '1,234')).toBe('1,23');
    expect(aplicarEdicao('', 'x')).toBe('');
    expect(aplicarEdicao('1', '12')).toBe('12');
  });
});

describe('QLD-3 / CA2: a validação vale para os seis campos, antes do cálculo', () => {
  for (const campo of CAMPOS) {
    it(`campo ${campo}: aceita 0 a 99,99 e recusa tipo, formato, tamanho e limite`, () => {
      let estado = reduzir(estadoInicial(), { tipo: 'editar_medida', campo, texto: '' });
      expect(estado[campo]).toBe('');
      estado = reduzir(estado, { tipo: 'editar_medida', campo, texto: '99,99' });
      expect(estado[campo]).toBe('99,99');
      for (const recusado of ['100', '9a', '9,9,9', '9,999', '-1', '1.5']) {
        expect(reduzir(estado, { tipo: 'editar_medida', campo, texto: recusado })[campo]).toBe('99,99');
      }
      estado = reduzir(estado, { tipo: 'editar_medida', campo, texto: '0' });
      expect(estado[campo]).toBe('0');
    });
  }
});

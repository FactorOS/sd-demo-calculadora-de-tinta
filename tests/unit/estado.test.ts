import { describe, expect, it } from 'vitest';
import { estadoInicial, reduzir } from '../../src/domain/estado';

describe('RN6: valores de abertura', () => {
  it('paredes vazias; porta 0,80 × 2,10; janela 1,20 × 1,00', () => {
    const e = estadoInicial();
    expect([e.comprimento_paredes, e.altura_paredes]).toEqual(['', '']);
    expect([e.largura_porta, e.altura_porta]).toEqual(['0,80', '2,10']);
    expect([e.largura_janela, e.altura_janela]).toEqual(['1,20', '1,00']);
    expect(e.linha_nome).toBe('Fosco Sempre Limpo');
    expect(e.demaos).toBe(2);
  });
});

describe('RN1 e RN2: um cômodo, uma porta e uma janela', () => {
  it('o estado tem exatamente as seis medidas de um cômodo, uma linha e as demãos', () => {
    expect(Object.keys(estadoInicial()).sort()).toEqual(
      [
        'altura_janela',
        'altura_paredes',
        'altura_porta',
        'comprimento_paredes',
        'demaos',
        'largura_janela',
        'largura_porta',
        'linha_nome',
      ].sort(),
    );
  });
});

describe('RN7 e RN8: escolha única de linha e de demãos', () => {
  it('escolher outra linha substitui a anterior; demãos idem', () => {
    let e = reduzir(estadoInicial(), { tipo: 'escolher_linha', linha: 'Toque Fosco Completo' });
    expect(e.linha_nome).toBe('Toque Fosco Completo');
    e = reduzir(e, { tipo: 'escolher_linha', linha: 'Rende & Cobre Muito' });
    expect(e.linha_nome).toBe('Rende & Cobre Muito');
    e = reduzir(e, { tipo: 'escolher_demaos', demaos: 3 });
    expect(e.demaos).toBe(3);
  });
});

describe('R8 / RN6–RN8: Limpar restaura o estado de abertura', () => {
  it('volta a paredes vazias, aberturas iniciais, Fosco Sempre Limpo e 2 demãos', () => {
    let e = estadoInicial();
    e = reduzir(e, { tipo: 'editar_medida', campo: 'comprimento_paredes', texto: '14,00' });
    e = reduzir(e, { tipo: 'editar_medida', campo: 'largura_porta', texto: '0' });
    e = reduzir(e, { tipo: 'escolher_linha', linha: 'Rende & Cobre Muito' });
    e = reduzir(e, { tipo: 'escolher_demaos', demaos: 1 });
    expect(reduzir(e, { tipo: 'limpar' })).toEqual(estadoInicial());
  });
});

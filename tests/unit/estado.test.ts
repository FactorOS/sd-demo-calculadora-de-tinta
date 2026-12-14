import { describe, expect, it } from 'vitest';
import { estadoInicial, reduzir, type EstadoCalculadora } from '../../src/domain/estado';

const ABERTURA: EstadoCalculadora = {
  comprimento_paredes: '',
  altura_paredes: '',
  largura_porta: '0,80',
  altura_porta: '2,10',
  largura_janela: '1,20',
  altura_janela: '1,00',
  linha_nome: 'Fosco Sempre Limpo',
  demaos: 2,
};

describe('RN1 e RN2 — um cômodo, uma porta e uma janela', () => {
  it('o estado tem exatamente as seis medidas de um cômodo, uma porta e uma janela', () => {
    const chaves = Object.keys(estadoInicial()).filter((k) => k !== 'linha_nome' && k !== 'demaos');
    expect(chaves.sort()).toEqual(
      ['altura_janela', 'altura_paredes', 'altura_porta', 'comprimento_paredes', 'largura_janela', 'largura_porta'].sort(),
    );
  });
});

describe('RN6 — valores de abertura', () => {
  it('paredes vazias; porta 0,80 × 2,10; janela 1,20 × 1,00', () => {
    expect(estadoInicial()).toEqual(ABERTURA);
  });
  it('Limpar restaura RN6, RN7 e RN8', () => {
    let e = estadoInicial();
    e = reduzir(e, { tipo: 'medida', campo: 'comprimento_paredes', texto: '14,00' });
    e = reduzir(e, { tipo: 'medida', campo: 'largura_porta', texto: '1' });
    e = reduzir(e, { tipo: 'linha', nome: 'Rende & Cobre Muito' });
    e = reduzir(e, { tipo: 'demaos', valor: 3 });
    expect(e).not.toEqual(ABERTURA);
    expect(reduzir(e, { tipo: 'limpar' })).toEqual(ABERTURA);
  });
});

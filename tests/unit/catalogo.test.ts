import { describe, expect, it } from 'vitest';
import { LINHAS, LINHA_INICIAL, DEMAOS_OPCOES, DEMAOS_INICIAL, VOLUME_GALAO_L } from '../../src/domain/catalogo';
import { estadoInicial, reduzir } from '../../src/domain/estado';

describe('RN7 — escolha única entre três linhas; inicial Fosco Sempre Limpo', () => {
  it('as três linhas, nesta ordem, e a inicial', () => {
    expect(LINHAS.map((l) => l.nome)).toEqual(['Rende & Cobre Muito', 'Fosco Sempre Limpo', 'Toque Fosco Completo']);
    expect(LINHA_INICIAL).toBe('Fosco Sempre Limpo');
    expect(estadoInicial().linha_nome).toBe('Fosco Sempre Limpo');
  });
  it('só uma linha selecionada e linha fora do catálogo é recusada', () => {
    let e = reduzir(estadoInicial(), { tipo: 'linha', nome: 'Toque Fosco Completo' });
    expect(e.linha_nome).toBe('Toque Fosco Completo');
    e = reduzir(e, { tipo: 'linha', nome: 'Outra linha' });
    expect(e.linha_nome).toBe('Toque Fosco Completo');
  });
});

describe('RN8 — demãos 1, 2 ou 3; inicial 2', () => {
  it('opções e valor inicial', () => {
    expect([...DEMAOS_OPCOES]).toEqual([1, 2, 3]);
    expect(DEMAOS_INICIAL).toBe(2);
    expect(estadoInicial().demaos).toBe(2);
  });
  it('recusa 0 e 4', () => {
    let e = reduzir(estadoInicial(), { tipo: 'demaos', valor: 3 });
    expect(e.demaos).toBe(3);
    e = reduzir(e, { tipo: 'demaos', valor: 4 });
    expect(e.demaos).toBe(3);
    e = reduzir(e, { tipo: 'demaos', valor: 0 });
    expect(e.demaos).toBe(3);
  });
});

describe('RN9 — catálogo fixo', () => {
  it('rendimento, preço e galão de 3,6 L', () => {
    expect(LINHAS.map((l) => [l.nome, l.rendimento_m2_l, l.preco_galao_centavos, l.volume_galao_l])).toEqual([
      ['Rende & Cobre Muito', 12, 15990, 3.6],
      ['Fosco Sempre Limpo', 10, 18990, 3.6],
      ['Toque Fosco Completo', 9, 21990, 3.6],
    ]);
    expect(VOLUME_GALAO_L).toBe(3.6);
  });
});

import { describe, expect, it } from 'vitest';
import { buscarLinha, CATALOGO, DEMAOS_INICIAL, DEMAOS_OPCOES, LINHA_INICIAL, VOLUME_GALAO_L } from '../../src/domain/catalogo';

describe('RN9: catálogo fixo de linhas', () => {
  it('três linhas, com rendimento (m²/L/demão) e preço do galão', () => {
    expect(CATALOGO.map((l) => [l.nome, l.rendimento_m2_l, l.preco_galao_centavos])).toEqual([
      ['Rende & Cobre Muito', 12, 15990],
      ['Fosco Sempre Limpo', 10, 18990],
      ['Toque Fosco Completo', 9, 21990],
    ]);
  });
  it('galão único de 3,6 L', () => {
    expect(VOLUME_GALAO_L).toBe(3.6);
    for (const l of CATALOGO) expect(l.volume_galao_l).toBe(3.6);
  });
  it('busca a linha pelo nome', () => {
    expect(buscarLinha('Toque Fosco Completo').rendimento_m2_l).toBe(9);
  });
});

describe('RN7: linha é escolha única entre as três; inicial Fosco Sempre Limpo', () => {
  it('linha inicial', () => {
    expect(LINHA_INICIAL).toBe('Fosco Sempre Limpo');
  });
});

describe('RN8: demãos 1, 2 ou 3; inicial 2', () => {
  it('opções e inicial', () => {
    expect([...DEMAOS_OPCOES]).toEqual([1, 2, 3]);
    expect(DEMAOS_INICIAL).toBe(2);
  });
});

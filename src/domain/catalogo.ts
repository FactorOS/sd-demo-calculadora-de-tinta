/**
 * Catálogo fixo das linhas de tinta (RN9, entidade E2 LinhaTinta).
 * Rendimento em m² por litro, por demão; preço do galão em centavos de real.
 */
export const VOLUME_GALAO_L = 3.6;
/** Volume do galão em décimos de litro (3,6 L), para cálculo inteiro exato. */
export const VOLUME_GALAO_DECILITROS = 36;

export type NomeLinha = 'Rende & Cobre Muito' | 'Fosco Sempre Limpo' | 'Toque Fosco Completo';

export interface LinhaTinta {
  nome: NomeLinha;
  /** m² por litro, por demão */
  rendimento_m2_l: number;
  /** preço do galão em centavos */
  preco_galao_centavos: number;
  volume_galao_l: number;
}

export const CATALOGO: readonly LinhaTinta[] = [
  { nome: 'Rende & Cobre Muito', rendimento_m2_l: 12, preco_galao_centavos: 15990, volume_galao_l: VOLUME_GALAO_L },
  { nome: 'Fosco Sempre Limpo', rendimento_m2_l: 10, preco_galao_centavos: 18990, volume_galao_l: VOLUME_GALAO_L },
  { nome: 'Toque Fosco Completo', rendimento_m2_l: 9, preco_galao_centavos: 21990, volume_galao_l: VOLUME_GALAO_L },
];

export const LINHA_INICIAL: NomeLinha = 'Fosco Sempre Limpo';

export function buscarLinha(nome: NomeLinha): LinhaTinta {
  const linha = CATALOGO.find((l) => l.nome === nome);
  // O tipo NomeLinha só admite os três nomes do catálogo; o retorno padrão nunca é usado.
  return linha ?? CATALOGO[1];
}

export function ehNomeLinha(valor: string): valor is NomeLinha {
  return CATALOGO.some((l) => l.nome === valor);
}

export const DEMAOS_OPCOES = [1, 2, 3] as const;
export type Demaos = (typeof DEMAOS_OPCOES)[number];
export const DEMAOS_INICIAL: Demaos = 2;

export function ehDemaos(valor: number): valor is Demaos {
  return valor === 1 || valor === 2 || valor === 3;
}

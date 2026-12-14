/**
 * Catálogo fixo das linhas de tinta (RN7, RN9; entidade LinhaTinta E2).
 * Mantido no código, sem banco nem API (ADR2).
 */
export interface LinhaTinta {
  /** Chave natural da linha. */
  nome: string;
  /** Rendimento em m² por litro, por demão. */
  rendimento_m2_l: number;
  /** Preço do galão em centavos de real (evita erro de ponto flutuante). */
  preco_galao_centavos: number;
  /** Volume do galão em litros. */
  volume_galao_l: number;
}

export const VOLUME_GALAO_L = 3.6;

export const LINHAS: readonly LinhaTinta[] = [
  { nome: 'Rende & Cobre Muito', rendimento_m2_l: 12, preco_galao_centavos: 15990, volume_galao_l: VOLUME_GALAO_L },
  { nome: 'Fosco Sempre Limpo', rendimento_m2_l: 10, preco_galao_centavos: 18990, volume_galao_l: VOLUME_GALAO_L },
  { nome: 'Toque Fosco Completo', rendimento_m2_l: 9, preco_galao_centavos: 21990, volume_galao_l: VOLUME_GALAO_L },
] as const;

export const LINHA_INICIAL = 'Fosco Sempre Limpo';

export const DEMAOS_OPCOES = [1, 2, 3] as const;
export type Demaos = (typeof DEMAOS_OPCOES)[number];
export const DEMAOS_INICIAL: Demaos = 2;

export function buscarLinha(nome: string): LinhaTinta | undefined {
  return LINHAS.find((l) => l.nome === nome);
}

export function ehDemaosValida(valor: number): valor is Demaos {
  return (DEMAOS_OPCOES as readonly number[]).includes(valor);
}

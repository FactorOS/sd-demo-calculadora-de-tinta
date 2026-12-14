/**
 * Motor local de validação e cálculo (RN3, RN9–RN18; ADR2).
 * Toda a aritmética é feita em inteiros para que os resultados sigam as
 * regras sem erro de ponto flutuante:
 *  - medidas em centésimos de metro;
 *  - áreas em décimos de milésimo de m² (cm × cm);
 *  - litros e sobra em milésimos de litro; custo em centavos.
 */
import { buscarLinha, LinhaTinta, ehDemaosValida } from './catalogo';
import { medidaEmCentesimos } from './validacao';
import type { EstadoCalculadora } from './estado';

export const MENSAGEM_PAREDES_AUSENTES =
  'Informe o comprimento total e a altura das paredes para ver o resultado.';
export const MENSAGEM_ABERTURAS_EXCEDEM =
  'A porta e a janela somam mais que as paredes. Revise as medidas.';

export interface ResultadoCalculado {
  tipo: 'resultado';
  linha: LinhaTinta;
  demaos: number;
  comprimento_centesimos: number;
  altura_centesimos: number;
  /** Áreas exatas em 10^-4 m². */
  area_paredes_10k: number;
  area_porta_10k: number;
  area_janela_10k: number;
  area_aberturas_10k: number;
  area_pintar_10k: number;
  /** Áreas para exibir, em centésimos de m² (duas casas). */
  area_paredes_m2_centesimos: number;
  area_aberturas_m2_centesimos: number;
  area_pintar_m2_centesimos: number;
  /** Litros e sobra para exibir, em milésimos de litro (três casas). */
  litros_milesimos: number;
  galoes: number;
  custo_centavos: number;
  sobra_milesimos: number;
}

export type Resultado =
  | { tipo: 'paredes_ausentes'; mensagem: string }
  | { tipo: 'aberturas_excedem'; mensagem: string }
  | { tipo: 'invalido'; mensagem: string }
  | ResultadoCalculado;

/** Divisão inteira com arredondamento meio para cima (a, b ≥ 0, b > 0). */
function dividirArredondando(a: number, b: number): number {
  return Math.floor((2 * a + b) / (2 * b));
}

/** Divisão inteira arredondada para cima (a ≥ 0, b > 0). */
function dividirParaCima(a: number, b: number): number {
  return Math.floor((a + b - 1) / b);
}

/**
 * Área de uma abertura (RN3, RN11; decisão D1): dimensão vazia ou zero
 * dá área zero, sem aviso.
 */
export function areaAbertura10k(largura: string, altura: string): number {
  const l = medidaEmCentesimos(largura) ?? 0;
  const a = medidaEmCentesimos(altura) ?? 0;
  return l * a;
}

export function calcular(estado: EstadoCalculadora): Resultado {
  const linha = buscarLinha(estado.linha_nome);
  if (!linha || !ehDemaosValida(estado.demaos)) {
    return { tipo: 'invalido', mensagem: MENSAGEM_PAREDES_AUSENTES };
  }

  // RN17: comprimento ou altura das paredes vazio ou zero.
  const comprimento = medidaEmCentesimos(estado.comprimento_paredes);
  const altura = medidaEmCentesimos(estado.altura_paredes);
  if (!comprimento || !altura) {
    return { tipo: 'paredes_ausentes', mensagem: MENSAGEM_PAREDES_AUSENTES };
  }

  // RN10, RN11
  const areaParedes = comprimento * altura;
  const areaPorta = areaAbertura10k(estado.largura_porta, estado.altura_porta);
  const areaJanela = areaAbertura10k(estado.largura_janela, estado.altura_janela);
  const areaAberturas = areaPorta + areaJanela;

  // RN18: aberturas iguais ou maiores que as paredes.
  if (areaAberturas >= areaParedes) {
    return { tipo: 'aberturas_excedem', mensagem: MENSAGEM_ABERTURAS_EXCEDEM };
  }

  // RN12
  const areaPintar = areaParedes - areaAberturas;

  // RN13: litros = área × demãos ÷ rendimento.
  // Em 10^-4 m² × demãos: N; litros exatos = N / (rendimento × 10 000).
  const n = areaPintar * estado.demaos;
  const litrosMilesimos = dividirArredondando(n, linha.rendimento_m2_l * 10);

  // RN14: galões = litros ÷ 3,6 arredondado para cima = N / (rendimento × 36 000).
  const galoes = dividirParaCima(n, linha.rendimento_m2_l * 36000);

  // RN15: custo = galões × preço.
  const custo = galoes * linha.preco_galao_centavos;

  // RN16: sobra = galões × 3,6 − litros (exatos).
  const sobraExata = galoes * linha.rendimento_m2_l * 36000 - n;
  const sobraMilesimos = dividirArredondando(sobraExata, linha.rendimento_m2_l * 10);

  return {
    tipo: 'resultado',
    linha,
    demaos: estado.demaos,
    comprimento_centesimos: comprimento,
    altura_centesimos: altura,
    area_paredes_10k: areaParedes,
    area_porta_10k: areaPorta,
    area_janela_10k: areaJanela,
    area_aberturas_10k: areaAberturas,
    area_pintar_10k: areaPintar,
    area_paredes_m2_centesimos: dividirArredondando(areaParedes, 100),
    area_aberturas_m2_centesimos: dividirArredondando(areaAberturas, 100),
    area_pintar_m2_centesimos: dividirArredondando(areaPintar, 100),
    litros_milesimos: litrosMilesimos,
    galoes,
    custo_centavos: custo,
    sobra_milesimos: sobraMilesimos,
  };
}

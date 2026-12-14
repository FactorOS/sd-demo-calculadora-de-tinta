import { buscarLinha, VOLUME_GALAO_DECILITROS, type Demaos, type NomeLinha } from './catalogo';
import { lerCentesimos } from './medidas';

export const MENSAGEM_PAREDES_AUSENTES =
  'Informe o comprimento total e a altura das paredes para ver o resultado.';
export const MENSAGEM_ABERTURAS_EXCEDEM =
  'A porta e a janela somam mais que as paredes. Revise as medidas.';

export interface EntradaCalculo {
  comprimento_paredes: string;
  altura_paredes: string;
  largura_porta: string;
  altura_porta: string;
  largura_janela: string;
  altura_janela: string;
  linha_nome: NomeLinha;
  demaos: Demaos;
}

/**
 * Resultado exato. Áreas em décimos de milésimo de m² (cm² ÷ 1), inteiros:
 * comprimento e altura chegam em centésimos de metro, e o produto é exato.
 * Litros como fração (numerador / denominador) em décimos de milésimo de litro.
 */
export interface Resultado {
  comprimento_centesimos: number;
  altura_centesimos: number;
  area_paredes_dmm2: number;
  area_porta_dmm2: number;
  area_janela_dmm2: number;
  area_aberturas_dmm2: number;
  area_pintar_dmm2: number;
  linha_nome: NomeLinha;
  rendimento_m2_l: number;
  demaos: Demaos;
  /** litros = litros_num / litros_den, em décimos de milésimo de litro */
  litros_num: number;
  litros_den: number;
  galoes: number;
  preco_galao_centavos: number;
  custo_centavos: number;
  /** sobra = sobra_num / litros_den, em décimos de milésimo de litro */
  sobra_num: number;
}

export type Calculo =
  | { tipo: 'paredes_ausentes'; mensagem: string }
  | { tipo: 'aberturas_excedem'; mensagem: string }
  | { tipo: 'resultado'; resultado: Resultado };

/** Área de uma abertura: dimensão vazia ou zero dá área zero, sem aviso (RN3, decisão D1). */
function areaAbertura(largura: string, altura: string): number {
  const l = lerCentesimos(largura);
  const a = lerCentesimos(altura);
  if (l === null || a === null || l === 0 || a === 0) return 0;
  return l * a;
}

export function calcular(entrada: EntradaCalculo): Calculo {
  const comprimento = lerCentesimos(entrada.comprimento_paredes);
  const altura = lerCentesimos(entrada.altura_paredes);

  // RN17: sem comprimento ou sem altura das paredes (vazio ou zero), não há resultado.
  if (comprimento === null || altura === null || comprimento === 0 || altura === 0) {
    return { tipo: 'paredes_ausentes', mensagem: MENSAGEM_PAREDES_AUSENTES };
  }

  // RN10: área das paredes = comprimento total × altura.
  const area_paredes = comprimento * altura;
  // RN11: porta e janela = área da porta + área da janela.
  const area_porta = areaAbertura(entrada.largura_porta, entrada.altura_porta);
  const area_janela = areaAbertura(entrada.largura_janela, entrada.altura_janela);
  const area_aberturas = area_porta + area_janela;

  // RN18: aberturas com área igual ou maior que a das paredes: não há resultado.
  if (area_aberturas >= area_paredes) {
    return { tipo: 'aberturas_excedem', mensagem: MENSAGEM_ABERTURAS_EXCEDEM };
  }

  // RN12: área a pintar = área das paredes − porta e janela.
  const area_pintar = area_paredes - area_aberturas;

  const linha = buscarLinha(entrada.linha_nome);
  // RN13: litros = área a pintar × demãos ÷ rendimento (exato, como fração).
  const litros_num = area_pintar * entrada.demaos;
  const litros_den = linha.rendimento_m2_l;

  // RN14: galões = litros ÷ 3,6, arredondado para cima.
  // litros (L) = litros_num / (litros_den × 10000); galões = teto(litros_num / (litros_den × 10000 × 3,6)).
  const divisor = litros_den * 1000 * VOLUME_GALAO_DECILITROS;
  const galoes = Math.floor((litros_num + divisor - 1) / divisor);

  // RN15: custo = galões × preço do galão.
  const custo_centavos = galoes * linha.preco_galao_centavos;

  // RN16: sobra = galões × 3,6 − litros (mesma unidade e denominador dos litros).
  const sobra_num = galoes * divisor - litros_num;

  return {
    tipo: 'resultado',
    resultado: {
      comprimento_centesimos: comprimento,
      altura_centesimos: altura,
      area_paredes_dmm2: area_paredes,
      area_porta_dmm2: area_porta,
      area_janela_dmm2: area_janela,
      area_aberturas_dmm2: area_aberturas,
      area_pintar_dmm2: area_pintar,
      linha_nome: linha.nome,
      rendimento_m2_l: linha.rendimento_m2_l,
      demaos: entrada.demaos,
      litros_num,
      litros_den,
      galoes,
      preco_galao_centavos: linha.preco_galao_centavos,
      custo_centavos,
      sobra_num,
    },
  };
}

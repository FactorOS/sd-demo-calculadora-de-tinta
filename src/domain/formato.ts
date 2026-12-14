/**
 * Formatação brasileira dos números exibidos (R9, CA11):
 * vírgula decimal, ponto separando milhares; áreas com 2 casas e m²,
 * litros com 3 casas e L, custo em R$ com 2 casas.
 */

/** Agrupa os milhares com ponto. */
function agruparMilhares(inteiro: number): string {
  return String(inteiro).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** Formata um inteiro em unidades de 10^-casas, já arredondado, com vírgula decimal. */
function decimal(valorEscalado: number, casas: number): string {
  const fator = 10 ** casas;
  const inteiro = Math.floor(valorEscalado / fator);
  const fracao = String(valorEscalado % fator).padStart(casas, '0');
  return `${agruparMilhares(inteiro)},${fracao}`;
}

/** Divide com arredondamento meio para cima (valores não negativos). */
function dividirArredondando(numerador: number, denominador: number): number {
  return Math.floor((2 * numerador + denominador) / (2 * denominador));
}

/** Área em décimos de milésimo de m² para "37,80 m²". */
export function formatarArea(area_dmm2: number): string {
  return `${decimal(dividirArredondando(area_dmm2, 100), 2)} m²`;
}

/** Medida em centésimos de metro para "14,00 m". */
export function formatarMedida(centesimos: number): string {
  return `${decimal(centesimos, 2)} m`;
}

/** Litros como fração (numerador / denominador, em décimos de milésimo de litro) para "6,984 L". */
export function formatarLitros(numerador: number, denominador: number): string {
  return `${decimal(dividirArredondando(numerador, denominador * 10), 3)} L`;
}

/** Litros sem a unidade (para o rodapé "Sobram 0,216 L."). */
export function formatarLitrosNumero(numerador: number, denominador: number): string {
  return decimal(dividirArredondando(numerador, denominador * 10), 3);
}

/** Centavos para "R$ 379,80". */
export function formatarReais(centavos: number): string {
  return `R$ ${decimal(centavos, 2)}`;
}

/** Galões: "galão" no singular para 1, "galões" nos demais. */
export function palavraGaloes(galoes: number): string {
  return galoes === 1 ? 'galão' : 'galões';
}

/** Demãos: "demão" no singular para 1, "demãos" nos demais. */
export function palavraDemaos(demaos: number): string {
  return demaos === 1 ? 'demão' : 'demãos';
}

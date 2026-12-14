/**
 * Formatação brasileira dos números (CA11): vírgula decimal e ponto nos
 * milhares; áreas com duas casas e m², litros com três casas e L, custo em
 * R$ com duas casas. Recebe inteiros já arredondados para não depender de
 * ponto flutuante.
 */
function agruparMilhares(inteiro: number): string {
  return String(inteiro).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** Formata um inteiro em unidades de 10^-casas com vírgula decimal. */
export function formatarDecimal(unidades: number, casas: number): string {
  const fator = 10 ** casas;
  const negativo = unidades < 0;
  const abs = Math.abs(unidades);
  const inteiro = Math.floor(abs / fator);
  const fracao = String(abs % fator).padStart(casas, '0');
  return `${negativo ? '-' : ''}${agruparMilhares(inteiro)}${casas > 0 ? ',' + fracao : ''}`;
}

/** Área em centésimos de m² → "37,80 m²". */
export function formatarArea(centesimosM2: number): string {
  return `${formatarDecimal(centesimosM2, 2)} m²`;
}

/** Litros em milésimos de litro → "6,984 L". */
export function formatarLitros(milesimosL: number): string {
  return `${formatarDecimal(milesimosL, 3)} L`;
}

/** Valor em centavos → "R$ 379,80". */
export function formatarReais(centavos: number): string {
  return `R$ ${formatarDecimal(centavos, 2)}`;
}

/** Medida em centésimos de metro → "14,00 m". */
export function formatarMetros(centesimos: number): string {
  return `${formatarDecimal(centesimos, 2)} m`;
}

/**
 * Validação e leitura das medidas (RN4, RN5).
 * Cada campo guarda texto: vazio ou de 0 a 99,99, só dígitos e uma vírgula, até 2 casas.
 */

/** Formato aceito enquanto se digita: até 2 dígitos inteiros, uma vírgula e até 2 casas. */
const FORMATO_MEDIDA = /^\d{0,2}(,\d{0,2})?$/;

/** Limite superior, em centésimos de metro (99,99 m). */
export const MEDIDA_MAXIMA_CENTESIMOS = 9999;

/** RN4 e RN5: o texto pode ser o conteúdo do campo? (vazio é aceito) */
export function medidaAceita(texto: string): boolean {
  if (typeof texto !== 'string') return false;
  if (!FORMATO_MEDIDA.test(texto)) return false;
  const centesimos = lerCentesimos(texto);
  return centesimos === null || centesimos <= MEDIDA_MAXIMA_CENTESIMOS;
}

/**
 * Lê a medida em centésimos de metro (inteiro). Vazio ou sem dígito devolve null.
 * Só aceita textos que passam no formato; os outros também devolvem null.
 */
export function lerCentesimos(texto: string): number | null {
  if (!FORMATO_MEDIDA.test(texto)) return null;
  if (!/\d/.test(texto)) return null;
  const [inteiro = '', decimal = ''] = texto.split(',');
  const parteInteira = inteiro === '' ? 0 : Number.parseInt(inteiro, 10);
  const parteDecimal = Number.parseInt((decimal + '00').slice(0, 2), 10);
  return parteInteira * 100 + parteDecimal;
}

/**
 * Decide o novo conteúdo do campo depois de uma edição: se o texto proposto
 * não é aceito, o campo fica como estava (não aceita a tecla nem o texto colado).
 */
export function aplicarEdicao(anterior: string, proposto: string): string {
  return medidaAceita(proposto) ? proposto : anterior;
}

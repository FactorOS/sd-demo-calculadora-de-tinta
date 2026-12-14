/**
 * Validação das medidas digitadas (RN4, RN5; QLD-3).
 * Cada medida é texto: vazio, ou só dígitos com no máximo uma vírgula e até
 * duas casas decimais, de 0 a 99,99 m. Duas posições inteiras no máximo
 * garantem o teto de 99,99 (100 ou mais não cabe).
 */
const FORMATO_MEDIDA = /^\d{0,2}(,\d{0,2})?$/;

/** Maior texto válido: "99,99" (5 caracteres). */
export const TAMANHO_MAXIMO_MEDIDA = 5;

/** Diz se o texto pode ficar no campo (aceito) ou deve ser recusado. */
export function aceitaMedida(texto: unknown): texto is string {
  if (typeof texto !== 'string') return false;
  if (texto.length > TAMANHO_MAXIMO_MEDIDA) return false;
  return FORMATO_MEDIDA.test(texto);
}

/**
 * Decide o novo texto do campo: se o texto proposto é aceito, fica;
 * se não, o campo continua com o texto anterior (a tecla é recusada).
 */
export function proximoTextoMedida(anterior: string, proposto: unknown): string {
  return aceitaMedida(proposto) ? proposto : anterior;
}

/**
 * Converte um texto aceito em centésimos de metro (inteiro).
 * Vazio (ou só vírgula) devolve null. Texto não aceito também devolve null:
 * nada chega ao cálculo sem passar por esta validação.
 */
export function medidaEmCentesimos(texto: unknown): number | null {
  if (!aceitaMedida(texto)) return null;
  if (texto === '' || texto === ',') return null;
  const [inteira, decimal = ''] = texto.split(',');
  const parteInteira = inteira === '' ? 0 : Number.parseInt(inteira, 10);
  const parteDecimal = Number.parseInt((decimal + '00').slice(0, 2), 10);
  const centesimos = parteInteira * 100 + parteDecimal;
  if (!Number.isInteger(centesimos) || centesimos < 0 || centesimos > 9999) return null;
  return centesimos;
}

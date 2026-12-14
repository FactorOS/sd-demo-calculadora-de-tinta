import { estadoInicial, type EstadoCalculadora } from '../../src/domain/estado';

/** Estado de abertura com as alterações pedidas. */
export function estadoCom(parcial: Partial<EstadoCalculadora>): EstadoCalculadora {
  return { ...estadoInicial(), ...parcial };
}

/** Caso de referência do PRD₀: 14,00 × 2,70, porta e janela iniciais. */
export const CASO_REFERENCIA: Partial<EstadoCalculadora> = {
  comprimento_paredes: '14,00',
  altura_paredes: '2,70',
};

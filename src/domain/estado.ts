/**
 * Estado efêmero da calculadora (entidade EstadoCalculadora E1; ADR2).
 * Fica só em memória: nada é gravado em cookie, localStorage,
 * sessionStorage ou IndexedDB (RNF3).
 */
import { DEMAOS_INICIAL, LINHA_INICIAL, buscarLinha, ehDemaosValida } from './catalogo';
import { proximoTextoMedida } from './validacao';

export type CampoMedida =
  | 'comprimento_paredes'
  | 'altura_paredes'
  | 'largura_porta'
  | 'altura_porta'
  | 'largura_janela'
  | 'altura_janela';

export interface EstadoCalculadora {
  comprimento_paredes: string;
  altura_paredes: string;
  largura_porta: string;
  altura_porta: string;
  largura_janela: string;
  altura_janela: string;
  linha_nome: string;
  demaos: number;
}

/** Estado de abertura e de Limpar (RN6, RN7, RN8). */
export function estadoInicial(): EstadoCalculadora {
  return {
    comprimento_paredes: '',
    altura_paredes: '',
    largura_porta: '0,80',
    altura_porta: '2,10',
    largura_janela: '1,20',
    altura_janela: '1,00',
    linha_nome: LINHA_INICIAL,
    demaos: DEMAOS_INICIAL,
  };
}

export type Acao =
  | { tipo: 'medida'; campo: CampoMedida; texto: string }
  | { tipo: 'linha'; nome: string }
  | { tipo: 'demaos'; valor: number }
  | { tipo: 'limpar' };

export function reduzir(estado: EstadoCalculadora, acao: Acao): EstadoCalculadora {
  switch (acao.tipo) {
    case 'medida': {
      const texto = proximoTextoMedida(estado[acao.campo], acao.texto);
      return texto === estado[acao.campo] ? estado : { ...estado, [acao.campo]: texto };
    }
    case 'linha':
      return buscarLinha(acao.nome) ? { ...estado, linha_nome: acao.nome } : estado;
    case 'demaos':
      return ehDemaosValida(acao.valor) ? { ...estado, demaos: acao.valor } : estado;
    case 'limpar':
      return estadoInicial();
    default:
      return estado;
  }
}

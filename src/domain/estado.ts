import { DEMAOS_INICIAL, LINHA_INICIAL, type Demaos, type NomeLinha } from './catalogo';
import { aplicarEdicao } from './medidas';

/** Entidade E1 EstadoCalculadora: só em memória, sem persistência (ADR2, RNF3). */
export interface EstadoCalculadora {
  comprimento_paredes: string;
  altura_paredes: string;
  largura_porta: string;
  altura_porta: string;
  largura_janela: string;
  altura_janela: string;
  linha_nome: NomeLinha;
  demaos: Demaos;
}

export type CampoMedida =
  | 'comprimento_paredes'
  | 'altura_paredes'
  | 'largura_porta'
  | 'altura_porta'
  | 'largura_janela'
  | 'altura_janela';

/** RN6, RN7, RN8: estado de abertura (e o que Limpar restaura). */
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
  | { tipo: 'editar_medida'; campo: CampoMedida; texto: string }
  | { tipo: 'escolher_linha'; linha: NomeLinha }
  | { tipo: 'escolher_demaos'; demaos: Demaos }
  | { tipo: 'limpar' };

export function reduzir(estado: EstadoCalculadora, acao: Acao): EstadoCalculadora {
  switch (acao.tipo) {
    case 'editar_medida': {
      const novo = aplicarEdicao(estado[acao.campo], acao.texto);
      if (novo === estado[acao.campo]) return estado;
      return { ...estado, [acao.campo]: novo };
    }
    case 'escolher_linha':
      return { ...estado, linha_nome: acao.linha };
    case 'escolher_demaos':
      return { ...estado, demaos: acao.demaos };
    case 'limpar':
      return estadoInicial();
  }
}

import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}
interface State {
  falhou: boolean;
}

/**
 * Tratamento de erro na raiz (QLD-5): qualquer erro técnico de renderização
 * vira uma mensagem genérica, sem pilha, nome de arquivo nem detalhe interno.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { falhou: false };

  static getDerivedStateFromError(): State {
    return { falhou: true };
  }

  componentDidCatch(_erro: Error, _info: ErrorInfo): void {
    // Sem registro externo: nada sai do navegador (RNF2, RNF3).
  }

  render() {
    if (this.state.falhou) {
      return (
        <div className="erro-geral" role="alert">
          Não foi possível mostrar a calculadora. Recarregue a página.
        </div>
      );
    }
    return this.props.children;
  }
}

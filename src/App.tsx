import { useMemo, useReducer } from 'react';
import { Cabecalho } from './components/Cabecalho';
import { Navegacao } from './components/Navegacao';
import { CartaoMedidas } from './components/CartaoMedidas';
import { CartaoResultado } from './components/CartaoResultado';
import { estadoInicial, reduzir } from './domain/estado';
import { calcular } from './domain/calculo';

export function App() {
  const [estado, despachar] = useReducer(reduzir, undefined, estadoInicial);
  // Cálculo síncrono a cada alteração, sem botão de calcular (R5, ADR2).
  const calculo = useMemo(() => calcular(estado), [estado]);

  return (
    <>
      <Cabecalho />
      <Navegacao />
      <main className="conteudo pagina">
        <p className="caminho">Início / Calculadora de tinta</p>
        <h1 className="titulo">Quanto de tinta este cômodo precisa?</h1>
        <p className="introducao">
          Informe as paredes, a porta e a janela do cômodo. A calculadora mostra a área, os litros, os galões e o
          custo.
        </p>
        <div className="colunas">
          <CartaoMedidas estado={estado} despachar={despachar} />
          <CartaoResultado calculo={calculo} />
        </div>
      </main>
    </>
  );
}

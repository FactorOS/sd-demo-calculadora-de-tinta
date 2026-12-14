import { Cabecalho } from './Cabecalho';
import { Calculadora } from './Calculadora';

export function Pagina() {
  return (
    <>
      <Cabecalho />
      <main className="principal">
        <div className="conteudo">
          <p className="caminho">Início / Calculadora de tinta</p>
          <h1 className="titulo">Quanto de tinta este cômodo precisa?</h1>
          <p className="introducao">
            Informe as paredes, a porta e a janela do cômodo. A calculadora mostra a área,
            <br />
            os litros, os galões e o custo.
          </p>
          <Calculadora />
        </div>
      </main>
    </>
  );
}

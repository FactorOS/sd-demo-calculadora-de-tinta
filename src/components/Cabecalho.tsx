const ITENS_NAVEGACAO = ['Produtos', 'Cores', 'Ideias de pintura'] as const;

export function Cabecalho() {
  return (
    <>
      <header className="cabecalho">
        <div className="conteudo cabecalho-conteudo">
          <div className="marca">
            <span className="marca-simbolo" aria-hidden="true" />
            <span className="marca-nome">Suvinil</span>
          </div>
          <span className="contato">Fale com a gente</span>
        </div>
      </header>
      <nav className="navegacao" aria-label="Navegação principal">
        <ul className="navegacao-itens">
          {ITENS_NAVEGACAO.map((item) => (
            <li key={item} className="navegacao-item">
              <span>{item}</span>
            </li>
          ))}
          <li className="navegacao-item navegacao-item-atual">
            <a href="/" aria-current="page">
              Calculadora de tinta
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}

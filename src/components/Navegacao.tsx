const ITENS = ['Produtos', 'Cores', 'Ideias de pintura', 'Calculadora de tinta'] as const;
const ATIVO = 'Calculadora de tinta';

export function Navegacao() {
  return (
    <nav className="navegacao" aria-label="Navegação principal">
      <ul className="navegacao__itens">
        {ITENS.map((item) => (
          <li
            key={item}
            className={item === ATIVO ? 'navegacao__item navegacao__item--ativo' : 'navegacao__item'}
            aria-current={item === ATIVO ? 'page' : undefined}
          >
            {item}
          </li>
        ))}
      </ul>
    </nav>
  );
}

import { useMemo, useReducer } from 'react';
import { DEMAOS_OPCOES, LINHAS } from '../domain/catalogo';
import { calcular } from '../domain/calculo';
import { estadoInicial, reduzir, type CampoMedida as Campo } from '../domain/estado';
import { CampoMedida } from './CampoMedida';
import { Resultado } from './Resultado';

interface Grupo {
  titulo: string;
  campos: { campo: Campo; rotulo: string; indicacao?: string }[];
}

const GRUPOS: Grupo[] = [
  {
    titulo: 'Paredes',
    campos: [
      { campo: 'comprimento_paredes', rotulo: 'Comprimento total das paredes', indicacao: '0,00' },
      { campo: 'altura_paredes', rotulo: 'Altura das paredes', indicacao: '0,00' },
    ],
  },
  {
    titulo: 'Porta',
    campos: [
      { campo: 'largura_porta', rotulo: 'Largura da porta' },
      { campo: 'altura_porta', rotulo: 'Altura da porta' },
    ],
  },
  {
    titulo: 'Janela',
    campos: [
      { campo: 'largura_janela', rotulo: 'Largura da janela' },
      { campo: 'altura_janela', rotulo: 'Altura da janela' },
    ],
  },
];

export function Calculadora() {
  const [estado, despachar] = useReducer(reduzir, undefined, estadoInicial);
  // Cálculo síncrono a cada alteração, sem botão nem atraso (R5, RNF1, ADR2).
  const resultado = useMemo(() => calcular(estado), [estado]);

  return (
    <div className="cartoes">
      <section className="cartao cartao-medidas" aria-labelledby="titulo-medidas">
        <h2 id="titulo-medidas" className="cartao-titulo">
          Medidas do cômodo
        </h2>

        <div className="escolha escolha-linha">
          <span id="rotulo-linha" className="escolha-rotulo">
            Linha de tinta
          </span>
          <div className="opcoes" role="radiogroup" aria-labelledby="rotulo-linha">
            {LINHAS.map((linha) => {
              const selecionada = linha.nome === estado.linha_nome;
              return (
                <button
                  key={linha.nome}
                  type="button"
                  role="radio"
                  aria-checked={selecionada}
                  className={`opcao opcao-linha${selecionada ? ' opcao-selecionada' : ''}`}
                  onClick={() => despachar({ tipo: 'linha', nome: linha.nome })}
                >
                  {linha.nome}
                </button>
              );
            })}
          </div>
        </div>

        <div className="escolha escolha-demaos">
          <span id="rotulo-demaos" className="escolha-rotulo">
            Demãos
          </span>
          <div className="opcoes" role="radiogroup" aria-labelledby="rotulo-demaos">
            {DEMAOS_OPCOES.map((n) => {
              const selecionada = n === estado.demaos;
              return (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={selecionada}
                  aria-label={`${n} ${n === 1 ? 'demão' : 'demãos'}`}
                  className={`opcao opcao-demaos${selecionada ? ' opcao-selecionada' : ''}`}
                  onClick={() => despachar({ tipo: 'demaos', valor: n })}
                >
                  {n}
                </button>
              );
            })}
          </div>
        </div>

        {GRUPOS.map((grupo) => (
          <fieldset key={grupo.titulo} className="grupo">
            <legend className="grupo-titulo">{grupo.titulo}</legend>
            <div className="grupo-campos">
              {grupo.campos.map((c) => (
                <CampoMedida
                  key={c.campo}
                  id={c.campo}
                  rotulo={c.rotulo}
                  indicacao={c.indicacao}
                  valor={estado[c.campo]}
                  aoMudar={(texto) => despachar({ tipo: 'medida', campo: c.campo, texto })}
                />
              ))}
            </div>
          </fieldset>
        ))}

        <div className="acoes">
          <button type="button" className="botao-limpar" onClick={() => despachar({ tipo: 'limpar' })}>
            LIMPAR
          </button>
        </div>
      </section>

      <Resultado resultado={resultado} />
    </div>
  );
}

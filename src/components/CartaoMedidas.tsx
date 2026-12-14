import type { Dispatch } from 'react';
import { CATALOGO, DEMAOS_OPCOES } from '../domain/catalogo';
import type { Acao, CampoMedida as NomeCampo, EstadoCalculadora } from '../domain/estado';
import { CampoMedida } from './CampoMedida';

interface Props {
  estado: EstadoCalculadora;
  despachar: Dispatch<Acao>;
}

const GRUPOS: { titulo: string; campos: [NomeCampo, string][] }[] = [
  {
    titulo: 'Paredes',
    campos: [
      ['comprimento_paredes', 'Comprimento total das paredes'],
      ['altura_paredes', 'Altura das paredes'],
    ],
  },
  {
    titulo: 'Porta',
    campos: [
      ['largura_porta', 'Largura da porta'],
      ['altura_porta', 'Altura da porta'],
    ],
  },
  {
    titulo: 'Janela',
    campos: [
      ['largura_janela', 'Largura da janela'],
      ['altura_janela', 'Altura da janela'],
    ],
  },
];

export function CartaoMedidas({ estado, despachar }: Props) {
  const aoEditar = (campo: NomeCampo, texto: string) => despachar({ tipo: 'editar_medida', campo, texto });

  return (
    <section className="cartao cartao--medidas" aria-labelledby="titulo-medidas">
      <h2 className="cartao__titulo" id="titulo-medidas">
        Medidas do cômodo
      </h2>

      <div className="escolha escolha--linha">
        <p className="escolha__rotulo" id="rotulo-linha">
          Linha de tinta
        </p>
        <div className="escolha__opcoes" role="radiogroup" aria-labelledby="rotulo-linha">
          {CATALOGO.map((linha, indice) => {
            const selecionada = estado.linha_nome === linha.nome;
            return (
              <button
                key={linha.nome}
                type="button"
                role="radio"
                aria-checked={selecionada}
                className={`opcao opcao--linha opcao--linha-${indice + 1}${selecionada ? ' opcao--selecionada' : ''}`}
                onClick={() => despachar({ tipo: 'escolher_linha', linha: linha.nome })}
              >
                {linha.nome}
              </button>
            );
          })}
        </div>
      </div>

      <div className="escolha escolha--demaos">
        <p className="escolha__rotulo" id="rotulo-demaos">
          Demãos
        </p>
        <div className="escolha__opcoes" role="radiogroup" aria-labelledby="rotulo-demaos">
          {DEMAOS_OPCOES.map((demaos) => {
            const selecionada = estado.demaos === demaos;
            return (
              <button
                key={demaos}
                type="button"
                role="radio"
                aria-checked={selecionada}
                aria-label={`${demaos} ${demaos === 1 ? 'demão' : 'demãos'}`}
                className={`opcao opcao--demaos${selecionada ? ' opcao--selecionada' : ''}`}
                onClick={() => despachar({ tipo: 'escolher_demaos', demaos })}
              >
                {demaos}
              </button>
            );
          })}
        </div>
      </div>

      {GRUPOS.map((grupo) => (
        <fieldset className="grupo" key={grupo.titulo}>
          <legend className="grupo__titulo">{grupo.titulo}</legend>
          <div className="grupo__campos">
            {grupo.campos.map(([campo, rotulo]) => (
              <CampoMedida key={campo} id={campo} rotulo={rotulo} valor={estado[campo]} aoEditar={aoEditar} />
            ))}
          </div>
        </fieldset>
      ))}

      <div className="cartao__rodape">
        <button type="button" className="botao-limpar" onClick={() => despachar({ tipo: 'limpar' })}>
          LIMPAR
        </button>
      </div>
    </section>
  );
}

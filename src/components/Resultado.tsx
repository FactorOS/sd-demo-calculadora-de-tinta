import type { Resultado as R } from '../domain/calculo';
import { formatarArea, formatarDecimal, formatarLitros, formatarMetros, formatarReais } from '../domain/formato';
import { VOLUME_GALAO_L } from '../domain/catalogo';

const VOLUME_GALAO_TEXTO = `${formatarDecimal(Math.round(VOLUME_GALAO_L * 10), 1)} L`;

export function Resultado({ resultado }: { resultado: R }) {
  if (resultado.tipo !== 'resultado') {
    return (
      <section className="cartao cartao-resultado cartao-resultado-vazio" aria-labelledby="titulo-resultado">
        <h2 id="titulo-resultado" className="cartao-titulo">
          Resultado
        </h2>
        <p className="orientacao" role="status" data-testid="orientacao">
          {resultado.mensagem}
        </p>
      </section>
    );
  }

  const r = resultado;
  return (
    <section className="cartao cartao-resultado" aria-labelledby="titulo-resultado" data-testid="resultado">
      <h2 id="titulo-resultado" className="cartao-titulo">
        Resultado
      </h2>
      <div className="resultado-cabeca">
        <p className="destaque" data-testid="destaque">
          <span className="destaque-numero">{r.galoes}</span> galões de {VOLUME_GALAO_TEXTO}
        </p>
        <p className="linha-demaos" data-testid="linha-demaos">
          {r.linha.nome} · {r.demaos} demãos
        </p>
      </div>
      <dl className="detalhes">
        <div className="detalhe" data-testid="area-paredes">
          <dt>
            <span className="detalhe-rotulo">Área das paredes</span>
            <span className="detalhe-secundario">
              {formatarMetros(r.comprimento_centesimos)} × {formatarMetros(r.altura_centesimos)}
            </span>
          </dt>
          <dd className="detalhe-valor">{formatarArea(r.area_paredes_m2_centesimos)}</dd>
        </div>
        <div className="detalhe" data-testid="area-aberturas">
          <dt>
            <span className="detalhe-rotulo">Porta e janela</span>
            <span className="detalhe-secundario">descontadas da área</span>
          </dt>
          <dd className="detalhe-valor">{formatarArea(r.area_aberturas_m2_centesimos)}</dd>
        </div>
        <div className="detalhe" data-testid="area-pintar">
          <dt>
            <span className="detalhe-rotulo">Área a pintar</span>
          </dt>
          <dd className="detalhe-valor">{formatarArea(r.area_pintar_m2_centesimos)}</dd>
        </div>
        <div className="detalhe" data-testid="litros">
          <dt>
            <span className="detalhe-rotulo">Tinta necessária</span>
            <span className="detalhe-secundario">{r.linha.rendimento_m2_l} m² por litro, por demão</span>
          </dt>
          <dd className="detalhe-valor">{formatarLitros(r.litros_milesimos)}</dd>
        </div>
      </dl>
      <div className="custo" data-testid="custo">
        <span className="custo-rotulo">Custo estimado</span>
        <span className="custo-valor">{formatarReais(r.custo_centavos)}</span>
      </div>
      <p className="rodape-resultado" data-testid="rodape">
        {r.galoes} galões de {formatarReais(r.linha.preco_galao_centavos)}. Sobram {formatarLitros(r.sobra_milesimos)}.
      </p>
    </section>
  );
}

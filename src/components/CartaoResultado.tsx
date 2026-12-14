import type { Calculo } from '../domain/calculo';
import {
  formatarArea,
  formatarLitros,
  formatarLitrosNumero,
  formatarMedida,
  formatarReais,
  palavraDemaos,
  palavraGaloes,
} from '../domain/formato';

interface Props {
  calculo: Calculo;
}

export function CartaoResultado({ calculo }: Props) {
  return (
    <section className="cartao cartao--resultado" aria-labelledby="titulo-resultado" aria-live="polite">
      <h2 className="cartao__titulo" id="titulo-resultado">
        Resultado
      </h2>
      {calculo.tipo === 'resultado' ? (
        <Detalhe calculo={calculo} />
      ) : (
        <p className="resultado__orientacao" data-testid="orientacao">
          {calculo.mensagem}
        </p>
      )}
    </section>
  );
}

function Detalhe({ calculo }: { calculo: Extract<Calculo, { tipo: 'resultado' }> }) {
  const r = calculo.resultado;
  const galoes = palavraGaloes(r.galoes);
  return (
    <div className="resultado" data-testid="resultado">
      <div className="resultado__cabeca">
        <p className="resultado__galoes" data-testid="destaque-galoes">
          <span className="resultado__galoes-numero">{r.galoes}</span> {galoes} de 3,6 L
        </p>
        <p className="resultado__linha" data-testid="linha-demaos">
          {r.linha_nome} · {r.demaos} {palavraDemaos(r.demaos)}
        </p>
      </div>
      <dl className="resultado__detalhe">
        <div className="resultado__item" data-testid="area-paredes">
          <dt>
            <span className="resultado__rotulo">Área das paredes</span>
            <span className="resultado__secundario">
              {formatarMedida(r.comprimento_centesimos)} × {formatarMedida(r.altura_centesimos)}
            </span>
          </dt>
          <dd className="resultado__valor">{formatarArea(r.area_paredes_dmm2)}</dd>
        </div>
        <div className="resultado__item" data-testid="area-aberturas">
          <dt>
            <span className="resultado__rotulo">Porta e janela</span>
            <span className="resultado__secundario">descontadas da área</span>
          </dt>
          <dd className="resultado__valor">{formatarArea(r.area_aberturas_dmm2)}</dd>
        </div>
        <div className="resultado__item resultado__item--simples" data-testid="area-pintar">
          <dt>
            <span className="resultado__rotulo">Área a pintar</span>
          </dt>
          <dd className="resultado__valor">{formatarArea(r.area_pintar_dmm2)}</dd>
        </div>
        <div className="resultado__item" data-testid="tinta-necessaria">
          <dt>
            <span className="resultado__rotulo">Tinta necessária</span>
            <span className="resultado__secundario">{r.rendimento_m2_l} m² por litro, por demão</span>
          </dt>
          <dd className="resultado__valor">{formatarLitros(r.litros_num, r.litros_den)}</dd>
        </div>
      </dl>
      <div className="resultado__custo" data-testid="custo">
        <span className="resultado__custo-rotulo">Custo estimado</span>
        <span className="resultado__custo-valor">{formatarReais(r.custo_centavos)}</span>
      </div>
      <p className="resultado__rodape" data-testid="rodape">
        {r.galoes} {galoes} de {formatarReais(r.preco_galao_centavos)}. Sobram{' '}
        {formatarLitrosNumero(r.sobra_num, r.litros_den)} L.
      </p>
    </div>
  );
}

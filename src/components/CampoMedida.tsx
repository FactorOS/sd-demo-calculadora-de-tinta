import type { ChangeEvent } from 'react';
import type { CampoMedida as NomeCampo } from '../domain/estado';

interface Props {
  id: NomeCampo;
  rotulo: string;
  valor: string;
  aoEditar: (campo: NomeCampo, texto: string) => void;
}

export function CampoMedida({ id, rotulo, valor, aoEditar }: Props) {
  const aoMudar = (evento: ChangeEvent<HTMLInputElement>) => aoEditar(id, evento.target.value);
  return (
    <div className="campo">
      <label className="campo__rotulo" htmlFor={id}>
        {rotulo}
      </label>
      <div className="campo__caixa">
        <input
          id={id}
          name={id}
          className="campo__entrada"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          placeholder="0,00"
          value={valor}
          onChange={aoMudar}
        />
        <span className="campo__unidade" aria-hidden="true">
          m
        </span>
      </div>
    </div>
  );
}

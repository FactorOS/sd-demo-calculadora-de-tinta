import type { ChangeEvent } from 'react';

interface Props {
  id: string;
  rotulo: string;
  valor: string;
  indicacao?: string;
  aoMudar: (texto: string) => void;
}

/** Campo de medida em metros: texto controlado, validado no motor (RN4, RN5). */
export function CampoMedida({ id, rotulo, valor, indicacao, aoMudar }: Props) {
  return (
    <div className="campo">
      <label className="campo-rotulo" htmlFor={id}>
        {rotulo}
      </label>
      <div className="campo-caixa">
        <input
          id={id}
          name={id}
          className="campo-entrada"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          placeholder={indicacao}
          value={valor}
          onChange={(e: ChangeEvent<HTMLInputElement>) => aoMudar(e.target.value)}
        />
        <span className="campo-unidade" aria-hidden="true">
          m
        </span>
      </div>
    </div>
  );
}

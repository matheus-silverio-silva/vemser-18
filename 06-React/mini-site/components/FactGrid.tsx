type Fato = {
  rotulo: string;
  valor: string;
  detalhe?: string;
};

type FactGridProps = {
  fatos: Fato[];
};

export default function FactGrid({ fatos }: FactGridProps) {
  return (
    <dl className="grid gap-4 sm:grid-cols-3">
      {fatos.map((fato) => (
        <div key={fato.rotulo} className="rounded-lg border border-slate-200 bg-white p-5">
          <dt className="font-mono text-xs uppercase tracking-widest text-slate-500">
            {fato.rotulo}
          </dt>
          <dd className="mt-2 text-lg font-semibold text-slate-900">{fato.valor}</dd>
          {fato.detalhe && (
            <dd className="mt-2 text-sm leading-relaxed text-slate-600">{fato.detalhe}</dd>
          )}
        </div>
      ))}
    </dl>
  );
}

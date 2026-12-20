type PageHeaderProps = {
  etiqueta: string;
  titulo: string;
  descricao: string;
};

export default function PageHeader({ etiqueta, titulo, descricao }: PageHeaderProps) {
  return (
    <div className="border-b border-slate-200 pb-8">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-700">
        {etiqueta}
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
        {titulo}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">{descricao}</p>
    </div>
  );
}

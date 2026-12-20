type Fonte = {
  titulo: string;
  url: string;
};

type SourcesProps = {
  fontes: Fonte[];
};

// Links externos usam <a>; o <Link> do Next é para rotas internas.
export default function Sources({ fontes }: SourcesProps) {
  return (
    <section className="mt-8 border-t border-slate-200 pt-6">
      <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
        Fontes
      </h2>
      <ul className="mt-3 space-y-1 text-sm">
        {fontes.map((fonte) => (
          <li key={fonte.url}>
            <a
              href={fonte.url}
              target="_blank"
              rel="noreferrer"
              className="text-sky-700 underline-offset-4 hover:underline"
            >
              {fonte.titulo}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

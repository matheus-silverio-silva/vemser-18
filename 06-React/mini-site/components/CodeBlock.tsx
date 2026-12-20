type CodeBlockProps = {
  codigo: string;
  arquivo?: string;
  linguagem?: string;
};

export default function CodeBlock({ codigo, arquivo, linguagem }: CodeBlockProps) {
  return (
    <figure className="overflow-hidden rounded-lg border border-slate-800 bg-slate-950 shadow-sm">
      {(arquivo || linguagem) && (
        <figcaption className="flex items-center justify-between border-b border-slate-800 px-4 py-2 font-mono text-xs text-slate-400">
          <span>{arquivo}</span>
          {linguagem && <span className="uppercase tracking-wider">{linguagem}</span>}
        </figcaption>
      )}
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed text-slate-100">
        <code className="font-mono">{codigo.trim()}</code>
      </pre>
    </figure>
  );
}

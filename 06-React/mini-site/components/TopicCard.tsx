import Link from "next/link";

type TopicCardProps = {
  href: string;
  numero: string;
  titulo: string;
  descricao: string;
};

export default function TopicCard({ href, numero, titulo, descricao }: TopicCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
    >
      <span className="font-mono text-sm text-sky-700">{numero}</span>
      <h3 className="mt-2 text-lg font-semibold text-slate-900">{titulo}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{descricao}</p>
      <span className="mt-4 text-sm font-medium text-sky-700">
        Ler <span className="inline-block transition group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}

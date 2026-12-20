import Link from "next/link";

type FooterProps = {
  autor: string;
  turma: string;
};

export default function Footer({ autor, turma }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Feito por <span className="font-medium text-slate-700">{autor}</span> ·{" "}
          {turma}
        </p>
        <p className="flex gap-4">
          <span>Next.js · React · Tailwind CSS</span>
          <Link href="/sobre" className="underline-offset-4 hover:text-slate-900 hover:underline">
            Sobre o projeto
          </Link>
        </p>
      </div>
    </footer>
  );
}

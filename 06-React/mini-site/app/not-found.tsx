import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="font-mono text-sm text-sky-700">404</p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-900">Página não encontrada</h1>
      <p className="mt-3 text-slate-600">Essa rota não existe neste mini site.</p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        Voltar ao início
      </Link>
    </div>
  );
}

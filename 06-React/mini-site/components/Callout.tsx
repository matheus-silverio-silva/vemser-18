import type { ReactNode } from "react";

type CalloutProps = {
  tipo?: "dica" | "atencao";
  titulo: string;
  children: ReactNode;
};

const estilos = {
  dica: "border-sky-200 bg-sky-50 text-sky-950",
  atencao: "border-amber-200 bg-amber-50 text-amber-950",
};

export default function Callout({ tipo = "dica", titulo, children }: CalloutProps) {
  return (
    <aside className={`rounded-lg border px-5 py-4 text-sm leading-relaxed ${estilos[tipo]}`}>
      <p className="font-semibold">{titulo}</p>
      <div className="mt-1">{children}</div>
    </aside>
  );
}

import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  titulo: string;
  children: ReactNode;
};

export default function Section({ id, titulo, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 py-8">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{titulo}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-slate-700">{children}</div>
    </section>
  );
}

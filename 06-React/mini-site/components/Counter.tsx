"use client";

// Client Component: usa estado (useState) e eventos (onClick).
import { useState } from "react";

type CounterProps = {
  rotulo: string;
  inicial?: number;
};

export default function Counter({ rotulo, inicial = 0 }: CounterProps) {
  const [valor, setValor] = useState(inicial);

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-lg border border-emerald-200 bg-emerald-50 p-5">
      <span className="rounded bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
        use client
      </span>
      <p className="text-sm text-emerald-950">{rotulo}</p>
      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          onClick={() => setValor((v) => v - 1)}
          className="size-9 rounded-md border border-emerald-300 bg-white font-semibold text-emerald-900 hover:bg-emerald-100"
          aria-label="Diminuir"
        >
          −
        </button>
        <output className="w-10 text-center font-mono text-lg font-semibold text-emerald-950" aria-live="polite">
          {valor}
        </output>
        <button
          type="button"
          onClick={() => setValor((v) => v + 1)}
          className="size-9 rounded-md border border-emerald-300 bg-white font-semibold text-emerald-900 hover:bg-emerald-100"
          aria-label="Aumentar"
        >
          +
        </button>
      </div>
    </div>
  );
}

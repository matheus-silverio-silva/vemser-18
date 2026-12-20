import PageHeader from "@/components/PageHeader";
import TopicCard from "@/components/TopicCard";
import Section from "@/components/Section";
import Link from "next/link";
import { topics } from "@/lib/topics";

const etapas = [
  { nome: "Você escreve", arquivo: ".tsx" },
  { nome: "Transpilador", arquivo: "SWC / Oxc" },
  { nome: "Bundler", arquivo: "Turbopack / Rolldown" },
  { nome: "Navegador roda", arquivo: ".js" },
];

export default function Home() {
  return (
    <>
      <PageHeader
        etiqueta="Mini site · Vem Ser DBC"
        titulo="Do TypeScript ao Next.js"
        descricao="Um resumo de estudo sobre como o TypeScript vira JavaScript, como um projeto React puro com Vite é organizado e como o Next.js estrutura rotas e componentes."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {topics.map((topic) => (
          <TopicCard
            key={topic.href}
            href={topic.href}
            numero={topic.numero}
            titulo={topic.titulo}
            descricao={topic.descricao}
          />
        ))}
      </div>

      <Section titulo="O caminho do código">
        <p>
          Nenhum navegador executa TypeScript nem JSX. Tudo o que você escreve passa por uma
          etapa de transformação antes de chegar ao usuário:
        </p>
        <ol className="grid gap-3 sm:grid-cols-4">
          {etapas.map((etapa, i) => (
            <li
              key={etapa.nome}
              className="relative rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <span className="font-mono text-xs text-slate-500">passo {i + 1}</span>
              <p className="mt-1 font-semibold text-slate-900">{etapa.nome}</p>
              <p className="font-mono text-sm text-sky-700">{etapa.arquivo}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section titulo="Como este site foi feito">
        <p>
          Ele próprio é um exemplo do que explica: Next.js com <strong>App Router</strong>,
          componentes <code>Header</code> e <code>Footer</code> no layout raiz, navegação
          com o componente <code>Link</code>, dados passados por <strong>props</strong> e
          estilização com <strong>Tailwind CSS</strong>. A lista completa dos requisitos e
          onde cada um aparece está na página{" "}
          <Link href="/sobre" className="font-medium text-sky-700 underline-offset-4 hover:underline">
            Sobre
          </Link>
          .
        </p>
      </Section>
    </>
  );
}

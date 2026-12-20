import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import CodeBlock from "@/components/CodeBlock";
import CompareTable from "@/components/CompareTable";

export const metadata: Metadata = { title: "Sobre" };

const comandos = `
cd 06-React/mini-site
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
`;

export default function SobrePage() {
  return (
    <>
      <PageHeader
        etiqueta="Sobre"
        titulo="Sobre este mini site"
        descricao="Atividade do programa Vem Ser DBC: um mini site em Next.js que pesquisa e explica transpilação, React com Vite e a estrutura do Next.js."
      />

      <Section titulo="Requisitos da atividade">
        <CompareTable
          colunas={["Requisito", "Onde está"]}
          linhas={[
            ["Componentes Header e Footer", "components/Header.tsx e components/Footer.tsx, usados em app/layout.tsx"],
            ["Componente Link", "next/link no Header, no NavLink, nos cards da Home e na página 404"],
            ["Passagem de props", "Header (titulo), Footer (autor, turma), PageHeader, TopicCard, CodeBlock, Counter e outros"],
            ["Mínimo de 4 rotas", "/, /typescript, /react-vite, /nextjs e /sobre (5 rotas)"],
            ["App Router", "Todas as rotas ficam em app/ como pasta/page.tsx"],
            ["Tailwind CSS", "Tailwind v4 importado em app/globals.css; estilos por classes utilitárias"],
            ["Server e Client Components", "Páginas são Server; NavLink e Counter usam \"use client\""],
          ]}
        />
      </Section>

      <Section titulo="Como rodar">
        <CodeBlock arquivo="terminal" codigo={comandos} />
      </Section>

      <Section titulo="Autor">
        <p>
          Matheus Silvério · Vem Ser DBC, 18ª edição · Análise e Desenvolvimento de Sistemas
          (UNIFACEAR).
        </p>
      </Section>
    </>
  );
}

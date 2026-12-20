import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";
import CompareTable from "@/components/CompareTable";
import Counter from "@/components/Counter";
import Sources from "@/components/Sources";

export const metadata: Metadata = { title: "Estrutura do Next.js" };

const appTree = `
app/                         ← estrutura real deste mini site
├── layout.tsx               ← layout raiz: <html>, Header e Footer
├── page.tsx                 ← rota /
├── not-found.tsx            ← página 404
├── globals.css              ← Tailwind
├── typescript/page.tsx      ← rota /typescript
├── react-vite/page.tsx      ← rota /react-vite
├── nextjs/page.tsx          ← rota /nextjs
└── sobre/page.tsx           ← rota /sobre
components/                  ← fora de app/, não vira rota
`;

const appExemplo = `
// app/blog/[slug]/page.tsx  →  /blog/qualquer-coisa
export default async function Post({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await buscarPost(slug);   // roda no servidor
  return <article><h1>{post.titulo}</h1></article>;
}
`;

const pagesTree = `
pages/
├── _app.tsx                 ← envolve todas as páginas (layout global)
├── _document.tsx            ← personaliza <html> e <body>
├── index.tsx                ← rota /
├── sobre.tsx                ← rota /sobre
├── blog/[slug].tsx          ← rota dinâmica /blog/:slug
└── api/hello.ts             ← endpoint /api/hello
`;

const pagesExemplo = `
// pages/blog/[slug].tsx
export async function getServerSideProps({ params }) {
  const post = await buscarPost(params.slug);   // roda no servidor a cada requisição
  return { props: { post } };
}

export default function Post({ post }) {
  return <article><h1>{post.titulo}</h1></article>;
}
`;

const serverExemplo = `
// Server Component: o padrão, nenhuma diretiva
import { db } from "@/lib/db";

export default async function ListaCursos() {
  const cursos = await db.curso.findMany();  // acesso direto ao banco
  return (
    <ul>
      {cursos.map((c) => <li key={c.id}>{c.nome}</li>)}
    </ul>
  );
}
`;

const clientExemplo = `
"use client";   // primeira linha do arquivo

import { useState } from "react";

export default function Curtir() {
  const [curtidas, setCurtidas] = useState(0);
  return (
    <button onClick={() => setCurtidas(curtidas + 1)}>
      ♥ {curtidas}
    </button>
  );
}
`;

export default function NextPage() {
  return (
    <>
      <PageHeader
        etiqueta="Tópico 03"
        titulo="Estrutura do Next.js"
        descricao="O Next.js é um framework React mantido pela Vercel (versão 16.5 em dezembro de 2026). Ele traz roteamento por pastas, renderização no servidor e otimizações prontas."
      />

      <Section titulo="React com Vite x Next.js">
        <p>
          No projeto com Vite, o navegador recebe um HTML vazio e o JavaScript monta a
          página. No Next.js, as páginas podem ser renderizadas no servidor (a cada acesso)
          ou no build (estáticas), então o HTML já chega pronto, o que é melhor para SEO e
          para o primeiro carregamento. As rotas também não precisam de biblioteca: elas são
          definidas pelas <strong>pastas</strong>.
        </p>
        <CodeBlock arquivo="terminal" codigo="npx create-next-app@latest meu-app" />
      </Section>

      <Section id="app-router" titulo="App Router (pasta app/)">
        <p>
          É o roteador atual e recomendado, lançado no Next.js 13. Cada pasta dentro de{" "}
          <code>app/</code> é um segmento da URL, e um arquivo <code>page.tsx</code> torna
          aquele segmento acessível. Todo componente aqui é{" "}
          <strong>Server Component por padrão</strong>.
        </p>
        <CodeBlock codigo={appTree} />
        <CompareTable
          colunas={["Arquivo especial", "Função"]}
          linhas={[
            ["page.tsx", "A interface da rota; sem ele a pasta não vira página"],
            ["layout.tsx", "Interface compartilhada que envolve as páginas filhas e não recarrega ao navegar"],
            ["loading.tsx", "Tela de carregamento automática (usa Suspense)"],
            ["error.tsx", "Tela de erro do segmento (precisa ser Client Component)"],
            ["not-found.tsx", "Página 404"],
            ["route.ts", "Endpoint de API (GET, POST...) em vez de página"],
          ]}
        />
        <p>
          Pastas com colchetes criam rotas dinâmicas (<code>[slug]</code>), e pastas entre
          parênteses agrupam rotas sem mudar a URL (<code>(marketing)</code>). Os dados podem
          ser buscados direto no componente com <code>async/await</code>:
        </p>
        <CodeBlock arquivo="app/blog/[slug]/page.tsx" linguagem="tsx" codigo={appExemplo} />
      </Section>

      <Section id="pages-router" titulo="Pages Router (pasta pages/)">
        <p>
          É o roteador original do Next.js. Cada arquivo dentro de <code>pages/</code> vira
          uma rota. Ele continua funcionando nas versões atuais, mas projetos novos devem usar
          o App Router. Aqui não existem Server Components: os dados são buscados por funções
          especiais exportadas pela página e entregues como props.
        </p>
        <CodeBlock codigo={pagesTree} />
        <CompareTable
          colunas={["Função", "Quando roda"]}
          linhas={[
            ["getStaticProps", "No build: gera uma página estática (SSG)"],
            ["getStaticPaths", "No build: lista quais rotas dinâmicas pré-gerar"],
            ["getServerSideProps", "No servidor, a cada requisição (SSR)"],
          ]}
        />
        <CodeBlock arquivo="pages/blog/[slug].tsx" linguagem="tsx" codigo={pagesExemplo} />
      </Section>

      <Section titulo="Comparando os dois roteadores">
        <CompareTable
          colunas={["", "App Router", "Pages Router"]}
          linhas={[
            ["Pasta", "app/", "pages/"],
            ["Arquivo de rota", "pasta/page.tsx", "arquivo.tsx"],
            ["Layout", "layout.tsx aninhados por pasta", "Um _app.tsx global"],
            ["Componentes", "Server por padrão; Client com \"use client\"", "Todos rodam no cliente (com pré-render)"],
            ["Busca de dados", "async/await no componente, fetch, Server Actions", "getStaticProps / getServerSideProps"],
            ["API", "route.ts", "pages/api/*.ts"],
            ["Loading e erro", "loading.tsx e error.tsx", "Feito manualmente"],
          ]}
        />
      </Section>

      <Section id="server-client" titulo="Server Components e Client Components">
        <p>
          No App Router cada componente roda em um de dois ambientes. A regra prática: deixe
          tudo no servidor e transforme em Client Component só a parte que precisa de
          interatividade.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">Server Component</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              <li>Padrão no App Router, sem diretiva</li>
              <li>Pode ser <code>async</code> e acessar banco, arquivos e variáveis secretas</li>
              <li>O código dele não vai para o navegador (menos JavaScript)</li>
              <li>
                Não pode usar <code>useState</code>, <code>useEffect</code>,{" "}
                <code>onClick</code> nem APIs do navegador
              </li>
            </ul>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-5">
            <h3 className="font-semibold text-slate-900">Client Component</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              <li>
                Marcado com <code>&quot;use client&quot;</code> no topo do arquivo
              </li>
              <li>Pode usar estado, efeitos, eventos e <code>window</code>/<code>localStorage</code></li>
              <li>Também é pré-renderizado em HTML e depois &quot;hidratado&quot; no navegador</li>
              <li>Tudo o que ele importa entra no pacote JavaScript do cliente</li>
            </ul>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock arquivo="ListaCursos.tsx" linguagem="tsx" codigo={serverExemplo} />
          <CodeBlock arquivo="Curtir.tsx" linguagem="tsx" codigo={clientExemplo} />
        </div>
        <p>
          Esta página é um Server Component. O contador abaixo é um Client Component
          importado nela, recebendo dados por props:
        </p>
        <Counter rotulo="Contador interativo (recebe rotulo e inicial via props)" inicial={3} />
        <Callout titulo="Onde isso aparece neste site">
          O <code>Header</code> é um Server Component, mas cada item do menu é um{" "}
          <code>NavLink</code> com <code>&quot;use client&quot;</code>, porque usa o hook{" "}
          <code>usePathname</code> para destacar a página atual. Assim, só esse pedaço vira
          JavaScript no navegador.
        </Callout>
        <Callout tipo="atencao" titulo="Regras da fronteira">
          Um Client Component não pode importar um Server Component, mas pode recebê-lo como{" "}
          <code>children</code>. E as props que vão do servidor para o cliente precisam ser
          serializáveis (texto, número, objetos simples), não funções.
        </Callout>
      </Section>

      <Sources
        fontes={[
          { titulo: "Next.js Docs: App Router", url: "https://nextjs.org/docs/app" },
          { titulo: "Next.js Docs: Pages Router", url: "https://nextjs.org/docs/pages" },
          { titulo: "Next.js Docs: Server and Client Components", url: "https://nextjs.org/docs/app/getting-started/server-and-client-components" },
          { titulo: "Next.js Docs: Layouts and Pages", url: "https://nextjs.org/docs/app/getting-started/layouts-and-pages" },
        ]}
      />
    </>
  );
}

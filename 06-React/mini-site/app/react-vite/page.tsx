import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";
import CompareTable from "@/components/CompareTable";
import FactGrid from "@/components/FactGrid";
import Sources from "@/components/Sources";

export const metadata: Metadata = { title: "React puro com Vite" };

const criarProjeto = `
npm create vite@latest meu-projeto -- --template react-ts
cd meu-projeto
npm install
npm run dev        # http://localhost:5173
`;

const estrutura = `
meu-projeto/
├── index.html          ← única página HTML (tem a <div id="root">)
├── public/             ← arquivos servidos sem processamento (favicon, ícones)
├── src/
│   ├── main.tsx        ← ponto de entrada: o React DOM "monta" o App aqui
│   ├── App.tsx         ← componente raiz
│   ├── App.css / index.css
│   └── assets/         ← imagens importadas pelos componentes
├── vite.config.ts      ← configuração do Vite (plugin do React)
├── tsconfig.json       ← + tsconfig.app.json e tsconfig.node.json
├── eslint.config.js
└── package.json        ← scripts: dev, build, lint, preview
`;

const indexHtml = `
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
`;

const mainTsx = `
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
`;

const routerMain = `
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
`;

const routerApp = `
import { Routes, Route, Link } from "react-router";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Curso from "./pages/Curso";

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Início</Link>
        <Link to="/sobre">Sobre</Link>
      </nav>

      <Routes>
        <Route index element={<Home />} />
        <Route path="sobre" element={<Sobre />} />
        {/* rota dinâmica: /cursos/1, /cursos/2... */}
        <Route path="cursos/:id" element={<Curso />} />
      </Routes>
    </>
  );
}
`;

export default function ReactVitePage() {
  return (
    <>
      <PageHeader
        etiqueta="Tópico 02"
        titulo="React puro com Vite"
        descricao="O React sozinho é uma biblioteca de interface. O Vite cria o projeto, serve em desenvolvimento e gera o build. Roteamento e outras peças são escolhas suas, como o React Router."
      />

      <Section titulo="Criando o projeto">
        <p>
          O Vite é uma ferramenta de build criada por Evan You (o criador do Vue). Ele sobe um
          servidor de desenvolvimento quase instantâneo e, a partir da versão 8, usa o bundler
          Rolldown e o compilador Oxc, ambos escritos em Rust.
        </p>
        <CodeBlock arquivo="terminal" codigo={criarProjeto} />
      </Section>

      <Section titulo="Estrutura de pastas">
        <p>
          É uma <strong>SPA</strong> (Single Page Application): existe um único{" "}
          <code>index.html</code>, e o JavaScript desenha toda a interface no navegador
          (renderização no cliente, ou CSR).
        </p>
        <CodeBlock codigo={estrutura} />
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock arquivo="index.html" linguagem="html" codigo={indexHtml} />
          <CodeBlock arquivo="src/main.tsx" linguagem="tsx" codigo={mainTsx} />
        </div>
        <p>
          O fluxo é: o navegador abre o <code>index.html</code> → carrega o{" "}
          <code>main.tsx</code> (já transpilado pelo Vite) → o React DOM cria uma raiz na{" "}
          <code>div#root</code> → o <code>App</code> é renderizado dentro dela.
        </p>
      </Section>

      <Section id="react-dom" titulo="React DOM">
        <p>
          O pacote <code>react</code> tem o núcleo: componentes, JSX, hooks como{" "}
          <code>useState</code>. Ele não sabe nada sobre o navegador. Quem faz a ponte com o
          DOM (as tags HTML da página) é o <strong>React DOM</strong>, um{" "}
          <em>renderizador</em>. Outros renderizadores existem para outras plataformas, como o
          React Native para celular.
        </p>
        <p>
          Quando o estado muda, o React calcula o que mudou na árvore de componentes
          (reconciliação) e o React DOM aplica no DOM real só as alterações necessárias.
        </p>
        <CompareTable
          colunas={["Importação", "Para que serve"]}
          linhas={[
            ["react-dom/client", "createRoot (monta o app no navegador) e hydrateRoot (assume um HTML vindo do servidor)"],
            ["react-dom/server", "Gera HTML no servidor (renderToString, renderToPipeableStream): base do SSR"],
            ["react-dom", "Utilitários como createPortal (renderizar fora da árvore, ex.: modais) e flushSync"],
          ]}
        />
        <Callout titulo="Versão e mantenedor">
          React e React DOM andam juntos na mesma versão (19.3.1 em dezembro de 2026). Os dois
          foram criados no Facebook (Meta) e, desde fevereiro de 2026, pertencem à React
          Foundation, ligada à Linux Foundation.
        </Callout>
      </Section>

      <Section id="react-router" titulo="React Router">
        <p>
          Como uma SPA tem um único HTML, alguém precisa olhar a URL e decidir qual componente
          mostrar, sem recarregar a página. É isso que o React Router faz.
        </p>
        <FactGrid
          fatos={[
            {
              rotulo: "Versão",
              valor: "8.5.5",
              detalhe:
                "Última no npm em dez/2026. A v8 saiu em 17/06/2026 e removeu o antigo pacote react-router-dom: agora tudo vem de react-router.",
            },
            {
              rotulo: "Aplicação",
              valor: "Roteamento no cliente",
              detalhe:
                "Mapeia URLs para componentes, rotas aninhadas e dinâmicas (:id), navegação com <Link> e, nos modos mais completos, carregamento de dados.",
            },
            {
              rotulo: "Fabricante",
              valor: "Remix / Shopify",
              detalhe:
                "Criado por Ryan Florence e Michael Jackson (equipe Remix), comprada pela Shopify em 2022. Desde 2025 segue um modelo de governança aberta.",
            },
          ]}
        />
        <p>
          A partir da v7 ele pode ser usado em três <strong>modos</strong>, cada um somando
          recursos ao anterior:
        </p>
        <CompareTable
          colunas={["Modo", "API principal", "O que oferece"]}
          linhas={[
            ["Declarativo", "<BrowserRouter>, <Routes>, <Route>", "O básico: URL → componente, <Link>, useNavigate, useParams"],
            ["Data", "createBrowserRouter + <RouterProvider>", "Rotas fora do JSX, com loader (buscar dados) e action (formulários)"],
            ["Framework", "Plugin do Vite + routes.ts", "Vira um framework completo: SSR, SPA ou estático, divisão de código e tipos"],
          ]}
        />
        <p>Exemplo no modo declarativo, o mais comum em projetos React com Vite:</p>
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock arquivo="src/main.tsx" linguagem="tsx" codigo={routerMain} />
          <CodeBlock arquivo="src/App.tsx" linguagem="tsx" codigo={routerApp} />
        </div>
        <Callout tipo="atencao" titulo="Link do React Router x Link do Next.js">
          No React Router o destino vai em <code>to</code> (
          <code>{'<Link to="/sobre">'}</code>). No Next.js o componente vem de{" "}
          <code>next/link</code> e usa <code>href</code> (
          <code>{'<Link href="/sobre">'}</code>). Os dois evitam recarregar a página, ao
          contrário de um <code>{"<a>"}</code> comum.
        </Callout>
      </Section>

      <Sources
        fontes={[
          { titulo: "Vite: Getting Started", url: "https://vite.dev/guide/" },
          { titulo: "React: react-dom (referência)", url: "https://react.dev/reference/react-dom" },
          { titulo: "React Foundation: um novo lar para o React (fev/2026)", url: "https://react.dev/blog/2026/02/24/the-react-foundation" },
          { titulo: "React Router: Picking a Mode", url: "https://reactrouter.com/start/modes" },
          { titulo: "Remix Blog: React Router v8", url: "https://remix.run/blog/react-router-v8" },
          { titulo: "Remix Blog: React Router Open Governance", url: "https://remix.run/blog/rr-governance" },
        ]}
      />
    </>
  );
}

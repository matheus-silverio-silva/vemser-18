// Dados compartilhados entre a Home, o Header e as páginas de conteúdo.
export type Topic = {
  href: string;
  numero: string;
  titulo: string;
  menu: string;
  descricao: string;
};

export const topics: Topic[] = [
  {
    href: "/typescript",
    numero: "01",
    titulo: "Transpilação TS → JS",
    menu: "TypeScript",
    descricao:
      "Por que o navegador não entende TypeScript, o que acontece com os tipos e quem faz a conversão: tsc, SWC, Oxc e o próprio Node.js.",
  },
  {
    href: "/react-vite",
    numero: "02",
    titulo: "React puro com Vite",
    menu: "React + Vite",
    descricao:
      "Estrutura de um projeto criado com Vite, o papel do React DOM e o React Router: versão, aplicação e fabricante.",
  },
  {
    href: "/nextjs",
    numero: "03",
    titulo: "Estrutura do Next.js",
    menu: "Next.js",
    descricao:
      "App Router x Pages Router e a diferença entre Server Components e Client Components, com exemplos deste próprio site.",
  },
];

export const navLinks = [
  { href: "/", label: "Início" },
  ...topics.map((topic) => ({ href: topic.href, label: topic.menu })),
  { href: "/sobre", label: "Sobre" },
];

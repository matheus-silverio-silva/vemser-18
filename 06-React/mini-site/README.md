# Mini site: Do TypeScript ao Next.js

Atividade do Vem Ser DBC (18ª edição). Mini site em **Next.js (App Router) + Tailwind CSS** com pesquisa sobre:

- Transpilação do TypeScript para JavaScript
- Estrutura do React puro com Vite: React DOM e React Router (versão, aplicação e fabricante)
- Estrutura do Next.js: App Router, Pages Router, Server Components e Client Components

## Requisitos atendidos

| Requisito | Onde |
| --- | --- |
| Header e Footer | `components/Header.tsx`, `components/Footer.tsx` (usados em `app/layout.tsx`) |
| Componente Link | `next/link` no Header, NavLink, cards da Home e 404 |
| Props | `Header`, `Footer`, `PageHeader`, `TopicCard`, `CodeBlock`, `Counter`... |
| 4+ rotas | `/`, `/typescript`, `/react-vite`, `/nextjs`, `/sobre` |
| App Router | pasta `app/` |
| Tailwind | `app/globals.css` (Tailwind v4) |

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Estrutura

```
app/
├── layout.tsx          # layout raiz com Header e Footer
├── page.tsx            # /
├── not-found.tsx       # 404
├── typescript/page.tsx # /typescript
├── react-vite/page.tsx # /react-vite
├── nextjs/page.tsx     # /nextjs
└── sobre/page.tsx      # /sobre
components/             # Header, Footer, NavLink (client), Counter (client), ...
lib/topics.ts           # dados dos tópicos (usados na Home e no menu)
```

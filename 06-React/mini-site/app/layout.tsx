import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

// Fontes Geist instaladas pelo pacote "geist" (não depende do Google Fonts no build).

export const metadata: Metadata = {
  title: {
    default: "Do TypeScript ao Next.js",
    template: "%s · Do TypeScript ao Next.js",
  },
  description:
    "Mini site de estudo: transpilação TS → JS, React com Vite (React DOM e React Router) e a estrutura do Next.js.",
};

// O layout raiz envolve TODAS as rotas: Header e Footer aparecem em todas as páginas.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Header titulo="Do TS ao Next" />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">{children}</main>
        <Footer autor="Matheus Silvério" turma="Vem Ser DBC · 18ª edição" />
      </body>
    </html>
  );
}

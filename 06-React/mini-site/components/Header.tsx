// Server Component (padrão no App Router). Só a parte interativa,
// o NavLink, é um Client Component.
import Link from "next/link";
import NavLink from "./NavLink";
import { navLinks } from "@/lib/topics";

type HeaderProps = {
  titulo: string;
};

export default function Header({ titulo }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight text-slate-900"
        >
          <span className="grid size-7 place-items-center rounded-md bg-sky-600 font-mono text-[11px] font-bold text-white">
            TS
          </span>
          {titulo}
        </Link>

        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href}>{link.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

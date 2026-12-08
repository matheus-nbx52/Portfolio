"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { profile } from "@/data/profile";

const NAV_LINKS = [
  { href: "/", label: "Início" },
  { href: "/projetos", label: "Projetos" },
  { href: "/blog", label: "Blog" },
  { href: "/contato", label: "Contato" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (active: boolean) =>
    `font-label text-label-lg transition-colors duration-150 whitespace-nowrap ${
      active
        ? "text-on-surface hover:text-primary"
        : "text-on-surface-variant hover:text-on-surface"
    }`;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-outline-variant">
      <div className="max-w-[1024px] mx-auto px-4 md:px-6 h-14 md:h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-mono-md text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <span
            className="w-2 h-2 rounded-full bg-emerald-accent shrink-0"
            aria-hidden="true"
          />
          <span>{profile.handle}</span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={linkClass(active)}
              >
                {l.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>

        <div className="flex md:hidden items-center gap-2 shrink-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-label={
              menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
            }
            aria-expanded={menuOpen}
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-low text-on-surface border border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-accent cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navegação principal móvel"
          className="flex md:hidden flex-col gap-1 px-4 pb-4 pt-2 border-t border-outline-variant bg-background/95"
        >
          {NAV_LINKS.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpenForPath(null)}
                className={`py-2 ${linkClass(active)}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}

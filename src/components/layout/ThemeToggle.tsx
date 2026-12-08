"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const nextIsDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextIsDark);
    try {
      localStorage.setItem("matheus-theme", nextIsDark ? "dark" : "light");
    } catch {
      // Armazenamento indisponível: ignora.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Alternar tema claro e escuro"
      className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-low text-on-surface-variant border border-outline-variant transition-colors duration-150 hover:text-on-surface hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-accent shrink-0 cursor-pointer"
    >
      <Sun className="hidden dark:block w-[18px] h-[18px]" aria-hidden="true" />
      <Moon className="block dark:hidden w-[18px] h-[18px]" aria-hidden="true" />
    </button>
  );
}

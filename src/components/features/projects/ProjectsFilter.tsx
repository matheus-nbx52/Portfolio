"use client";

import { useState } from "react";
import type { Project } from "@/types";
import { ProjectCard } from "./ProjectCard";

const ALL = "Todos";

export function ProjectsFilter({ projects }: { projects: Project[] }) {
  const filters = [ALL, ...Array.from(new Set(projects.flatMap((p) => p.tags)))];
  const [selected, setSelected] = useState(ALL);

  const filtered =
    selected === ALL ? projects : projects.filter((p) => p.tags.includes(selected));

  return (
    <>
      <div
        className="flex flex-wrap items-center gap-2 pt-1 md:pt-2"
        role="group"
        aria-label="Filtrar projetos por tecnologia"
      >
        {filters.map((f) => {
          const isSelected = selected === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelected(f)}
              className={`px-3 md:px-3.5 py-1 md:py-1.5 rounded-full border font-mono text-mono-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-accent whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? "bg-primary text-on-primary border-transparent"
                  : "bg-surface-low text-on-surface-variant border-outline-variant hover:text-on-surface hover:border-emerald-accent/50"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      <section aria-label="Lista de projetos">
        {filtered.length === 0 ? (
          <p className="p-8 rounded-md bg-surface-low border border-outline-variant text-center text-body-md text-on-surface-variant">
            Nenhum projeto encontrado para o filtro selecionado.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-stretch">
            {filtered.map((p) => (
              <ProjectCard key={p.slug} project={p} headingLevel="h2" />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

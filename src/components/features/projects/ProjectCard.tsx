import Link from "next/link";
import {
  Code2,
  ExternalLink,
  Globe,
  Palette,
  Server,
  Terminal,
} from "lucide-react";
import type { Project, ProjectIcon } from "@/types";

const icons = {
  web: Globe,
  api: Server,
  terminal: Terminal,
  palette: Palette,
} satisfies Record<ProjectIcon, typeof Globe>;

const actionClass =
  "inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0";

export function ProjectCard({
  project,
  headingLevel = "h3",
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const Icon = icons[project.icon];

  return (
    <article className="group h-full flex flex-col justify-between gap-4 sm:gap-5 p-5 md:p-6 rounded-md bg-surface-low border border-outline-variant transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-accent/50">
      <div className="flex flex-col gap-2 sm:gap-3">
        <header className="flex items-start justify-between gap-3">
          <Link
            href={`/projetos/${project.slug}`}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-accent rounded-sm"
          >
            <Heading className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors duration-150">
              {project.title}
            </Heading>
          </Link>
          <Icon
            className="w-[18px] h-[18px] text-on-surface-variant shrink-0"
            aria-hidden="true"
          />
        </header>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {project.shortDescription}
        </p>
      </div>

      <footer className="flex flex-col gap-3 sm:gap-4 pt-1 sm:pt-2">
        <ul className="flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <li
              key={tag}
              className="px-2.5 py-0.5 rounded-full bg-surface border border-outline-variant font-mono text-mono-sm text-on-surface-variant"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5 pt-3 border-t border-outline-variant">
          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${actionClass} hover:text-primary`}
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>Código</span>
          </a>
          <Link
            href={project.demoUrl ?? `/projetos/${project.slug}`}
            className={`${actionClass} hover:text-secondary`}
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span>{project.demoUrl ? "Demo" : "Detalhes"}</span>
          </Link>
        </div>
      </footer>
    </article>
  );
}

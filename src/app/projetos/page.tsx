import type { Metadata } from "next";
import { ProjectsFilter } from "@/components/features/projects/ProjectsFilter";
import { PageReveal } from "@/components/ui/PageReveal";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Aplicações web, APIs e ferramentas construídas com foco em performance, tipagem forte e código limpo.",
};

export default function ProjetosPage() {
  return (
    <main className="flex-1 w-full max-w-[1024px] mx-auto px-4 md:px-6 py-8 md:py-16">
      <PageReveal className="flex flex-col gap-8 md:gap-10">
        <section className="flex flex-col gap-1.5 md:gap-2">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Projetos
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Aplicações web, APIs e ferramentas construídas com foco em
            performance, tipagem forte e código limpo.
          </p>
        </section>
        <ProjectsFilter projects={projects} />
      </PageReveal>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
} from "lucide-react";
import { getNextProject, getProjectBySlug, projects } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageReveal } from "@/components/ui/PageReveal";
import { SafeImage } from "@/components/ui/SafeImage";

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.fullDescription };
}

const navLink =
  "group inline-flex items-center gap-1.5 md:gap-2 font-mono text-mono-sm transition-colors duration-150";

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const next = getNextProject(slug);

  const specs: [string, string, string?][] = [
    ["Ano", project.specs.year, "tabular-nums"],
    ["Status", project.specs.status, "text-primary"],
    ["Categoria", project.specs.category],
    ["Licença", project.specs.license],
  ];

  return (
    <main className="flex-1 w-full max-w-[1024px] mx-auto px-4 md:px-6 py-8 md:py-16">
      <PageReveal className="flex flex-col gap-8 md:gap-10">
        <div>
          <Link
            href="/projetos"
            className={`${navLink} text-on-surface-variant hover:text-primary`}
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Voltar para projetos</span>
          </Link>
        </div>

        <section className="flex flex-col gap-4 md:gap-5">
          <div className="flex flex-col gap-1.5 md:gap-2">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {project.title}
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {project.fullDescription}
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-2">
            {project.tags.map((t) => (
              <li key={t}>
                <Badge>{t}</Badge>
              </li>
            ))}
          </ul>

          <div className="w-full flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
            {project.demoUrl && (
              <ButtonLink href={project.demoUrl}>
                <ExternalLink className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Ver Demo</span>
              </ButtonLink>
            )}
            <ButtonLink href={project.codeUrl} variant="secondary" external>
              <Code2 className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Ver Código</span>
            </ButtonLink>
          </div>
        </section>

        <section aria-label="Pré-visualização do projeto">
          {project.previewImage ? (
            <div className="overflow-hidden rounded-md border border-outline-variant bg-surface-low">
              <SafeImage
                src={project.previewImage}
                alt={`Pré-visualização da interface do projeto ${project.title}`}
                width={1280}
                height={720}
                priority
                fallbackTitle={project.title}
                className="w-full aspect-video object-cover block"
              />
            </div>
          ) : (
            <div className="p-6 md:p-8 rounded-md border border-outline-variant bg-surface-low flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-primary">
                {project.specs.category} • {project.specs.year}
              </span>
              <p className="font-title text-title-lg text-on-surface">
                {project.title}
              </p>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                {project.shortDescription}
              </p>
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-8 flex flex-col gap-6 order-2 md:order-1">
            <div className="flex flex-col gap-2 md:gap-2.5">
              <h2 className="font-headline text-headline-md text-on-surface">
                Visão geral
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
                {project.overview}
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <h2 className="font-headline text-headline-md text-on-surface">
                Principais funcionalidades
              </h2>
              <ul className="flex flex-col gap-2.5 font-body text-body-md text-on-surface-variant">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 md:gap-2.5">
                    <CheckCircle2
                      className="w-[18px] h-[18px] text-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="md:col-span-4 p-5 md:p-6 rounded-md bg-surface-low border border-outline-variant flex flex-col gap-3 md:gap-4 order-1 md:order-2">
            <h2 className="font-title text-title-md text-on-surface">
              Ficha técnica
            </h2>
            <dl className="flex flex-col gap-2.5 md:gap-3 divide-y divide-outline-variant">
              {specs.map(([label, value, extra], i) => (
                <div
                  key={label}
                  className={`flex items-center justify-between gap-4 ${i === 0 ? "pt-1" : "pt-2.5 md:pt-3"}`}
                >
                  <dt className="font-mono text-mono-sm text-on-surface-variant">
                    {label}
                  </dt>
                  <dd className={`font-mono text-mono-sm text-on-surface ${extra ?? ""}`}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </section>

        <nav
          aria-label="Navegação entre projetos"
          className="pt-6 md:pt-8 border-t border-outline-variant flex items-center justify-between gap-4"
        >
          <Link
            href="/projetos"
            className={`${navLink} text-on-surface-variant hover:text-on-surface`}
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Todos os projetos</span>
            <span className="sm:hidden">Todos</span>
          </Link>
          <Link
            href={`/projetos/${next.slug}`}
            className={`${navLink} text-on-surface hover:text-primary`}
          >
            <span>Próximo: {next.title}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </PageReveal>
    </main>
  );
}

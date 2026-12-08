import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAllPostSlugs, getNextPost, getPostBySlug } from "@/lib/mdx/posts";
import { mdxComponents } from "@/components/mdx";
import { Badge } from "@/components/ui/Badge";
import { PageReveal } from "@/components/ui/PageReveal";

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const { title, lead, date, tags } = post.meta;
  return {
    title,
    description: lead,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title,
      description: lead,
      publishedTime: date,
      tags,
    },
  };
}

const navLink =
  "group inline-flex items-center gap-1.5 md:gap-2 font-mono text-mono-sm transition-colors duration-150";

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const { meta } = post;
  const next = getNextPost(slug);

  return (
    <main className="flex-1 w-full max-w-[1024px] mx-auto px-4 md:px-6 py-8 md:py-16">
      <PageReveal>
        <article className="max-w-[720px] mx-auto flex flex-col gap-6 md:gap-8">
          <div>
            <Link
              href="/blog"
              className={`${navLink} text-on-surface-variant hover:text-primary`}
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Voltar para o blog</span>
            </Link>
          </div>

          <header className="flex flex-col gap-3 md:gap-4 pb-6 md:pb-8 border-b border-outline-variant">
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
              <time
                dateTime={meta.date}
                className="font-mono text-mono-sm tabular-nums text-on-surface-variant"
              >
                {meta.dateFormatted} • {meta.readTime}
              </time>
              <ul className="flex flex-wrap items-center gap-2">
                {meta.tags.map((t) => (
                  <li key={t}>
                    <Badge>{t}</Badge>
                  </li>
                ))}
              </ul>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {meta.title}
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              {meta.lead}
            </p>
          </header>

          <div className="flex flex-col gap-5 md:gap-6">
            <MDXRemote source={post.content} components={mdxComponents} />
          </div>

          <nav
            aria-label="Navegação entre artigos"
            className="pt-6 md:pt-8 mt-2 md:mt-4 border-t border-outline-variant flex items-center justify-between gap-4"
          >
            <Link
              href="/blog"
              className={`${navLink} text-on-surface-variant hover:text-on-surface`}
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Todos os artigos</span>
              <span className="sm:hidden">Todos</span>
            </Link>
            {next && (
              <Link
                href={`/blog/${next.slug}`}
                className={`${navLink} text-on-surface hover:text-primary text-right`}
              >
                <span className="line-clamp-1">Próximo: {next.title}</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            )}
          </nav>
        </article>
      </PageReveal>
    </main>
  );
}

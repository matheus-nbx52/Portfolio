import { Hero, SectionLink } from "@/components/features/about/Hero";
import { ProjectCard } from "@/components/features/projects/ProjectCard";
import { PostList } from "@/components/features/blog/PostList";
import { PageReveal } from "@/components/ui/PageReveal";
import { projects } from "@/data/projects";
import { getAllPosts } from "@/lib/mdx/posts";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);
  const posts = getAllPosts().slice(0, 3);

  return (
    <main className="w-full max-w-[1024px] mx-auto px-4 md:px-6 py-8 md:py-16">
      <PageReveal className="flex flex-col gap-12 md:gap-20">
        <Hero />

        <section id="projetos" aria-labelledby="featured-title" className="flex flex-col gap-4 md:gap-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="featured-title" className="font-headline text-headline-md text-on-surface">
              Projetos em destaque
            </h2>
            <SectionLink href="/projetos">Ver todos</SectionLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-stretch">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} headingLevel="h3" />
            ))}
          </div>
        </section>

        <section id="blog" aria-labelledby="posts-title" className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="posts-title" className="font-headline text-headline-md md:text-headline-lg text-on-surface">
              Últimas publicações
            </h2>
            <SectionLink href="/blog">Ver todos</SectionLink>
          </div>
          <PostList posts={posts} headingLevel="h3" />
        </section>
      </PageReveal>
    </main>
  );
}

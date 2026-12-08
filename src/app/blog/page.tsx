import type { Metadata } from "next";
import { PostList } from "@/components/features/blog/PostList";
import { PageReveal } from "@/components/ui/PageReveal";
import { getAllPosts } from "@/lib/mdx/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artigos técnicos sobre arquitetura web, TypeScript, Next.js e desenvolvimento Full Stack.",
};

export default function BlogPage() {
  return (
    <main className="flex-1 w-full max-w-[1024px] mx-auto px-4 md:px-6 py-8 md:py-16">
      <PageReveal className="flex flex-col gap-8 md:gap-10">
        <section className="flex flex-col gap-1.5 md:gap-2">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Blog
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Artigos técnicos sobre arquitetura web, TypeScript, Next.js e
            desenvolvimento Full Stack.
          </p>
        </section>
        <section aria-label="Publicações">
          <PostList posts={getAllPosts()} />
        </section>
      </PageReveal>
    </main>
  );
}

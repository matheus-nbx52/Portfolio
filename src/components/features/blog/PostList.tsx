import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PostMeta } from "@/types";

export function PostList({
  posts,
  headingLevel = "h2",
}: {
  posts: PostMeta[];
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  if (posts.length === 0) {
    return <p className="text-on-surface-variant">Nenhum artigo publicado.</p>;
  }

  return (
    <div className="divide-y divide-outline-variant border-t border-b border-outline-variant">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="group py-5 md:py-6 flex items-center justify-between gap-4 md:gap-6"
        >
          <article className="flex flex-col gap-1 md:gap-1.5">
            <time
              dateTime={post.date}
              className="font-mono text-mono-sm tabular-nums text-on-surface-variant"
            >
              {post.dateFormatted} • {post.readTime}
            </time>
            <Heading className="font-title text-title-md md:text-title-lg text-on-surface group-hover:text-primary transition-colors duration-150">
              {post.title}
            </Heading>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              {post.description}
            </p>
          </article>
          <ArrowRight
            className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-transform duration-150 group-hover:translate-x-1 shrink-0"
            aria-hidden="true"
          />
        </Link>
      ))}
    </div>
  );
}

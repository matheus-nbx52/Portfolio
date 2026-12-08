import { isValidElement, type ComponentProps, type ReactNode } from "react";
import { CopyCodeBlock } from "./CopyCodeBlock";

function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (isValidElement(node)) {
    return extractText((node.props as { children?: ReactNode }).children);
  }
  return "";
}

function CodeBlock({
  filename,
  children,
}: {
  filename?: string;
  children?: ReactNode;
}) {
  return (
    <CopyCodeBlock
      filename={filename}
      code={extractText(children).replace(/\n$/, "")}
    />
  );
}

function Callout({
  type = "info",
  children,
}: {
  type?: "info" | "warning";
  children: ReactNode;
}) {
  return (
    <aside
      role="note"
      className={`rounded-md border-l-4 p-4 text-body-md text-on-surface ${
        type === "warning"
          ? "border-yellow-500 bg-yellow-500/10"
          : "border-emerald-accent bg-primary-container/40"
      }`}
    >
      {children}
    </aside>
  );
}

export const mdxComponents = {
  CodeBlock,
  Callout,
  h2: (p: ComponentProps<"h2">) => (
    <h2
      {...p}
      className="font-headline text-headline-md text-on-surface mt-2"
    />
  ),
  h3: (p: ComponentProps<"h3">) => (
    <h3 {...p} className="font-title text-title-lg text-on-surface" />
  ),
  p: (p: ComponentProps<"p">) => (
    <p
      {...p}
      className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty"
    />
  ),
  ul: (p: ComponentProps<"ul">) => (
    <ul
      {...p}
      className="list-disc pl-5 flex flex-col gap-1.5 text-body-md md:text-body-lg text-on-surface-variant"
    />
  ),
  ol: (p: ComponentProps<"ol">) => (
    <ol
      {...p}
      className="list-decimal pl-5 flex flex-col gap-1.5 text-body-md md:text-body-lg text-on-surface-variant"
    />
  ),
  a: (p: ComponentProps<"a">) => (
    <a
      {...p}
      className="text-primary underline underline-offset-2 hover:opacity-80"
    />
  ),
  code: (p: ComponentProps<"code">) => (
    <code
      {...p}
      className="font-mono text-mono-sm bg-surface px-1.5 py-0.5 rounded"
    />
  ),
  pre: ({ children }: ComponentProps<"pre">) => (
    <CopyCodeBlock code={extractText(children).replace(/\n$/, "")} />
  ),
};

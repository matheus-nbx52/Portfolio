import Link from "next/link";

const base =
  "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded font-label text-label-lg transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-accent whitespace-nowrap shrink-0";

const variants = {
  primary: "bg-primary text-on-primary hover:opacity-90",
  secondary:
    "bg-surface-low text-on-surface border border-outline-variant hover:bg-surface",
};

export function buttonClass(variant: keyof typeof variants = "primary") {
  return `${base} ${variants[variant]}`;
}

export function ButtonLink({
  href,
  variant = "primary",
  external = false,
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  external?: boolean;
  children: React.ReactNode;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass(variant)}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant)}>
      {children}
    </Link>
  );
}

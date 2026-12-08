import Link from "next/link";
import { profile } from "@/data/profile";

const linkClass =
  "font-mono text-mono-sm text-on-surface-variant hover:text-on-surface transition-colors duration-150";

export function Footer() {
  return (
    <footer className="border-t border-outline-variant">
      <div className="max-w-[1024px] mx-auto px-4 md:px-6 py-6 sm:py-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-3 sm:gap-4">
        <p className="font-mono text-mono-sm text-on-surface-variant">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex items-center gap-6">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {s.label}
            </a>
          ))}
          <Link href="/contato" className={linkClass}>
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}

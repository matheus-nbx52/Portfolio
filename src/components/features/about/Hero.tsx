import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { profile } from "@/data/profile";
import { SafeImage } from "@/components/ui/SafeImage";
import { ButtonLink } from "@/components/ui/ButtonLink";

const socialClass =
  "inline-flex items-center justify-center w-10 h-10 rounded bg-surface-low text-on-surface-variant border border-outline-variant hover:text-on-surface transition-colors duration-150";

export function AvailabilityBadge() {
  return (
    <span
      role="status"
      className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/60 border border-emerald-accent/30 text-on-primary-container font-mono text-mono-sm"
    >
      <span
        className="w-2 h-2 rounded-full bg-emerald-accent shadow-[0_0_8px_#10B981]"
        aria-hidden="true"
      />
      <span>Disponível para novos projetos</span>
    </span>
  );
}

function Portrait({ width, height }: { width: number; height: number }) {
  return (
    <div className="relative w-full">
      <div
        className="absolute -inset-3 rounded-xl bg-gradient-to-tr from-emerald-accent/20 via-cyan-accent/15 to-transparent blur-2xl opacity-80 pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-xl border border-outline-variant bg-surface-low">
        <SafeImage
          src={profile.portraitUrl}
          alt={`Retrato de ${profile.name}, ${profile.role}`}
          width={width}
          height={height}
          priority
          fallbackTitle={`${profile.name} — ${profile.role}`}
          className="w-full aspect-[3/4] object-cover object-top block"
        />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-center"
    >
      <div className="md:col-span-7 flex flex-col items-start gap-4 md:gap-6">
        <AvailabilityBadge />

        <div className="flex flex-col gap-1 md:gap-2">
          <h1
            id="hero-title"
            className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
          >
            {profile.name}
          </h1>
          <p className="font-headline text-headline-md md:text-headline-lg text-on-surface-variant">
            {profile.role}
          </p>
        </div>

        <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
          {profile.summary}
        </p>

        <ul
          className="flex flex-wrap items-center gap-2"
          aria-label="Tecnologias principais"
        >
          {profile.stack.map((t) => (
            <li
              key={t.name}
              className="inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1 rounded-full bg-surface-low border border-outline-variant text-on-surface-variant font-mono text-mono-sm"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  t.dot === "cyan" ? "bg-cyan-accent" : "bg-emerald-accent"
                }`}
                aria-hidden="true"
              />
              {t.name}
            </li>
          ))}
        </ul>

        <div className="md:hidden w-full max-w-[280px] mx-auto my-2">
          <Portrait width={560} height={746} />
        </div>

        <div className="w-full flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
          <ButtonLink href="/projetos">Ver projetos</ButtonLink>
          <ButtonLink href="/contato" variant="secondary">
            Entrar em contato
          </ButtonLink>
          <div className="hidden md:flex items-center gap-2 pl-1">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} de ${profile.name}`}
                className={socialClass}
              >
                <SocialIcon name={s.label} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="hidden md:flex md:col-span-5 justify-end">
        <div className="w-full max-w-[340px]">
          <Portrait width={680} height={906} />
        </div>
      </div>
    </section>
  );
}

export function SectionLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1 md:gap-1.5 font-mono text-mono-sm md:text-mono-md text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
    >
      <span>{children}</span>
      <ArrowRight
        className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform duration-150 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}

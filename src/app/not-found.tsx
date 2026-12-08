import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <main className="flex-1 w-full max-w-[1024px] mx-auto px-4 md:px-6 py-16 flex flex-col items-start gap-4">
      <p className="font-mono text-mono-sm text-primary">404</p>
      <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
        Página não encontrada
      </h1>
      <p className="text-body-lg text-on-surface-variant">
        O endereço acessado não existe ou foi movido.
      </p>
      <ButtonLink href="/">Voltar ao início</ButtonLink>
    </main>
  );
}

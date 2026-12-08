import type { Metadata } from "next";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { PageReveal } from "@/components/ui/PageReveal";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato para discutir projetos web, arquitetura Full Stack ou novas oportunidades.",
};

export default function ContatoPage() {
  return (
    <main className="flex-1 w-full max-w-[1024px] mx-auto px-4 md:px-6 py-8 md:py-16">
      <PageReveal>
        <ContactForm />
      </PageReveal>
    </main>
  );
}

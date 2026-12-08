"use client";

import { useActionState, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { sendContact } from "@/server/actions/contact.actions";
import { profile } from "@/data/profile";
import type { ActionResponse } from "@/types";
import { AvailabilityBadge } from "@/components/features/about/Hero";

const fieldClass =
  "w-full px-3.5 py-2.5 rounded bg-background border border-outline-variant text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:outline-none focus:border-emerald-accent focus:ring-1 focus:ring-emerald-accent transition-colors duration-150";
const labelClass = "font-label text-label-lg text-on-surface";

function FieldError({ id, messages }: { id: string; messages?: string[] }) {
  if (!messages?.length) return null;
  return (
    <p id={id} role="alert" className="text-body-md text-red-600 dark:text-red-400">
      {messages[0]}
    </p>
  );
}

function Form({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState<ActionResponse | null, FormData>(
    sendContact,
    null,
  );

  if (state?.success) {
    return (
      <div className="flex flex-col items-start gap-3 md:gap-4 py-2 md:py-4">
        <div
          role="status"
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/60 border border-emerald-accent/30 text-on-primary-container font-mono text-mono-sm"
        >
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          <span>Mensagem enviada</span>
        </div>
        <h2 className="font-title text-title-lg text-on-surface">
          Obrigado pelo contato!
        </h2>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          Sua mensagem foi recebida e responderei em breve para o email informado.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 rounded bg-surface text-on-surface border border-outline-variant font-label text-label-lg hover:border-emerald-accent/50 transition-colors duration-150 cursor-pointer"
        >
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  const errors = state && !state.success ? state.fieldErrors : undefined;

  return (
    <form action={action} className="flex flex-col gap-4 md:gap-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="nome" className={labelClass}>
            Nome
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Seu nome"
            aria-invalid={!!errors?.nome}
            aria-describedby={errors?.nome ? "nome-erro" : undefined}
            className={fieldClass}
          />
          <FieldError id="nome-erro" messages={errors?.nome} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="voce@exemplo.com"
            aria-invalid={!!errors?.email}
            aria-describedby={errors?.email ? "email-erro" : undefined}
            className={fieldClass}
          />
          <FieldError id="email-erro" messages={errors?.email} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="assunto" className={labelClass}>
          Assunto
        </label>
        <input
          id="assunto"
          name="assunto"
          type="text"
          required
          maxLength={150}
          placeholder="Sobre o que você gostaria de conversar?"
          aria-invalid={!!errors?.assunto}
          aria-describedby={errors?.assunto ? "assunto-erro" : undefined}
          className={fieldClass}
        />
        <FieldError id="assunto-erro" messages={errors?.assunto} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="mensagem" className={labelClass}>
          Mensagem
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={5}
          required
          maxLength={2000}
          placeholder="Descreva seu projeto, prazo ou dúvida..."
          aria-invalid={!!errors?.mensagem}
          aria-describedby={errors?.mensagem ? "mensagem-erro" : undefined}
          className={`${fieldClass} resize-y`}
        />
        <FieldError id="mensagem-erro" messages={errors?.mensagem} />
      </div>

      {/* Honeypot: invisível para usuários e leitores de tela */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Não preencha este campo</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state && !state.success && !errors && (
        <p role="alert" className="text-body-md text-red-600 dark:text-red-400">
          {state.message}
        </p>
      )}

      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-1">
        <span className="text-center sm:text-left font-mono text-mono-sm text-on-surface-variant">
          Resposta em até 24h úteis
        </span>
        <button
          type="submit"
          disabled={pending}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg transition-opacity duration-150 hover:opacity-90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-accent whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Send className="w-[18px] h-[18px]" aria-hidden="true" />
          <span>{pending ? "Enviando..." : "Enviar mensagem"}</span>
        </button>
      </div>
    </form>
  );
}

export function ContactForm() {
  const [copied, setCopied] = useState(false);
  const [formKey, setFormKey] = useState(0);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard indisponível: ignora.
    }
  }

  const socialClass =
    "inline-flex items-center gap-1.5 font-mono text-mono-sm text-on-surface-variant hover:text-on-surface transition-colors duration-150";

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
      <section className="md:col-span-5 flex flex-col items-start gap-4 md:gap-6">
        <AvailabilityBadge />
        <div className="flex flex-col gap-1.5 md:gap-2">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Contato
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Tem um projeto em mente ou quer conversar sobre uma oportunidade?
            Envie um email pelo formulário ao lado.
          </p>
        </div>

        <div className="w-full flex flex-col gap-3 pt-2 border-t border-outline-variant">
          <div className="flex items-center justify-between gap-2 md:gap-3 py-1 md:py-2">
            <div className="flex items-center gap-2 md:gap-2.5 min-w-0">
              <Mail className="w-[18px] h-[18px] text-primary shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-mono-sm md:text-mono-md text-on-surface hover:text-primary transition-colors duration-150 truncate"
              >
                {profile.email}
              </a>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copiar endereço de email"
              className="inline-flex items-center gap-1 md:gap-1.5 px-2.5 py-1 rounded bg-surface-low border border-outline-variant font-mono text-mono-sm text-on-surface-variant hover:text-on-surface hover:border-emerald-accent/50 transition-colors duration-150 shrink-0 cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-accent" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copied ? "Copiado!" : "Copiar"}</span>
            </button>
          </div>

          <div className="hidden md:flex items-center gap-4 pt-1">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className={socialClass}
              >
                <SocialIcon name={s.label} />
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="md:col-span-7" aria-label="Formulário de contato">
        <div className="p-5 md:p-8 rounded-md bg-surface-low border border-outline-variant">
          <Form key={formKey} onReset={() => setFormKey((k) => k + 1)} />
        </div>
      </section>
    </div>
  );
}

"use server";

import { headers } from "next/headers";
import { contactSchema } from "@/lib/validations/contact.schema";
import type { ActionResponse } from "@/types";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 3;
const hits = new Map<string, number[]>();

// Rate limit em memória: suficiente como proteção básica (por instância).
function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export async function sendContact(
  _prev: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return {
      success: false,
      message: "Muitas tentativas. Tente novamente em instantes.",
    };
  }

  const raw = Object.fromEntries(formData);

  // Honeypot preenchido: finge sucesso sem processar.
  if (typeof raw.website === "string" && raw.website.length > 0) {
    return { success: true, message: "Mensagem enviada." };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: "Verifique os campos destacados.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  // TODO: enviar e-mail (ex.: Resend) usando `env` e `parsed.data`.
  return { success: true, message: "Mensagem enviada." };
}

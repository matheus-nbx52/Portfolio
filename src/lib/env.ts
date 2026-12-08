import { z } from "zod";

const blank = (v: string | undefined) => (v === "" ? undefined : v);

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  RESEND_API_KEY: z.string().min(1).optional(),
  CONTACT_TO_EMAIL: z.string().email().optional(),
  CONTACT_FROM_EMAIL: z.string().email().optional(),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_SITE_URL: blank(process.env.NEXT_PUBLIC_SITE_URL),
  RESEND_API_KEY: blank(process.env.RESEND_API_KEY),
  CONTACT_TO_EMAIL: blank(process.env.CONTACT_TO_EMAIL),
  CONTACT_FROM_EMAIL: blank(process.env.CONTACT_FROM_EMAIL),
});

if (!parsed.success) {
  throw new Error(
    `Variáveis de ambiente inválidas: ${JSON.stringify(parsed.error.flatten().fieldErrors)}`,
  );
}

export const env = parsed.data;

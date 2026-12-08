import { z } from "zod";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data deve ser YYYY-MM-DD");

export const postFrontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1).max(300),
  lead: z.string().min(1).max(400),
  date: z.union([
    z.date().transform((d) => d.toISOString().slice(0, 10)),
    isoDate,
  ]),
  tags: z.array(z.string()).default([]),
});

export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>;

export const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug inválido");

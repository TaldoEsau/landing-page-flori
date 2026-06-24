import { z } from "zod";

/**
 * Schema do envio de contato — reutilizado no cliente (react-hook-form) e no
 * servidor (Route Handler). FR-011/012/028.
 */
export const contactSubmissionSchema = z
  .object({
    name: z.string().trim().min(2, "Informe seu nome").max(80),
    email: z
      .string()
      .trim()
      .email("E-mail inválido")
      .optional()
      .or(z.literal("")),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[1-9][\d\s()-]{7,16}$/, "Telefone inválido")
      .optional()
      .or(z.literal("")),
    message: z.string().trim().min(10, "Conte um pouco mais (mín. 10 caracteres)").max(2000),
    interestId: z.string().optional(),
    // Consentimento LGPD obrigatório (FR-028).
    consent: z.literal(true, {
      errorMap: () => ({ message: "É necessário aceitar a política de privacidade" }),
    }),
    // Defesas anti-spam (FR-015) — nunca exibidas ao usuário.
    _hp: z.string().max(0).optional().or(z.literal("")),
    _t: z.number().optional(),
    turnstileToken: z.string().optional(),
  })
  .refine((d) => Boolean(d.email && d.email.length) || Boolean(d.phone && d.phone.length), {
    message: "Informe um e-mail ou telefone para contato",
    path: ["email"],
  });

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;

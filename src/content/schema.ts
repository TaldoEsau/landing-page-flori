import { z } from "zod";

/**
 * Contrato de conteúdo do site (FR-001).
 * Toda a landing page é renderizada a partir de um objeto que satisfaz
 * `siteContentSchema`. Trocar de cliente = trocar o objeto em
 * `src/content/site.config.ts` — sem editar layout (FR-002).
 */

export const occasionEnum = z.enum([
  "casamento",
  "aniversario",
  "condolencias",
  "datas",
  "corporativo",
  "assinatura",
  "outro",
]);
export type Occasion = z.infer<typeof occasionEnum>;

export const OCCASION_LABELS: Record<Occasion, string> = {
  casamento: "Casamentos",
  aniversario: "Aniversários",
  condolencias: "Condolências",
  datas: "Datas comemorativas",
  corporativo: "Eventos corporativos",
  assinatura: "Assinatura & entrega recorrente",
  outro: "Outros",
};

const hexColor = z
  .string()
  .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Cor deve ser hex, ex.: #4C6A4F");

const e164 = z
  .string()
  .regex(/^\+?[1-9]\d{7,14}$/, "Telefone deve estar em formato internacional (E.164)");

// Imagem: alt obrigatório por acessibilidade (FR-025).
export const imageRefSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1, "alt é obrigatório (acessibilidade)"),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
});
export type ImageRef = z.infer<typeof imageRefSchema>;

export const businessProfileSchema = z.object({
  name: z.string().min(1).max(60),
  tagline: z.string().min(1).max(120),
  description: z.string().min(1),
  logo: imageRefSchema,
  foundedYear: z.number().int().min(1900).max(new Date().getFullYear()).optional(),
  socialProof: z.string().optional(),
});

export const ownerSchema = z.object({
  name: z.string().min(1),
  role: z.string().optional(),
  bio: z.string().min(1),
  photos: z.array(imageRefSchema).min(1, "Inclua ao menos uma foto do dono (FR-019)"),
});

const fontDisplayEnum = z.enum(["fraunces", "cormorant", "playfair"]);
const fontBodyEnum = z.enum(["inter", "geist", "nunito"]);

export const themeSchema = z.object({
  primary: hexColor,
  secondary: hexColor.optional(),
  accent: hexColor.optional(),
  neutralDark: hexColor.optional(),
  neutralLight: hexColor.optional(),
  fontDisplay: fontDisplayEnum.optional(),
  fontBody: fontBodyEnum.optional(),
});
export type Theme = z.infer<typeof themeSchema>;

export const socialLinkSchema = z.object({
  platform: z.enum(["instagram", "facebook", "tiktok", "youtube", "pinterest", "whatsapp", "other"]),
  url: z.string().url(),
  label: z.string().optional(),
});

export const contactChannelsSchema = z.object({
  whatsapp: e164,
  whatsappDefaultMessage: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  socials: z.array(socialLinkSchema).optional(),
});

const intervalSchema = z
  .object({
    open: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use HH:MM"),
    close: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use HH:MM"),
  })
  .refine((i) => i.open < i.close, { message: "open deve ser antes de close" });

const dayHoursSchema = z.object({
  // 0 = domingo ... 6 = sábado
  weekday: z.number().int().min(0).max(6),
  intervals: z.array(intervalSchema), // vazio = fechado
});

export const businessHoursSchema = z.object({
  timezone: z.string().default("America/Sao_Paulo"),
  weekly: z.array(dayHoursSchema).length(7, "Defina os 7 dias da semana"),
  exceptions: z
    .array(
      z.object({
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD"),
        closed: z.boolean().optional(),
        intervals: z.array(intervalSchema).optional(),
        note: z.string().optional(),
      }),
    )
    .optional(),
});
export type BusinessHours = z.infer<typeof businessHoursSchema>;

export const locationSchema = z.object({
  addressLine: z.string().min(1),
  city: z.string().min(1),
  state: z.string().min(1),
  postalCode: z.string().optional(),
  coordinates: z.object({ lat: z.number(), lng: z.number() }).optional(),
  mapZoom: z.number().int().min(1).max(20).optional(),
  hours: businessHoursSchema,
  directionsNote: z.string().optional(),
});
export type Location = z.infer<typeof locationSchema>;

const lucideIcon = z.string(); // nome de ícone lucide-react (sem emoji)

export const serviceOfferingSchema = z.object({
  id: z.string().min(1),
  occasion: occasionEnum,
  title: z.string().min(1),
  description: z.string().min(1),
  image: imageRefSchema.optional(),
  icon: lucideIcon.optional(),
});

export const portfolioItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional(),
  images: z.array(imageRefSchema).min(1),
  category: occasionEnum,
  priceFrom: z.number().nonnegative().optional(),
  featured: z.boolean().optional(),
});
export type PortfolioItem = z.infer<typeof portfolioItemSchema>;

export const testimonialSchema = z.object({
  author: z.string().min(1),
  quote: z.string().min(1),
  rating: z.number().int().min(1).max(5).optional(),
  avatar: imageRefSchema.optional(),
  occasion: z.string().optional(),
});

export const aboutContentSchema = z.object({
  headline: z.string().min(1),
  body: z.string().min(1),
  highlights: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  image: imageRefSchema.optional(),
});

export const privacyContentSchema = z.object({
  controllerName: z.string().min(1),
  controllerContact: z.string().email(),
  policyBody: z.string().min(1),
  consentLabel: z.string().optional(),
  lastUpdated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export const seoMetaSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  ogImage: imageRefSchema.optional(),
  canonicalUrl: z.string().url().optional(),
});

const uniqueIds = (label: string) => (items: { id: string }[]) => {
  const ids = items.map((i) => i.id);
  return new Set(ids).size === ids.length;
};

export const siteContentSchema = z
  .object({
    business: businessProfileSchema,
    owner: ownerSchema,
    theme: themeSchema,
    contact: contactChannelsSchema,
    location: locationSchema,
    services: z.array(serviceOfferingSchema).min(1).refine(uniqueIds("services"), {
      message: "services[].id deve ser único",
    }),
    portfolio: z.array(portfolioItemSchema).min(1).refine(uniqueIds("portfolio"), {
      message: "portfolio[].id deve ser único",
    }),
    testimonials: z.array(testimonialSchema).optional(),
    about: aboutContentSchema.optional(),
    seo: seoMetaSchema.optional(),
    privacy: privacyContentSchema,
  })
  .strict();

export type SiteContent = z.infer<typeof siteContentSchema>;

/** Valida e retorna o conteúdo tipado; lança com caminho do campo se inválido. */
export function parseSiteContent(raw: unknown): SiteContent {
  return siteContentSchema.parse(raw);
}

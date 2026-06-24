import { describe, it, expect } from "vitest";
import { siteContentSchema } from "@/content/schema";
import { demoContent } from "@/content/demo";

describe("siteContentSchema", () => {
  it("valida o conteúdo de demonstração (FR-027)", () => {
    expect(() => siteContentSchema.parse(demoContent)).not.toThrow();
  });

  it("rejeita quando falta um campo obrigatório", () => {
    const broken = structuredClone(demoContent) as Record<string, unknown>;
    delete broken.contact;
    const result = siteContentSchema.safeParse(broken);
    expect(result.success).toBe(false);
  });

  it("rejeita WhatsApp fora do formato E.164", () => {
    const broken = structuredClone(demoContent);
    broken.contact.whatsapp = "abc123";
    expect(siteContentSchema.safeParse(broken).success).toBe(false);
  });

  it("rejeita ids de portfólio duplicados", () => {
    const broken = structuredClone(demoContent);
    broken.portfolio[1].id = broken.portfolio[0].id;
    expect(siteContentSchema.safeParse(broken).success).toBe(false);
  });

  it("exige alt em imagens (acessibilidade — FR-025)", () => {
    const broken = structuredClone(demoContent);
    broken.business.logo.alt = "";
    expect(siteContentSchema.safeParse(broken).success).toBe(false);
  });
});

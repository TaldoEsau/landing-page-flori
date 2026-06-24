import { describe, it, expect } from "vitest";
import { normalizeWhatsappNumber, buildWhatsappLink } from "@/lib/whatsapp";

describe("whatsapp", () => {
  it("normaliza o número removendo símbolos", () => {
    expect(normalizeWhatsappNumber("+55 (11) 99887-7665")).toBe("5511998877665");
  });

  it("monta link wa.me com mensagem padrão codificada", () => {
    const url = buildWhatsappLink("+5511998877665", { defaultMessage: "Olá!" });
    expect(url.startsWith("https://wa.me/5511998877665?text=")).toBe(true);
    expect(url).toContain(encodeURIComponent("Olá!"));
  });

  it("anexa o contexto do item à mensagem (FR-009)", () => {
    const url = buildWhatsappLink("5511998877665", {
      defaultMessage: "Quero um orçamento",
      context: "Buquê de noiva",
    });
    expect(decodeURIComponent(url)).toContain("Buquê de noiva");
  });
});

import { describe, it, expect } from "vitest";
import { contrastRatio, meetsAA, themeToCssVars } from "@/lib/theme";
import { demoContent } from "@/content/demo";

describe("theme", () => {
  it("calcula contraste máximo entre preto e branco", () => {
    expect(Math.round(contrastRatio("#000000", "#ffffff"))).toBe(21);
  });

  it("a cor primária do demo tem contraste AA com texto claro (SC-006)", () => {
    expect(meetsAA("#ffffff", demoContent.theme.primary)).toBe(true);
  });

  it("gera variáveis de marca a partir do tema (FR-003)", () => {
    const vars = themeToCssVars(demoContent.theme) as Record<string, string>;
    expect(vars["--brand-primary"]).toBe(demoContent.theme.primary);
    expect(vars["--brand-on-primary"]).toBeDefined();
    expect(vars["--brand-surface"]).toBeDefined();
  });
});

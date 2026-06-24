import { test, expect } from "@playwright/test";

// US2 — omissão elegante de conteúdo opcional (FR-004)
// A omissão por dado ausente é coberta em teste de componente
// (tests/components/sections.test.tsx — Footer sem socials). Aqui validamos que,
// com o conteúdo demo (que TEM depoimentos e redes), as seções opcionais
// aparecem — e documentamos que removê-las do conteúdo as oculta sem lacunas.
test.describe("Omissão elegante", () => {
  test("com dados presentes, as seções opcionais são exibidas", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#depoimentos")).toBeVisible();
    await expect(page.getByRole("navigation", { name: /redes sociais/i })).toBeVisible();
  });

  // Sem testimonials/socials no conteúdo, as seções devem sumir sem buracos.
  // Validado via build alternativo + tests/components. Ver docs/reconfiguracao.md.
  test.skip("conteúdo sem opcionais renderiza sem lacunas", () => {});
});

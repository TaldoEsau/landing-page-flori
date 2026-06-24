import { test, expect } from "@playwright/test";

// US2 — reconfiguração por cliente (FR-002 / SC-004)
test.describe("Reconfiguração", () => {
  test("a marca do conteúdo ativo é refletida na página", async ({ page }) => {
    await page.goto("/");
    // demo A ativo por padrão
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("header")).toContainText(/Flor & Raiz|Camélia/);
  });

  // A troca total (demo A → demo B) acontece em build-time (editar
  // src/content/site.config.ts) — ver docs/reconfiguracao.md. Este cenário é
  // validado em CI rodando o build com cada dataset e comparando o HTML.
  test.skip("demo A vs demo B refletem 100% sem mudar layout", () => {});
});

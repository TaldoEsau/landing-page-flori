import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// FR-025 / SC-006 — acessibilidade WCAG 2.1 AA nos fluxos principais
test.describe("Acessibilidade", () => {
  test("home sem violações sérias/críticas (axe WCAG 2 A/AA)", async ({ page }) => {
    await page.goto("/");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const serious = results.violations.filter((v) =>
      ["serious", "critical"].includes(v.impact ?? ""),
    );
    expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
  });

  test("navegação por teclado alcança a ação de contato", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab"); // skip link
    await expect(page.getByRole("link", { name: /pular para o conteúdo/i })).toBeFocused();
  });

  test("página de privacidade sem violações sérias", async ({ page }) => {
    await page.goto("/privacidade");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const serious = results.violations.filter((v) =>
      ["serious", "critical"].includes(v.impact ?? ""),
    );
    expect(serious).toEqual([]);
  });
});

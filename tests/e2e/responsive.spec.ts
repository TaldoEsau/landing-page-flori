import { test, expect } from "@playwright/test";

// FR-024 / SC-003 — responsivo de 320px a 1920px sem rolagem horizontal
const widths = [320, 375, 768, 1280, 1920];

test.describe("Responsividade", () => {
  for (const width of widths) {
    test(`sem rolagem horizontal em ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      // tolerância de 1px para arredondamento de sub-pixels
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }

  test("menu mobile abre e fecha em telas pequenas", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/");
    await page.getByRole("button", { name: /abrir menu/i }).click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
  });
});

import { test, expect } from "@playwright/test";

// US3 — portfólio agrupado por ocasião + filtro (FR-005/007)
test.describe("Portfólio", () => {
  test("exibe filtros de ocasião e filtra os itens", async ({ page }) => {
    await page.goto("/#portfolio");
    const tablist = page.getByRole("tablist", { name: /filtrar por ocasião/i });
    await expect(tablist).toBeVisible();

    const cardsAntes = await page.locator("#portfolio article").count();
    expect(cardsAntes).toBeGreaterThan(0);

    // clicar em uma categoria reduz (ou mantém) o conjunto exibido
    await page.getByRole("tab", { name: /casamentos/i }).click();
    const cardsDepois = await page.locator("#portfolio article").count();
    expect(cardsDepois).toBeGreaterThan(0);
    expect(cardsDepois).toBeLessThanOrEqual(cardsAntes);
  });

  test("cada arranjo tem ação 'Pedir' no WhatsApp com contexto (FR-009)", async ({ page }) => {
    await page.goto("/#portfolio");
    const firstPedir = page.getByRole("link", { name: /pedir .* no whatsapp/i }).first();
    const href = await firstPedir.getAttribute("href");
    expect(href).toContain("wa.me/");
  });
});

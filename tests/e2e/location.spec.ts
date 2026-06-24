import { test, expect } from "@playwright/test";

// US3 — localização (FR-016/017/018)
test.describe("Localização", () => {
  test("mostra endereço e horários", async ({ page }) => {
    await page.goto("/#localizacao");
    await expect(page.getByRole("heading", { name: /endereço/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /horários/i })).toBeVisible();
  });

  test('"Como chegar" abre rota em serviço de mapas (FR-017)', async ({ page }) => {
    await page.goto("/#localizacao");
    const link = page.getByRole("link", { name: /como chegar/i });
    const href = await link.getAttribute("href");
    expect(href).toContain("google.com/maps/dir");
  });

  test("mapa é facade e carrega no clique (FR-018)", async ({ page }) => {
    await page.goto("/#localizacao");
    await expect(page.locator("iframe")).toHaveCount(0);
    await page.getByRole("button", { name: /carregar mapa/i }).click();
    await expect(page.locator("iframe")).toHaveCount(1);
  });
});

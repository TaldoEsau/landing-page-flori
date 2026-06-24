import { test, expect } from "@playwright/test";

// FR-022 / SC-008 — respeita prefers-reduced-motion
test.use({ reducedMotion: "reduce" });

test("conteúdo aparece imediatamente com reduced-motion (sem opacidade 0 presa)", async ({
  page,
}) => {
  await page.goto("/");
  // o título do hero deve estar visível e totalmente opaco
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toBeVisible();
  const opacity = await h1.evaluate((el) => getComputedStyle(el).opacity);
  expect(Number(opacity)).toBeGreaterThan(0.99);
});

import { test, expect } from "@playwright/test";

// US1 — fluxo de contato (FR-008..014, FR-028, SC-005)
test.describe("Contato", () => {
  test("link de WhatsApp do hero aponta para wa.me com mensagem", async ({ page }) => {
    await page.goto("/");
    const cta = page.getByRole("link", { name: /pedir um orçamento/i });
    const href = await cta.getAttribute("href");
    expect(href).toContain("wa.me/");
    expect(href).toContain("text=");
  });

  test("bloqueia envio sem consentimento e mostra erro (FR-028)", async ({ page }) => {
    await page.goto("/#contato");
    await page.getByLabel("Nome").fill("Maria Teste");
    await page.getByLabel("E-mail").fill("maria@exemplo.com");
    await page.getByLabel("Mensagem").fill("Gostaria de um buquê para sexta-feira.");
    await page.getByRole("button", { name: /enviar mensagem/i }).click();
    await expect(page.getByText(/política de privacidade/i)).toBeVisible();
    // permanece na página (não houve sucesso) e o texto digitado é preservado
    await expect(page.getByLabel("Mensagem")).toHaveValue(/buquê/);
  });

  test("WhatsApp flutuante está sempre visível (SC-001)", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /falar no whatsapp/i }).last()).toBeVisible();
  });
});

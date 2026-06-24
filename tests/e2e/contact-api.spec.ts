import { test, expect } from "@playwright/test";

// Contrato do endpoint POST /api/contato — ver contracts/contact-api.md
const base = {
  name: "Cliente Teste",
  email: "cliente@exemplo.com",
  message: "Mensagem de teste com mais de dez caracteres.",
  _t: 0, // bem no passado → passa o time-trap
};

test.describe("POST /api/contato", () => {
  test("422 quando falta consentimento (FR-028)", async ({ request }) => {
    const res = await request.post("/api/contato", { data: { ...base, consent: false } });
    expect(res.status()).toBe(422);
    const body = await res.json();
    expect(body.error).toBe("validation");
  });

  test("422 sem e-mail e sem telefone (FR-011)", async ({ request }) => {
    const res = await request.post("/api/contato", {
      data: { name: base.name, message: base.message, consent: true, _t: 0 },
    });
    expect(res.status()).toBe(422);
  });

  test("honeypot preenchido é descartado sem erro (FR-015)", async ({ request }) => {
    const res = await request.post("/api/contato", {
      data: { ...base, consent: true, _hp: "robô" },
    });
    // honeypot retorna 200 "falso-positivo seguro", sem enviar e-mail
    expect(res.status()).toBe(200);
  });

  test("envio válido passa da validação (200 ou 502 se e-mail não configurado)", async ({ request }) => {
    const res = await request.post("/api/contato", { data: { ...base, consent: true } });
    expect([200, 502]).toContain(res.status());
  });
});

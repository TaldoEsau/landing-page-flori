# Contract — Contact API

**Endpoint**: `POST /api/contato` (Next.js Route Handler · `src/app/api/contato/route.ts`)
**Propósito**: receber o formulário de contato, validar, barrar spam e entregar o lead por e-mail (FR-011..FR-015, FR-028, SC-005). Stateless — nada é persistido.

## Request

`Content-Type: application/json`

```jsonc
{
  "name": "Maria Silva",
  "email": "maria@exemplo.com",      // email OU phone obrigatório
  "phone": "+5511999990000",          // opcional se email presente
  "message": "Gostaria de um buquê para casamento em julho.",
  "interestId": "buque-noiva-01",     // opcional (FR-009 contexto)
  "consent": true,                     // obrigatório === true (FR-028)
  "_hp": "",                           // honeypot: deve ser vazio
  "_t": 1750000000000,                 // timestamp de render (time-trap)
  "turnstileToken": "..."             // se Turnstile habilitado
}
```

### Validação (servidor, Zod — espelha o cliente)
- `name`: 2–80 chars.
- `email`/`phone`: pelo menos um presente e válido (e-mail RFC; telefone E.164-like) (FR-011).
- `message`: 10–2000 chars.
- `consent`: literal `true` — senão **422** (FR-028).
- `_hp` não vazio ⇒ tratado como bot (descarta silenciosamente, responde 200 falso-positivo seguro) (FR-015).
- `_t`: agora − `_t` < ~2000 ms ⇒ rejeita (time-trap).
- Rate limit por IP excedido ⇒ **429**.
- `turnstileToken` inválido (quando habilitado) ⇒ **400**.

## Responses

| Status | Quando | Corpo |
|-------:|--------|-------|
| `200` | E-mail enfileirado/enviado com sucesso | `{ "ok": true }` |
| `400` | JSON malformado / Turnstile inválido | `{ "ok": false, "error": "bad_request" }` |
| `422` | Falha de validação (campos) | `{ "ok": false, "error": "validation", "fields": { "<campo>": "<motivo>" } }` |
| `429` | Rate limit | `{ "ok": false, "error": "rate_limited", "retryAfter": <seg> }` |
| `502` | Provedor de e-mail indisponível | `{ "ok": false, "error": "email_failed" }` |

### Comportamento de UI esperado (FR-014)
- `200` → mensagem de sucesso; limpa o formulário.
- `422` → realça campos em `fields`, **preserva** o texto digitado.
- `429`/`502`/`400` → erro amigável + **alternativa de contato** (WhatsApp/telefone), **preserva** o texto (SC-005).

## Efeito colateral
- Em `200`, envia e-mail via `lib/email.ts` (Resend + template `emails/ContactLead.tsx`) para `CONTACT_TO` (env) / `contact.email` do conteúdo. Assunto inclui nome e, se houver, `interestId`. `reply-to` = e-mail do visitante quando fornecido.

## Segurança / privacidade
- Sem armazenamento do lead (somente trânsito por e-mail).
- Consentimento LGPD obrigatório antes do POST; payload sem `consent === true` é rejeitado no servidor mesmo que a UI seja contornada.
- Segredos só no servidor (`RESEND_API_KEY`, `TURNSTILE_SECRET`); nunca no bundle cliente.

## Critérios de aceitação (E2E)
- [ ] Envio válido com `consent:true` → 200 + e-mail recebido (mock em teste).
- [ ] `consent:false`/ausente → 422, sem e-mail (FR-028).
- [ ] Sem `email` e sem `phone` → 422 (FR-011).
- [ ] Honeypot preenchido → sem e-mail enviado.
- [ ] Múltiplos envios rápidos → 429 (FR-015).
- [ ] Falha do provedor → 502 e UI mostra alternativa preservando texto (FR-014/SC-005).

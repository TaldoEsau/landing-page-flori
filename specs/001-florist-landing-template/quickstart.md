# Quickstart — Validação ponta a ponta

**Feature**: Landing Page de Floricultura (Template Reutilizável) · **Date**: 2026-06-22

Guia para rodar o projeto e validar que as user stories funcionam. Detalhes de campos/contratos em [data-model.md](./data-model.md) e [contracts/](./contracts/). Implementação real virá das tarefas (`/speckit-tasks` → `/speckit-implement`).

## Pré-requisitos
- Node.js 22 LTS + um gerenciador de pacotes (pnpm recomendado).
- Conta no provedor de e-mail (Resend) para o fluxo de formulário em produção/integração.
- (Opcional) Chaves do Cloudflare Turnstile para anti-spam reforçado.

## Setup
```bash
pnpm install
cp .env.example .env.local   # preencher RESEND_API_KEY e CONTACT_TO
pnpm dev                     # http://localhost:3000
```

`.env.local` (mínimo):
```bash
RESEND_API_KEY=...
CONTACT_TO=loja@exemplo.com
# Opcionais (anti-spam):
TURNSTILE_SITE_KEY=...
TURNSTILE_SECRET=...
```

## Comandos
```bash
pnpm dev            # desenvolvimento
pnpm build          # build de produção (VALIDA o conteúdo via Zod — falha se incompleto)
pnpm start          # servir build
pnpm test           # unit/componente (Vitest + RTL)
pnpm test:e2e       # Playwright (fluxos + axe a11y)
pnpm lhci           # Lighthouse CI (performance/SEO/a11y)
```

## Como trocar o conteúdo por cliente (User Story 2 / FR-002 / SC-004)
1. Editar **somente** `src/content/site.config.ts` (negócio, dono, tema, contatos, localização, serviços, portfólio, privacidade).
2. Colocar imagens em `public/content/...` e referenciá-las por `ImageRef`.
3. `pnpm build` — se algum campo obrigatório faltar, o build falha apontando o campo.
4. Recarregar: a página reflete 100% o novo negócio, sem editar layout.

## Roteiros de validação (mapeados às user stories)

### US1 — Contato (P1) — MVP
- [ ] **WhatsApp**: clicar em "Falar no WhatsApp" em qualquer seção abre `wa.me` com o número da loja e mensagem pré-preenchida; num item do portfólio, a mensagem cita o item (FR-008/009/010).
- [ ] **Formulário sucesso**: preencher nome + e-mail/telefone + mensagem, **marcar consentimento**, enviar → confirmação de sucesso e e-mail recebido em `CONTACT_TO` (FR-011/013/014, FR-028).
- [ ] **Validação**: enviar com e-mail inválido, ou sem consentimento, ou sem e-mail e sem telefone → bloqueado com mensagem clara; texto preservado (FR-012/028, SC-005).
- [ ] **Falha de envio (mock 502)**: UI mostra alternativa de contato e preserva o texto (FR-014).
- [ ] **CTA sempre acessível**: ação de contato visível/1-clique em toda a rolagem (FR-006/SC-001).

### US2 — Reconfiguração (P2)
- [ ] Trocar `site.config.ts` de "Floricultura A" para "B" reflete tudo (textos, fotos, cores, contatos, localização) sem editar layout (FR-002).
- [ ] Omitir `testimonials`/`socials`/`about` → seções somem sem lacunas (FR-004).
- [ ] Mudar `theme.primary` repinta todas as seções (FR-003).

### US3 — Confiança e descoberta (P3)
- [ ] Seção do dono mostra foto(s) + bio (FR-019).
- [ ] Portfólio agrupado por ocasião, com animações de reveal/parallax fluidas (FR-005/007/021).
- [ ] Localização: endereço + horários + indicação aberto/fechado; "Como chegar" abre o app de mapas; com o mapa desligado, endereço e rotas seguem funcionando (FR-016/017/018).
- [ ] Depoimentos exibidos quando configurados (FR-020).

### Transversais (qualidade)
- [ ] **Responsivo** 320–1920 px sem rolagem horizontal nem sobreposição (FR-024/SC-003) — checar em Playwright (viewports mobile/tablet/desktop).
- [ ] **Reduced motion**: com `prefers-reduced-motion: reduce`, animações não essenciais desativadas (FR-022/SC-008).
- [ ] **A11y**: axe sem violações críticas; navegação por teclado; contraste AA (FR-025/SC-006).
- [ ] **Performance**: Lighthouse mobile — LCP ≤ 2,5 s, CLS < 0,1 (SC-002), score ≥ 90.
- [ ] **Sem aparência genérica/IA**: par tipográfico serif+sans, ícones de traço, zero emojis decorativos (FR-023).

## Definition of Done (alto nível)
- Todos os roteiros acima verdes; `pnpm build`, `pnpm test`, `pnpm test:e2e` e `pnpm lhci` passando.
- Conteúdo de demo realista presente e válido (FR-027).

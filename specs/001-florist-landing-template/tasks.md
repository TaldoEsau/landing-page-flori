---
description: "Task list for Landing Page de Floricultura (Template Reutilizável)"
---

# Tasks: Landing Page de Floricultura (Template Reutilizável)

**Input**: Design documents from `specs/001-florist-landing-template/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Stack**: Next.js 15 (App Router) + React 19 + TypeScript + Tailwind v4 · Motion (UI only) · Zod · react-hook-form · Resend + React Email · lucide-react · Vitest/RTL · Playwright · Lighthouse CI.

**Tests**: incluídos como verificação dos critérios de sucesso mensuráveis (contrato da API, validação de schema, a11y, performance) — não em estilo TDD estrito. Cada um aponta os FR/SC que cobre.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: a qual user story a tarefa pertence (US1, US2, US3)
- Caminhos de arquivo são relativos à raiz do projeto (`my-project/`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: inicialização do projeto e tooling.

- [x] T001 Inicializar projeto Next.js 15 (App Router) + React 19 + TypeScript na raiz (`package.json`, `tsconfig.json`, `next.config.ts`, `src/app/`)
- [x] T002 Adicionar dependências de runtime ao `package.json` (`tailwindcss@4`, `@tailwindcss/postcss`, `motion`, `zod`, `react-hook-form`, `@hookform/resolvers`, `resend`, `@react-email/components`, `lucide-react`)
- [x] T003 [P] Configurar Tailwind v4 + PostCSS e criar `src/app/globals.css` com base layer e slots de tokens `@theme`
- [x] T004 [P] Configurar ESLint + Prettier (`eslint.config.mjs`, `.prettierrc`)
- [x] T005 [P] Configurar Vitest + React Testing Library (`vitest.config.ts`, `tests/setup.ts`)
- [x] T006 [P] Configurar Playwright com projetos mobile+desktop (`playwright.config.ts`, pasta `tests/e2e/`)
- [x] T007 [P] Configurar par tipográfico self-hosted com `next/font` (display serifada + sans) em `src/app/fonts.ts`
- [x] T008 [P] Criar `.env.example` (`RESEND_API_KEY`, `CONTACT_TO`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`)
- [x] T009 [P] Configurar Lighthouse CI (`lighthouserc.json`) com budgets mobile (LCP ≤ 2,5 s, CLS < 0,1)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: backbone que TODAS as user stories consomem — contrato de conteúdo, tema, layout e primitivos.

**⚠️ CRITICAL**: nenhuma user story pode começar antes desta fase.

- [x] T010 Definir o schema Zod de conteúdo (todas as entidades de [data-model.md](./data-model.md)) e exportar `type SiteContent = z.infer<...>` em `src/content/schema.ts` — FR-001, [contracts/site-content.schema.md](./contracts/site-content.schema.md)
- [x] T011 [P] Criar conteúdo de demonstração realista (floricultura fictícia) em `src/content/demo/` cobrindo business, owner, theme, contact, location, services, portfolio, testimonials, privacy — FR-027
- [x] T012 Criar `src/content/site.config.ts` que importa o demo e valida via `siteContentSchema.parse` (validação em build/import) — FR-001/FR-002
- [x] T013 [P] Teste unitário do schema em `tests/unit/schema.test.ts` (valida o demo; rejeita campo obrigatório ausente; unicidade de ids; alt obrigatório) — contrato do schema
- [x] T014 [P] Implementar tema dirigido pela marca em `src/lib/theme.ts` (paleta → CSS custom properties) e mapear tokens em `src/app/globals.css` (`@theme`) — FR-003
- [x] T015 Implementar root layout em `src/app/layout.tsx` (`<html lang="pt-BR">`, fontes, metadata base do conteúdo, injeção das CSS vars do tema, skip-to-content)
- [x] T016 [P] Criar primitivos de UI em `src/components/ui/` (Container, Section, Button, LinkButton, Heading, Field/Input/Textarea, Badge)
- [x] T017 [P] Criar primitivos de animação em `src/components/motion/` (Reveal, Stagger, ParallaxImage) honrando `useReducedMotion()` + fallback CSS `prefers-reduced-motion` em `globals.css` — FR-022
- [x] T018 [P] Criar wrapper `next/image` em `src/components/ui/Media.tsx` (alt obrigatório, carregamento progressivo) — FR-025/FR-026
- [x] T019 [P] Criar helper de omissão elegante de seções/elementos em `src/lib/optional.tsx` (renderiza filhos só se houver dado) — FR-004
- [x] T020 [P] Implementar Nav em `src/components/sections/Nav.tsx` (âncoras para seções + CTA de contato persistente) — FR-006
- [x] T021 [P] Implementar Footer em `src/components/sections/Footer.tsx` (dados do negócio + redes com omissão elegante) — FR-004
- [x] T022 Criar o shell da landing em `src/app/page.tsx` compondo slots das seções (Nav … Footer) lendo `site.config` (depende de T015–T021)

**Checkpoint**: fundação pronta — as user stories podem começar.

---

## Phase 3: User Story 1 — Visitante conhece a loja e entra em contato (Priority: P1) 🎯 MVP

**Goal**: o visitante navega o essencial da página e contata a loja por WhatsApp (mensagem pré-preenchida) ou pelo formulário, que entrega o lead por e-mail.

**Independent Test**: abrir a página, acionar "Falar no WhatsApp" (abre `wa.me` com mensagem) e enviar o formulário com consentimento (confirmação + e-mail recebido); validação bloqueia envio inválido preservando o texto.

- [x] T023 [P] [US1] Implementar builder de link WhatsApp em `src/lib/whatsapp.ts` (E.164 + mensagem URL-encoded + contexto de item opcional) — FR-008/009/010
- [x] T024 [P] [US1] Teste unitário do builder WhatsApp em `tests/unit/whatsapp.test.ts`
- [x] T025 [US1] Implementar seção Hero em `src/components/sections/Hero.tsx` (nome, tagline, CTA WhatsApp + CTA rolar-para-contato, imagem) — FR-005/006
- [x] T026 [P] [US1] Implementar botão de contato flutuante/persistente em `src/components/ui/FloatingContact.tsx` — FR-006/SC-001
- [x] T027 [P] [US1] Definir schema Zod compartilhado do envio de contato em `src/lib/contact-schema.ts` (name, email|phone obrigatório, message, consent literal `true`, honeypot `_hp`, `_t`) — FR-011/012/028
- [x] T028 [US1] Implementar cliente de e-mail (Resend) isolado em `src/lib/email.ts` — research D6
- [x] T029 [P] [US1] Implementar template React Email do lead em `src/emails/ContactLead.tsx`
- [x] T030 [P] [US1] Implementar limitador de envios em `src/lib/rate-limit.ts` — FR-015
- [x] T031 [US1] Implementar seção/formulário de contato em `src/components/sections/Contato.tsx` (react-hook-form + zod resolver, checkbox de consentimento + link de privacidade, honeypot + campo de tempo, estados de sucesso/erro preservando texto e oferecendo alternativa) — FR-011/012/014/028
- [x] T032 [US1] Implementar Route Handler `POST /api/contato` em `src/app/api/contato/route.ts` (revalida com Zod, honeypot/time-trap, rate limit, envio via `email.ts`, respostas 200/400/422/429/502) — [contracts/contact-api.md](./contracts/contact-api.md) — FR-013/014/015/028
- [x] T033 [P] [US1] Integração opcional do Cloudflare Turnstile (widget em `Contato.tsx` + verificação no servidor em `route.ts`) — research D7
- [x] T034 [US1] Compor Hero + FloatingContact + Contato em `src/app/page.tsx` (US1 visível e demonstrável)
- [x] T035 [P] [US1] Teste de contrato do endpoint em `tests/e2e/contact-api.spec.ts` (200 válido; 422 sem consentimento; 422 sem email/phone; honeypot descartado; 429; 502 mockado) — contrato
- [x] T036 [P] [US1] Teste E2E do fluxo de contato em `tests/e2e/contact.spec.ts` (link WhatsApp; envio sucesso; validação; preservar texto em falha) — cenários US1
- [x] T037 [US1] Verificar CTA de contato acessível em ≤ 1 clique a partir de qualquer seção — SC-001

**Checkpoint**: US1 funcional e testável de forma independente (MVP entregável).

---

## Phase 4: User Story 2 — Operador reconfigura o template para outro cliente (Priority: P2)

**Goal**: trocar todo o conteúdo de um negócio por outro editando só `site.config.ts` + assets, com omissão elegante de opcionais e repintura de tema, sem tocar no layout.

**Independent Test**: renderizar com demo A, depois trocar para demo B e confirmar que textos/cores/contatos/localização mudam 100% sem alterar layout; remover opcionais não deixa lacunas.

- [x] T038 [US2] Aplicar o padrão de omissão (helper T019) em todas as seções já criadas para opcionais (testimonials, socials, about, priceFrom, fotos extras) — FR-004
- [x] T039 [P] [US2] Adicionar segundo dataset de demonstração em `src/content/demo-b/` (negócio, paleta, contatos e localização distintos) para provar a troca
- [x] T040 [US2] Garantir validação em build: `site.config.ts` lança em conteúdo inválido; adicionar script `validate:content` no `package.json` e ao pipeline — SC-004
- [x] T041 [P] [US2] Teste unitário do tema em `tests/unit/theme.test.ts` (paleta → CSS vars; verificação de contraste WCAG AA) — FR-003/SC-006
- [x] T042 [P] [US2] Teste E2E de troca em `tests/e2e/reconfigure.spec.ts` (renderizar demo A vs demo B; assert textos/cores/contatos diferentes; layout inalterado) — FR-002/SC-004
- [x] T043 [P] [US2] Teste E2E de omissão em `tests/e2e/omission.spec.ts` (conteúdo sem testimonials/socials renderiza sem lacunas) — FR-004
- [x] T044 [US2] Escrever guia "Como trocar o conteúdo por cliente" em `docs/reconfiguracao.md` (fluxo + assets + checklist) — SC-004
- [x] T045 [US2] Adicionar JSDoc/comentários e exemplos em `src/content/site.config.ts` para troca em < 30 min — SC-004

**Checkpoint**: US1 e US2 funcionam de forma independente.

---

## Phase 5: User Story 3 — Visitante avalia confiança: dono, localização e portfólio (Priority: P3)

**Goal**: dono (foto+bio), portfólio animado agrupado por ocasião, serviços por ocasião, depoimentos e localização (mapa/rotas/horários + aberto/fechado).

**Independent Test**: ver seção do dono; portfólio agrupado com animações fluidas; localização com endereço/horários/aberto-fechado e "Como chegar" abrindo o app de mapas; depoimentos quando configurados.

- [x] T046 [P] [US3] Implementar lib de mapas em `src/lib/maps.ts` (URL universal de rotas + URL de embed OSM a partir de coords/endereço) — FR-017/018
- [x] T047 [P] [US3] Teste unitário da lib de mapas em `tests/unit/maps.test.ts`
- [x] T048 [P] [US3] Implementar lib de horários em `src/lib/hours.ts` (aberto/fechado agora; semanal + exceções; timezone) — US3 cenário 4
- [x] T049 [P] [US3] Teste unitário da lib de horários em `tests/unit/hours.test.ts`
- [x] T050 [P] [US3] Implementar seção do Dono em `src/components/sections/Dono.tsx` (fotos + bio) — FR-019
- [x] T051 [P] [US3] Implementar seção de Serviços por ocasião em `src/components/sections/Servicos.tsx` — FR-007
- [x] T052 [US3] Implementar seção Portfólio/Galeria em `src/components/sections/Portfolio.tsx` (agrupado por ocasião; reveal/stagger/parallax via primitivos de motion; "a partir de" opcional) — FR-005/007/021
- [x] T053 [P] [US3] Implementar seção de Depoimentos em `src/components/sections/Depoimentos.tsx` (lista opcional) — FR-020
- [x] T054 [P] [US3] Implementar seção "Sobre a loja" em `src/components/sections/Sobre.tsx` (about opcional)
- [x] T055 [US3] Implementar seção de Localização em `src/components/sections/Localizacao.tsx` (endereço, horários + indicador aberto/fechado, facade de mapa OSM lazy, botão "Como chegar", fallback sem coords/mapa) — FR-016/017/018
- [x] T056 [US3] Implementar dados estruturados JSON-LD (`LocalBusiness`/`Florist`) + Open Graph do conteúdo em `src/app/page.tsx` e `src/app/opengraph-image.tsx` — research D11
- [x] T057 [US3] Compor as seções de US3 em `src/app/page.tsx` na ordem temática de floricultura
- [x] T058 [P] [US3] Teste E2E de localização em `tests/e2e/location.spec.ts` (alvo do link de rotas; facade do mapa carrega no clique; endereço/horários visíveis) — FR-016/017/018
- [x] T059 [P] [US3] Teste E2E de portfólio/animação em `tests/e2e/portfolio.spec.ts` (agrupamento por ocasião; animações presentes; reduced-motion desativa) — FR-021/022
- [x] T060 [P] [US3] Teste de componentes (omissão do Dono/Depoimentos) em `tests/components/sections.test.tsx` — FR-019/020/004

**Checkpoint**: todas as user stories funcionam de forma independente.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: qualidade transversal a todas as histórias.

- [x] T061 [P] Implementar página `/privacidade` em `src/app/privacidade/page.tsx` a partir de `privacy` do conteúdo e ligar ao link de consentimento — FR-028
- [x] T062 [P] Adicionar `src/app/sitemap.ts` e `src/app/robots.ts` — research D11
- [x] T063 Endurecer acessibilidade + teste axe em `tests/e2e/a11y.spec.ts` (teclado, landmarks, contraste, alt) — FR-025/SC-006
- [x] T064 Verificação de responsividade em `tests/e2e/responsive.spec.ts` (320/375/768/1280/1920 px sem rolagem horizontal nem sobreposição) — FR-024/SC-003
- [x] T065 [P] Pass de performance (uso de `next/image`, facades lazy, `font-display`) + budget Lighthouse CI (LCP ≤ 2,5 s, CLS < 0,1) — SC-002/SC-007
- [x] T066 [P] Teste global de reduced-motion em `tests/e2e/reduced-motion.spec.ts` — SC-008
- [x] T067 [P] QA de design contra FR-023 (sem emojis decorativos, escala tipográfica, espaçamento, "não genérico") documentado em `docs/design-notes.md` (opcional: rodar `/design-is`)
- [x] T068 [P] Escrever `README.md` (setup, env, scripts, deploy Vercel)
- [x] T069 [P] Adicionar favicon/app icons e verificar prévia social (OG) em `src/app/`
- [x] T070 Executar todos os roteiros de [quickstart.md](./quickstart.md) ponta a ponta e corrigir lacunas
- [x] T071 [P] Check de primeira impressão (SC-009): comprovar identificação de oferta + contato em ≤ 1 min (roteiro em `docs/usability-check.md`)
- [x] T072 Limpeza/refatoração final; garantir `build`, `test`, `test:e2e` e `lhci` verdes

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: sem dependências — começa imediatamente. T002 depende de T001; T003–T009 dependem de T002.
- **Foundational (Phase 2)**: depende do Setup — BLOQUEIA todas as user stories. T012 depende de T010+T011; T015 depende de T014+T007; T022 depende de T015–T021.
- **User Stories (Phase 3–5)**: dependem da Foundational. Depois disso, podem ser feitas em paralelo (times) ou em ordem de prioridade (P1 → P2 → P3).
- **Polish (Phase 6)**: depende das user stories desejadas concluídas.

### User Story Dependencies

- **US1 (P1)**: só depende da Foundational. Entrega o MVP sozinha.
- **US2 (P2)**: só depende da Foundational; T038 ajusta seções existentes (US1) mas é testável de forma independente (omissão/troca/tema).
- **US3 (P3)**: só depende da Foundational; integra-se ao `page.tsx` mas é testável de forma independente.

### Within Each User Story

- Libs/utilitários antes das seções que os usam (ex.: T023 antes de T025/T031; T046/T048 antes de T055).
- `contact-schema` (T027) e `email`/`rate-limit` (T028/T030) antes do Route Handler (T032).
- Seções antes da composição em `page.tsx` (T034, T057).

### Parallel Opportunities

- Setup: T003–T009 em paralelo (após T002).
- Foundational: T011, T013, T014, T016, T017, T018, T019, T020, T021 em paralelo (respeitando T010 para tipos).
- US1: T023/T024, T026, T027, T029, T030, T033 em paralelo; testes T035/T036 em paralelo.
- US2: T039, T041, T042, T043 em paralelo.
- US3: T046–T051, T053, T054 em paralelo; T058/T059/T060 em paralelo.
- Polish: T061, T062, T065, T066, T067, T068, T069, T071 em paralelo.

---

## Parallel Example: User Story 1

```bash
# Utilitários e blocos independentes da US1 (arquivos diferentes):
Task: "T023 builder WhatsApp em src/lib/whatsapp.ts"
Task: "T027 schema de contato em src/lib/contact-schema.ts"
Task: "T029 template React Email em src/emails/ContactLead.tsx"
Task: "T030 rate limiter em src/lib/rate-limit.ts"

# Testes da US1 em paralelo (após implementação):
Task: "T035 teste de contrato em tests/e2e/contact-api.spec.ts"
Task: "T036 teste E2E do fluxo em tests/e2e/contact.spec.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Phase 1 (Setup) → 2. Phase 2 (Foundational) → 3. Phase 3 (US1).
4. **PARAR e VALIDAR**: testar US1 isolada (WhatsApp + formulário→e-mail).
5. Deploy/demo do MVP para apresentar ao primeiro cliente.

### Incremental Delivery

1. Setup + Foundational → fundação pronta.
2. US1 → testar → demo (MVP de conversão).
3. US2 → testar → agora dá para trocar de cliente em minutos.
4. US3 → testar → página rica (dono, portfólio, localização) completa.

### Parallel Team Strategy

Após a Foundational: Dev A → US1; Dev B → US2; Dev C → US3. Integração independente via `page.tsx` e o contrato de conteúdo.

---

## Notes

- [P] = arquivos diferentes, sem dependência pendente.
- Conteúdo (`src/content/site.config.ts`) é o único ponto de troca por cliente — nunca hardcode dados de negócio em componentes.
- Animar apenas `transform`/`opacity` e respeitar `prefers-reduced-motion`.
- Segredos só no servidor (`RESEND_API_KEY`, `TURNSTILE_SECRET`); nunca no bundle cliente.
- Commit após cada tarefa ou grupo lógico; parar em qualquer checkpoint para validar a story.

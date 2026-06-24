# Implementation Plan: Landing Page de Floricultura (Template Reutilizável)

**Branch**: `001-florist-landing-template` | **Date**: 2026-06-22 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-florist-landing-template/spec.md`

## Summary

Landing page de página única para floricultura, entregue como **template reutilizável**: todo o conteúdo de um negócio vive em um único arquivo TypeScript tipado e validado (`src/content/site.config.ts`), separado do layout. Trocar de cliente = editar esse arquivo + assets e republicar — sem CMS, sem painel admin, sem tocar no layout.

Abordagem técnica: **Next.js (App Router) + React + TypeScript + Tailwind CSS v4**, com tema dirigido por tokens (CSS custom properties) alimentados pelo arquivo de conteúdo (paleta de marca aplicada em todas as seções). Animações de UI com **Motion** (ex-Framer Motion), respeitando `prefers-reduced-motion` — sem vídeo renderizado/Remotion. Contato por **WhatsApp** (links `wa.me` com mensagem pré-preenchida) e por **formulário** que envia e-mail via uma **Route Handler** server-side (provedor de e-mail configurável, padrão Resend + React Email). Localização via **mapa OpenStreetMap (facade lazy)** + link de rotas universal, sem chave de API. Conformidade **LGPD** (aviso + consentimento obrigatório). Otimização de imagens com `next/image`. Deploy alvo: Vercel.

## Technical Context

**Language/Version**: TypeScript 5.x; Node.js 22 LTS

**Primary Dependencies**:
- Next.js 15 (App Router, React Server Components) + React 19
- Tailwind CSS v4 (tema por CSS custom properties / `@theme`)
- Motion (motion/react, ex-Framer Motion) para animações de UI
- Zod para schema + validação do conteúdo e do payload do formulário
- react-hook-form (estado/validação do formulário no cliente)
- Resend (envio de e-mail) + React Email (template do e-mail) — provedor abstraído atrás de `lib/email.ts`
- next/font (fontes self-hosted: display serifada + sans para corpo)
- lucide-react (ícones de traço, sem emojis)

**Storage**: N/A — sem banco de dados. Conteúdo em arquivo versionado (`src/content/site.config.ts`); leads são entregues por e-mail, não persistidos.

**Testing**: Vitest + React Testing Library (unitário/componente); Playwright (E2E: fluxo de contato, navegação, responsividade); axe-core + Lighthouse CI (acessibilidade e performance).

**Target Platform**: Web responsiva (navegadores evergreen: Chrome, Safari, Firefox, Edge — desktop e mobile). Deploy serverless (Vercel) para a Route Handler de e-mail.

**Project Type**: Web application (Next.js full-stack — front-end + route handlers no mesmo projeto).

**Performance Goals**: LCP ≤ 2,5 s em 4G móvel (SC-002); CLS < 0,1; INP < 200 ms; animações a 60 fps sem bloquear interação (SC-007); Lighthouse ≥ 90 em Performance/Acessibilidade/Best Practices/SEO.

**Constraints**:
- Núcleo sem chaves de API (WhatsApp via `wa.me`, mapa via OSM, rotas via URL universal de mapas).
- E-mail exige `RESEND_API_KEY` (env); proteção anti-spam recomendada via Cloudflare Turnstile (chaves opcionais) + honeypot + verificação de tempo.
- Acessibilidade WCAG 2.1 AA nos fluxos principais (SC-006); `prefers-reduced-motion` respeitado (SC-008).
- Responsivo de 320 px a 1920 px sem rolagem horizontal (SC-003).
- pt-BR; formatos locais via `Intl`.

**Scale/Scope**: 1 página (single-page com âncoras) + 1 página de Política de Privacidade; ~8 seções; 1 endpoint (POST contato); 1 publicação = 1 negócio (sem multi-tenant simultâneo). Reconfiguração de cliente em < 30 min (SC-004).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

O arquivo `.specify/memory/constitution.md` contém apenas os placeholders do template (constituição **não ratificada**). Portanto não há princípios/gates específicos do projeto a aplicar. Adotam-se princípios de engenharia padrão como gates de bom senso:

| Princípio (default) | Avaliação |
|---------------------|-----------|
| Simplicidade / YAGNI | **PASS** — projeto único Next.js; sem banco de dados; sem CMS; sem multi-tenant. Complexidade proporcional ao escopo. |
| Separação conteúdo × layout | **PASS** — núcleo do design: conteúdo tipado isolado em `src/content/`, consumido pelo layout. |
| Acessibilidade & desempenho como requisito | **PASS** — metas WCAG AA e Core Web Vitals incorporadas (SC-002/003/006/007/008). |
| Testabilidade | **PASS** — unit/componente + E2E + a11y/perf automatizados; cada user story testável de forma independente. |
| Sem complexidade injustificada | **PASS** — ver Complexity Tracking (vazio: nenhuma violação). |

**Resultado do gate (inicial)**: PASS. Recomendação: ratificar a constituição com `/speckit-constitution` depois (não bloqueia este plano).

**Re-avaliação pós-Phase 1**: PASS — o design (arquivo de conteúdo + schema Zod + tema por tokens + 1 endpoint stateless) não introduziu nova complexidade nem violações. Complexity Tracking permanece vazio.

## Project Structure

### Documentation (this feature)

```text
specs/001-florist-landing-template/
├── plan.md              # Este arquivo (/speckit-plan)
├── research.md          # Phase 0 (/speckit-plan)
├── data-model.md        # Phase 1 (/speckit-plan)
├── quickstart.md        # Phase 1 (/speckit-plan)
├── contracts/           # Phase 1 (/speckit-plan)
│   ├── site-content.schema.md   # Contrato do arquivo de conteúdo (Zod)
│   └── contact-api.md           # Contrato do endpoint POST /api/contato
├── checklists/
│   └── requirements.md  # Checklist de qualidade da spec (/speckit-specify)
└── tasks.md             # Phase 2 (/speckit-tasks — NÃO criado aqui)
```

### Source Code (repository root)

```text
my-project/
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # <html>, fontes, metadata base, tema
│   │   ├── page.tsx                   # Landing single-page (compõe as seções)
│   │   ├── globals.css                # Tailwind v4 + tokens de tema (CSS vars)
│   │   ├── privacidade/page.tsx       # Política de privacidade (alvo do link LGPD)
│   │   ├── api/
│   │   │   └── contato/route.ts       # POST: valida (Zod) + anti-spam + envia e-mail
│   │   ├── opengraph-image.tsx        # OG image dinâmica (marca do negócio)
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── sections/                  # Hero, Sobre, Portfolio, Servicos, Dono,
│   │   │                              # Depoimentos, Localizacao, Contato, Footer, Nav
│   │   ├── ui/                        # Button, Input, Textarea, Field, Badge, Container
│   │   └── motion/                    # Reveal, ParallaxImage, Stagger (respeitam reduced-motion)
│   ├── content/
│   │   ├── site.config.ts             # ★ FONTE ÚNICA de conteúdo (ponto de troca por cliente)
│   │   ├── schema.ts                  # Zod schema + tipos do conteúdo
│   │   └── demo/                      # Conteúdo de demonstração realista (FR-027)
│   ├── lib/
│   │   ├── whatsapp.ts                # monta links wa.me + mensagem pré-preenchida
│   │   ├── maps.ts                    # monta URL de rotas e embed OSM
│   │   ├── hours.ts                   # cálculo aberto/fechado a partir dos horários
│   │   ├── email.ts                   # cliente de e-mail (Resend) abstraído
│   │   ├── theme.ts                   # gera CSS vars a partir da paleta do conteúdo
│   │   └── rate-limit.ts              # limitação de envios (anti-abuso)
│   └── emails/
│       └── ContactLead.tsx            # template React Email do lead
├── public/
│   └── content/                       # imagens/assets do negócio (logo, dono, arranjos)
├── tests/
│   ├── unit/                          # whatsapp, maps, hours, schema, theme
│   ├── components/                    # seções e formulário (RTL)
│   └── e2e/                           # Playwright: contato, navegação, responsivo, a11y
├── .env.example                       # RESEND_API_KEY, CONTACT_TO, TURNSTILE_* (opcional)
├── next.config.ts
├── tailwind / postcss config
├── tsconfig.json
└── package.json
```

**Structure Decision**: Projeto único **Next.js (App Router)** full-stack — front-end (RSC + client components) e a Route Handler de e-mail no mesmo repositório, sem back-end separado. O eixo arquitetural é a **separação conteúdo × apresentação**: `src/content/site.config.ts` (validado por `src/content/schema.ts`) é a única fonte de verdade do negócio; o layout em `src/components/**` apenas consome esse contrato. A paleta de marca do conteúdo é projetada para CSS custom properties (`lib/theme.ts` → `globals.css`), garantindo identidade consistente (FR-003) sem editar componentes.

## Complexity Tracking

> Nenhuma violação de princípios. Tabela intencionalmente vazia.

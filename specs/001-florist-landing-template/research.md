# Phase 0 — Research & Decisions

**Feature**: Landing Page de Floricultura (Template Reutilizável) · **Date**: 2026-06-22

As três incertezas de alto impacto foram resolvidas em `/speckit-clarify` (modelo de conteúdo, escopo de animação, LGPD). Este documento registra as decisões técnicas restantes — todas resolvidas, sem `NEEDS CLARIFICATION` pendentes.

---

## D1. Framework e versões

- **Decision**: Next.js 15 (App Router, React Server Components) + React 19 + TypeScript 5.x, Node 22 LTS.
- **Rationale**: Stack pedido pelo usuário (Next + React + Tailwind) e "tecnologias novas". App Router permite seções como Server Components (HTML estático, ótimo para LCP/SEO) e ilhas client (`"use client"`) só onde há interação (formulário, animações, mapa). Route Handlers cobrem o envio de e-mail sem back-end separado.
- **Alternatives considered**: Vite + React puro (sem SSR/SEO/route handler nativos — exigiria back-end à parte para e-mail); Astro (excelente, mas foge do stack solicitado).

## D2. Modelo de conteúdo (ponto de troca por cliente)

- **Decision**: Único arquivo `src/content/site.config.ts` exportando um objeto tipado, validado em tempo de build/import por um schema **Zod** em `src/content/schema.ts`. Imagens em `public/content/`. Tipos derivados do schema (`z.infer`).
- **Rationale**: Atende FR-001/FR-002 e a clarificação (arquivo tipado no projeto, sem CMS). Zod dá validação em runtime + mensagens claras se um cliente esquecer um campo, e tipos automáticos para o layout consumir com autocompletar. Campos opcionais com `.optional()` habilitam a omissão elegante de seções (FR-004). Troca de cliente em < 30 min (SC-004) editando um só arquivo.
- **Alternatives considered**: JSON/MDX (perde tipagem forte e validação ergonômica); CMS headless (rejeitado na clarificação — adiciona custo/dependência); múltiplos arquivos (mais navegação, sem ganho para o tamanho do conteúdo).

## D3. Tema dirigido pela marca do cliente

- **Decision**: A paleta definida no conteúdo é convertida em **CSS custom properties** (`--brand-*`, `--accent-*`, etc.) injetadas no `<html>` via `lib/theme.ts`; Tailwind v4 mapeia esses tokens no `@theme`. Componentes usam classes utilitárias que referenciam os tokens.
- **Rationale**: Aplica identidade consistente em todas as seções (FR-003) trocando apenas valores no conteúdo, sem editar componentes. Tailwind v4 é first-class com CSS variables.
- **Alternatives considered**: Hardcode de cores por componente (quebra a reusabilidade); CSS-in-JS runtime (overhead desnecessário).

## D4. Animações de UI ("dinâmico e animado")

- **Decision**: **Motion** (`motion/react`, ex-Framer Motion) para reveal-on-scroll, stagger, parallax sutil e microinterações. Um wrapper central (`components/motion/`) lê `useReducedMotion()` e desativa/reduz animações; CSS também respeita `@media (prefers-reduced-motion: reduce)`.
- **Rationale**: Clarificação restringe a animações de UI (sem vídeo/Remotion). Motion é declarativo, performático (transform/opacity → GPU, 60 fps — SC-007) e trata reduced-motion nativamente (SC-008/FR-022). Animar apenas `transform`/`opacity` evita reflow.
- **Alternatives considered**: Remotion (fora de escopo — renderiza vídeo); GSAP (poderoso, porém mais peso/licenciamento para o caso); só CSS (insuficiente para orquestração de scroll/stagger ergonômica).

## D5. Contato por WhatsApp

- **Decision**: Links `https://wa.me/<E164>?text=<mensagem URL-encoded>` gerados por `lib/whatsapp.ts`; número e mensagem padrão vêm do conteúdo; botões em CTAs e por item de portfólio (mensagem referencia o item — FR-009).
- **Rationale**: `wa.me` é o mecanismo oficial "click-to-chat"; abre o app no mobile e o WhatsApp Web no desktop automaticamente (FR-010), sem SDK/chave. Número em E.164 garante portabilidade.
- **Alternatives considered**: `api.whatsapp.com/send` (equivalente, URL mais longa); widgets de terceiros (peso, rastreamento, visual genérico).

## D6. Formulário de contato + envio de e-mail

- **Decision**: Formulário client com **react-hook-form** + validação **Zod** (mesmo schema reaproveitado no servidor). Submete a `POST /api/contato` (Route Handler), que revalida, aplica anti-spam e envia e-mail via **Resend** com template **React Email** (`emails/ContactLead.tsx`). Provedor isolado em `lib/email.ts` para troca fácil (ex.: Nodemailer/SMTP). Destino e remetente configuráveis por env (`CONTACT_TO`) e conteúdo.
- **Rationale**: Resend + React Email são modernos, com ótima entregabilidade e DX; rodam bem em serverless (Vercel). Validação compartilhada cliente/servidor evita divergência (FR-012). Em falha, resposta de erro estruturada para a UI exibir alternativa de contato preservando o texto (FR-014/SC-005).
- **Alternatives considered**: Formspree/EmailJS (client-only, expõe configuração e dificulta anti-spam server-side); Nodemailer + SMTP genérico (mantido como alternativa documentada em `lib/email.ts`); mailto: (sai do site, sem confirmação/anti-spam).

## D7. Proteção anti-spam (FR-015)

- **Decision**: Defesa em camadas: (1) **honeypot** (campo oculto), (2) **time-trap** (rejeita envios em < ~2 s), (3) **rate limiting** por IP na Route Handler (`lib/rate-limit.ts`), (4) **Cloudflare Turnstile** opcional (chaves de env) verificado no servidor.
- **Rationale**: Honeypot + time-trap barram a maioria dos bots sem atrito nem chave. Turnstile é gratuito, sem puzzles e amigável à LGPD (sem rastreamento), ativável por cliente quando necessário. Rate limit contém abuso repetido (edge case de spam).
- **Alternatives considered**: Google reCAPTCHA (rastreamento, pior para privacidade/LGPD); hCaptcha (alternativa válida, fica documentada).

## D8. Localização e rotas (FR-016/017/018)

- **Decision**: **Facade** de mapa: placeholder estático estilizado que, ao clique, carrega um `iframe` do OpenStreetMap (`openstreetmap.org/export/embed.html`) com base em coordenadas do conteúdo. Botão "Como chegar" usa URL universal de rotas (`https://www.google.com/maps/dir/?api=1&destination=<lat,lng|endereço>`), que abre o app nativo no mobile. Endereço textual + horários sempre renderizados.
- **Rationale**: Sem chave de API (mantém o template plug-and-play por cliente). Facade evita custo de LCP do iframe até a interação (SC-002). Endereço e link de rotas funcionam mesmo se o mapa não carregar (FR-018). `lib/hours.ts` calcula aberto/fechado via `Intl`/horários configurados (US3 cenário 4).
- **Alternatives considered**: Google Maps Embed/JS API (exige chave por cliente — documentado como opção premium); react-leaflet com tiles (mais JS no cliente que o iframe facade para o ganho).

## D9. Tipografia, ícones e "não parecer site de IA" (FR-023)

- **Decision**: `next/font` self-hosted com par tipográfico de caráter — display **serifada elegante** (ex.: Fraunces/Cormorant) para títulos + **sans** legível (ex.: Inter) para corpo. Ícones de traço com **lucide-react**. Sem emojis decorativos; espaçamento generoso, grid editorial, fotografia em destaque.
- **Rationale**: Pares serif+sense e ritmo editorial fogem do visual genérico de template de IA; self-hosting evita FOUT e melhora performance/privacidade. Ícones de traço dão sofisticação sem emojis (pedido do usuário).
- **Alternatives considered**: Fonte única sans (mais genérico); Google Fonts via CDN (privacidade/latência piores); emojis como ícones (rejeitado pelo usuário).

## D10. Acessibilidade e responsividade (FR-024/025, SC-003/006)

- **Decision**: HTML semântico + landmarks, foco visível, navegação por teclado, `alt` derivado do conteúdo, contraste AA validado contra a paleta do cliente, `prefers-reduced-motion`. Layout mobile-first (320 px → 1920 px) com container fluido e tipografia responsiva. Verificação automatizada com **axe-core** (Playwright) e **Lighthouse CI**.
- **Rationale**: Requisitos explícitos (FR-024/025) e métricas (SC-003/006). Validar contraste na fase de tema previne regressão quando o cliente troca a paleta.
- **Alternatives considered**: Auditoria só manual (não repetível — automatizar reduz risco de regressão entre trocas de cliente).

## D11. SEO, metadados e compartilhamento

- **Decision**: Metadata API do Next (title/description/Open Graph/JSON-LD `LocalBusiness`/`Florist`) populados pelo conteúdo; `opengraph-image.tsx` gera imagem social com a marca; `sitemap.ts`/`robots.ts`.
- **Rationale**: Floricultura é negócio local — `LocalBusiness`/`Florist` + endereço/horários melhoram descoberta. OG por negócio melhora o compartilhamento ao apresentar para clientes.
- **Alternatives considered**: Sem dados estruturados (perde rich results locais).

## D12. Deploy, ambiente e qualidade

- **Decision**: Deploy Vercel (Route Handler serverless). Segredos em env (`.env.example` versionado, valores não). Tooling: ESLint + Prettier, Vitest + RTL, Playwright (E2E/a11y), Lighthouse CI. Validação do conteúdo roda no build (falha cedo se o schema do cliente estiver incompleto).
- **Rationale**: Vercel é o caminho natural do Next; validar conteúdo no build protege a troca por cliente (SC-004) contra publicar com dados faltando.
- **Alternatives considered**: Netlify/Cloudflare Pages (viáveis; functions equivalentes para o endpoint — documentado); export estático puro (incompatível com a Route Handler de e-mail).

---

## Resumo das decisões

| # | Tema | Decisão |
|---|------|---------|
| D1 | Framework | Next.js 15 App Router + React 19 + TS |
| D2 | Conteúdo | `site.config.ts` único, validado por Zod |
| D3 | Tema | Paleta do cliente → CSS vars (Tailwind v4) |
| D4 | Animação | Motion (UI only), respeita reduced-motion |
| D5 | WhatsApp | Links `wa.me` com mensagem pré-preenchida |
| D6 | E-mail | Form RHF+Zod → `/api/contato` → Resend + React Email |
| D7 | Anti-spam | Honeypot + time-trap + rate limit + Turnstile opcional |
| D8 | Mapa/rotas | Facade OSM (sem chave) + URL universal de rotas |
| D9 | Visual | next/font serif+sans, lucide-react, sem emojis |
| D10 | A11y/Responsivo | WCAG AA, 320–1920 px, axe + Lighthouse |
| D11 | SEO | Metadata + JSON-LD LocalBusiness/Florist + OG |
| D12 | Deploy/QA | Vercel, env secrets, Vitest/Playwright/LHCI |

Nenhum item `NEEDS CLARIFICATION` remanescente. Pronto para Phase 1.

# Phase 1 — Data Model

**Feature**: Landing Page de Floricultura (Template Reutilizável) · **Date**: 2026-06-22

Não há banco de dados. O "modelo de dados" é o **conteúdo do site** (uma estrutura tipada validada por Zod, vivendo em `src/content/site.config.ts`) mais o **payload transitório do formulário de contato** (validado e enviado por e-mail, não persistido). Tipos derivados do schema via `z.infer`.

Convenções: `?` = campo opcional (sua ausência omite o elemento de UI — FR-004). Validações descritas são as regras Zod a implementar.

---

## Entidade raiz: `SiteContent`

Objeto único exportado pelo arquivo de conteúdo. Agrega todas as entidades abaixo.

| Campo | Tipo | Obrig. | Regras / Notas |
|-------|------|:---:|----------------|
| `business` | `BusinessProfile` | sim | Identidade do negócio |
| `owner` | `Owner` | sim | Dono (FR-019) |
| `theme` | `Theme` | sim | Paleta/marca → CSS vars (FR-003) |
| `contact` | `ContactChannels` | sim | WhatsApp/e-mail/telefone/redes |
| `location` | `Location` | sim | Endereço/mapa/horários (FR-016) |
| `services` | `ServiceOffering[]` | sim | ≥ 1 ocasião (FR-007) |
| `portfolio` | `PortfolioItem[]` | sim | ≥ 1 arranjo (FR-005) |
| `testimonials` | `Testimonial[]?` | não | Seção omitida se vazio/ausente (FR-020/FR-004) |
| `about` | `AboutContent?` | não | Texto institucional da loja |
| `seo` | `SeoMeta?` | não | Defaults derivados de `business` se ausente |
| `privacy` | `PrivacyContent` | sim | Texto/contato do controlador (LGPD — FR-028) |

---

## `BusinessProfile`
Identidade da floricultura.

| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `name` | string | sim | 1–60 chars |
| `tagline` | string | sim | slogan curto (≤ 120) |
| `description` | string | sim | proposta de valor (parágrafo) |
| `logo` | `ImageRef` | sim | logotipo |
| `foundedYear` | number? | não | ano (1900–ano atual) |
| `socialProof` | string? | não | ex.: "+10 anos", "+5 mil entregas" |

## `Owner`
Pessoa por trás do negócio (credibilidade).

| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `name` | string | sim | |
| `role` | string? | não | ex.: "Florista e fundadora" |
| `bio` | string | sim | história (1–3 parágrafos) |
| `photos` | `ImageRef[]` | sim | ≥ 1 foto (FR-019) |

## `Theme`
Marca → tokens de tema (FR-003). Cores em hex.

| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `primary` | string (hex) | sim | cor de marca; contraste AA validado |
| `secondary` | string (hex)? | não | default derivado de `primary` |
| `accent` | string (hex)? | não | destaques/CTA |
| `neutralDark` | string (hex)? | não | texto |
| `neutralLight` | string (hex)? | não | fundo |
| `fontDisplay` | enum? | não | fonte de títulos (lista curada) |
| `fontBody` | enum? | não | fonte de corpo (lista curada) |

**Regra**: combinações texto/fundo resultantes devem atingir contraste WCAG AA (validado em teste — SC-006).

## `ContactChannels`
Canais de contato (FR-008/011/013).

| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `whatsapp` | string (E.164) | sim | regex `^\+?[1-9]\d{7,14}$` (FR-008) |
| `whatsappDefaultMessage` | string? | não | mensagem pré-preenchida base (FR-009) |
| `email` | string (email) | sim | destino do formulário (FR-013) |
| `phone` | string? | não | telefone para ligação |
| `socials` | `SocialLink[]?` | não | omitido se vazio (FR-004) |

`SocialLink`: `{ platform: enum('instagram'|'facebook'|'tiktok'|'youtube'|'pinterest'|'other'), url: string(url), label?: string }`.

## `Location`
Localização e horários (FR-016/017/018).

| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `addressLine` | string | sim | logradouro/número |
| `city` | string | sim | |
| `state` | string | sim | UF |
| `postalCode` | string? | não | CEP |
| `coordinates` | `{ lat: number; lng: number }?` | não | habilita mapa OSM; sem ela usa-se busca por endereço no link de rotas (FR-018) |
| `mapZoom` | number? | não | default 15 |
| `hours` | `BusinessHours` | sim | horários (US3 cenário 4) |
| `directionsNote` | string? | não | ponto de referência |

### `BusinessHours`
- `weekly`: lista por dia da semana (0–6) com 0..N intervalos `{ open: "HH:MM", close: "HH:MM" }` (suporta fechado e intervalos múltiplos, ex.: almoço).
- `timezone`: string IANA (default `America/Sao_Paulo`).
- `exceptions?`: `{ date: "YYYY-MM-DD", closed?: boolean, intervals?: Interval[], note?: string }[]` (feriados).
- **Regra**: `open < close` por intervalo; cálculo aberto/fechado por `lib/hours.ts` no timezone informado.

## `ServiceOffering`
Serviço por ocasião (FR-007).

| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `id` | string (slug) | sim | único na lista |
| `occasion` | enum | sim | `casamento`|`aniversario`|`condolencias`|`datas`|`corporativo`|`assinatura`|`outro` |
| `title` | string | sim | |
| `description` | string | sim | |
| `image` | `ImageRef?` | não | |
| `icon` | enum? | não | ícone lucide (sem emoji) |

## `PortfolioItem`
Arranjo/produto da vitrine (FR-005/007). Não-transacional (sem checkout).

| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `id` | string (slug) | sim | único |
| `name` | string | sim | |
| `description` | string? | não | |
| `images` | `ImageRef[]` | sim | ≥ 1 |
| `category` | enum (= `occasion`) | sim | agrupa por ocasião (FR-007) |
| `priceFrom` | number? | não | "a partir de" (BRL); omitido se ausente |
| `featured` | boolean? | não | destaque no hero/seção |

## `Testimonial`
Depoimento (FR-020). Lista inteira opcional.

| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `author` | string | sim | |
| `quote` | string | sim | |
| `rating` | number? | não | inteiro 1–5 |
| `avatar` | `ImageRef?` | não | |
| `occasion` | string? | não | contexto |

## `AboutContent`
| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `headline` | string | sim | |
| `body` | string | sim | |
| `highlights` | `{ label: string; value: string }[]?` | não | ex.: diferenciais |
| `image` | `ImageRef?` | não | |

## `PrivacyContent` (LGPD — FR-028)
| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `controllerName` | string | sim | controlador dos dados |
| `controllerContact` | string (email) | sim | canal do titular |
| `policyBody` | string | sim | texto exibido em `/privacidade` |
| `consentLabel` | string? | não | default: aviso padrão de consentimento |
| `lastUpdated` | string (YYYY-MM-DD) | sim | |

## `SeoMeta`
| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `title` | string? | não | default = `business.name` + tagline |
| `description` | string? | não | default = `business.description` |
| `keywords` | string[]? | não | |
| `ogImage` | `ImageRef?` | não | senão gera via `opengraph-image.tsx` |
| `canonicalUrl` | string(url)? | não | |

## Tipo compartilhado: `ImageRef`
| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `src` | string | sim | caminho em `/content/...` ou URL |
| `alt` | string | sim | obrigatório (acessibilidade — FR-025) |
| `width` | number? | não | dica p/ `next/image` |
| `height` | number? | não | dica p/ `next/image` |

---

## Entidade transitória: `ContactSubmission` (não persistida)
Payload do `POST /api/contato`. Validado por Zod no cliente e no servidor; detalhes no contrato [contracts/contact-api.md](./contracts/contact-api.md).

| Campo | Tipo | Obrig. | Regras |
|-------|------|:---:|--------|
| `name` | string | sim | 2–80 chars (FR-011) |
| `email` | string (email)? | condicional | obrigatório `email` **ou** `phone` (FR-011) |
| `phone` | string? | condicional | ver acima |
| `message` | string | sim | 10–2000 chars |
| `interestId` | string? | não | id de portfólio/serviço de origem (FR-009 contexto) |
| `consent` | boolean (literal true) | sim | consentimento LGPD obrigatório (FR-028) |
| `_hp` | string (vazio) | sim* | honeypot: deve vir vazio (anti-spam — FR-015) |
| `_t` | number | sim* | timestamp de render; rejeita < ~2 s (time-trap) |
| `turnstileToken` | string? | condicional | exigido se Turnstile habilitado |

`*` campos de defesa; nunca exibidos ao usuário.

---

## Mapa Entidade → Requisitos

| Entidade/campo | Requisitos atendidos |
|----------------|----------------------|
| `SiteContent` (arquivo único) | FR-001, FR-002, SC-004 |
| campos `?` opcionais | FR-004 |
| `Theme` | FR-003, SC-006 |
| `portfolio` + `category` | FR-005, FR-007 |
| `services.occasion` | FR-007 |
| `contact.whatsapp*` | FR-008, FR-009, FR-010 |
| `ContactSubmission` + `/api/contato` | FR-011..FR-015, FR-028, SC-005 |
| `location` + `hours` | FR-016, FR-017, FR-018 |
| `owner` | FR-019 |
| `testimonials` | FR-020 |
| `ImageRef.alt` | FR-025, FR-026 |
| `privacy` + `consent` | FR-028 |

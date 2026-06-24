# Landing Page de Floricultura — Template Reutilizável

Landing page de página única para floricultura, construída como **template**: todo
o conteúdo de um negócio vive em **um único arquivo** (`src/content/site.config.ts`),
separado do layout. Para apresentar a um novo cliente, troque o conteúdo e os assets
e republique — sem tocar no layout.

> Stack: **Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
> Motion** (animações de UI) · **Zod** (validação) · **Resend + React Email**
> (formulário → e-mail) · **OpenStreetMap** (mapa, sem chave de API).

## Pré-requisitos

- Node.js 22+ (testado com Node 24)
- npm (ou pnpm/yarn — ajuste os comandos)

## Começando

```bash
npm install
cp .env.example .env.local   # preencha RESEND_API_KEY e CONTACT_TO
npm run dev                  # http://localhost:3000
```

### Variáveis de ambiente

| Variável | Obrigatória | Para quê |
|----------|:-----------:|----------|
| `RESEND_API_KEY` | sim (form em produção) | Envio de e-mail via [Resend](https://resend.com) |
| `CONTACT_TO` | sim | E-mail da loja que recebe os leads |
| `CONTACT_FROM` | recomendado | Remetente verificado no Resend |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET` | não | Anti-spam [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) (honeypot + time-trap já funcionam sem ele) |
| `NEXT_PUBLIC_SITE_URL` | recomendado | URL pública (SEO/sitemap/OG) |

## Scripts

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Desenvolvimento |
| `npm run build` | Build de produção — **valida o conteúdo** (Zod) e falha se faltar campo |
| `npm start` | Servir o build |
| `npm run validate:content` | Valida o conteúdo sem buildar |
| `npm test` | Testes unitários/componente (Vitest) |
| `npm run test:e2e` | Testes E2E (Playwright — requer `npx playwright install`) |
| `npm run lint` | ESLint |
| `npm run lhci` | Lighthouse CI |

## Trocar o conteúdo por cliente

Veja o guia passo a passo em [docs/reconfiguracao.md](docs/reconfiguracao.md). Em resumo:

1. Edite `src/content/site.config.ts` (ou troque o `demoContent` por outro dataset).
2. Coloque imagens em `public/content/` e referencie nos campos `src`.
3. `npm run build` — se algo obrigatório faltar, o build aponta o campo.

Os placeholders de imagem são gerados por `node scripts/gen-placeholders.mjs` —
substitua-os por fotos reais do cliente.

## Estrutura

```
src/
├── app/            # rotas (page, layout, /api/contato, /privacidade, sitemap, robots, og-image)
├── components/
│   ├── sections/   # Hero, Sobre, Portfolio, Servicos, Dono, Depoimentos, Localizacao, Contato, Nav, Footer
│   ├── ui/         # primitivos (Container, Button, Media, FloatingContact)
│   └── motion/     # animações (respeitam prefers-reduced-motion)
├── content/        # ★ site.config.ts (fonte única) + schema.ts (Zod) + demo/demo-b
├── lib/            # whatsapp, maps, hours, email, theme, rate-limit, contact-schema
└── emails/         # template do lead (React Email)
```

## Deploy (Vercel)

1. Importe o repositório na [Vercel](https://vercel.com).
2. Defina as variáveis de ambiente (acima).
3. Deploy. A rota `/api/contato` roda como função serverless.

Também funciona em Netlify/Cloudflare Pages (funções equivalentes para o endpoint).

## Acessibilidade & performance

- WCAG 2.1 AA nos fluxos principais; navegação por teclado; foco visível; `alt` obrigatório.
- `prefers-reduced-motion` desativa animações não essenciais.
- Imagens otimizadas (`next/image`), mapa em *facade* (carrega no clique).
- Metas: LCP ≤ 2,5 s, CLS < 0,1 (veja `lighthouserc.json`).

## LGPD

O formulário exige consentimento explícito antes do envio e linka a Política de
Privacidade (`/privacidade`), populada por `privacy` no conteúdo. Os leads são
apenas enviados por e-mail — nada é armazenado.

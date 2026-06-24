# Como trocar o conteúdo por cliente

Este template foi feito para ser reapresentado a vários clientes trocando **apenas
o conteúdo** — nunca o layout (FR-002 / SC-004). Meta: reconfigurar em < 30 minutos.

## Passo a passo

1. **Abra** `src/content/site.config.ts`. É a fonte única de verdade.
2. **Edite** os campos com os dados do cliente (use o autocompletar do editor — os
   tipos vêm do schema). Comece por: `business`, `owner`, `theme`, `contact`,
   `location`, `services`, `portfolio`, `privacy`. Opcionais (`about`,
   `testimonials`, `seo`) podem ser omitidos — a seção some sozinha (FR-004).
3. **Troque as imagens** em `public/content/` (logo, foto do dono, arranjos) e
   aponte os campos `src`/`alt`. O `alt` é obrigatório (acessibilidade).
4. **Ajuste as cores** em `theme` — toda a identidade (botões, destaques, rodapé,
   OG image) se adapta automaticamente via CSS variables (FR-003).
5. **Valide**: `npm run validate:content` (rápido) ou `npm run build`. Se faltar
   um campo obrigatório, a saída aponta exatamente o caminho (ex.:
   `contact.whatsapp: Telefone deve estar em formato internacional (E.164)`).
6. **Publique**: `npm run build` + deploy.

## Trocar o dataset inteiro (exemplo)

Há um segundo conjunto pronto (`src/content/demo-b`) que demonstra a troca total.
Para vê-lo, edite `src/content/site.config.ts`:

```ts
// import { demoContent } from "@/content/demo";
import { demoContentB as demoContent } from "@/content/demo-b";

export const siteContent = parseSiteContent(demoContent);
```

Recarregue: nome, paleta (verde → bordô), contatos, localização (São Paulo →
Recife) e portfólio mudam por completo — o layout permanece idêntico.

## Checklist de aprovação

- [ ] Nome, slogan e descrição do negócio
- [ ] Logo + paleta de cores (`theme`)
- [ ] Foto(s) e bio do dono
- [ ] WhatsApp (E.164, ex.: `+5511999998888`) e e-mail de destino
- [ ] Endereço + coordenadas + horários
- [ ] Serviços por ocasião e arranjos do portfólio (com imagens e `alt`)
- [ ] Depoimentos (se houver)
- [ ] Política de privacidade (`privacy`) e e-mail do controlador
- [ ] `npm run build` sem erros
- [ ] Conferir no celular e no desktop

## Dicas

- **Sem campo = sem seção**: deixar `testimonials`/`about`/`socials` de fora apenas
  oculta a parte correspondente, sem buracos no layout.
- **WhatsApp**: o número precisa estar habilitado para receber mensagens.
- **E-mail**: configure `RESEND_API_KEY` e `CONTACT_TO` (e idealmente
  `CONTACT_FROM` com domínio verificado) para o formulário entregar de fato.
- **Fuso da loja**: ajuste `location.hours.timezone` (ex.: `America/Recife`) para o
  indicador "Aberto/Fechado agora" ficar correto.

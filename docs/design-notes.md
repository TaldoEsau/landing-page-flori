# Notas de design (FR-023 — profissional, sem cara de "site de IA")

Decisões para fugir do visual genérico e manter um resultado limpo e profissional.

## Princípios

- **Sem emojis decorativos**. Ícones são de traço (lucide-react), usados com parcimônia.
- **Par tipográfico com caráter**: display **serifada** (Fraunces) para títulos +
  **sans** legível (Inter) para corpo. Self-hosted via `next/font` (sem FOUT).
- **Ritmo editorial**: espaçamento generoso (seções `py-20/28`), largura de leitura
  controlada (`max-w-2xl` em textos), `text-balance`/`text-pretty` em títulos e parágrafos.
- **Paleta temática de floricultura** dirigida pela marca do cliente (verde botânico,
  acento quente), aplicada por tokens — nunca cores "default" de framework.
- **Fotografia em destaque** com cantos arredondados suaves e `ring`/sombra discretas.
- **Movimento sutil**: reveal-on-scroll e hover de baixa amplitude (transform/opacity),
  sempre respeitando `prefers-reduced-motion`. Nada de animação chamativa.

## Hierarquia de seções

Hero → Sobre → Portfólio (filtro por ocasião) → Serviços → Dono → Depoimentos →
Localização → Contato → Rodapé. Ordem pensada para conduzir do encantamento à
credibilidade e à conversão.

## Acessibilidade como parte do design

- Contraste AA validado contra a paleta do cliente (teste `theme.test.ts`).
- Foco visível consistente; navegação por teclado; landmarks semânticos.
- Alvos de toque confortáveis (botões `rounded-full`, área ≥ 44px).

## Checklist anti-"IA genérica"

- [ ] Nenhum emoji em headings/CTAs
- [ ] Tipografia serif+sans (não uma sans única padrão)
- [ ] Cores da marca, não cinzas/roxos default
- [ ] Imagens reais do cliente (placeholders só na demo)
- [ ] Microcópia em pt-BR natural, específica de floricultura
- [ ] Espaçamento e alinhamento consistentes (grid editorial)

> Para uma auditoria formal, rode `/design-is` sobre o resultado renderizado.

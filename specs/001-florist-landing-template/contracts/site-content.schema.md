# Contract — Site Content Schema

**Arquivo**: `src/content/schema.ts` (schema Zod) consumido por `src/content/site.config.ts`.
**Propósito**: contrato entre o **conteúdo de um negócio** e o **layout**. O layout só lê `SiteContent`; trocar de cliente = trocar o objeto que satisfaz este contrato (FR-001/FR-002).

## Garantias do contrato

1. **Validação no build/import**: `site.config.ts` chama `siteContentSchema.parse(raw)` e exporta o resultado tipado. Conteúdo incompleto/ inválido **falha o build** com mensagem apontando o campo (protege a troca por cliente — SC-004).
2. **Tipos derivados**: `export type SiteContent = z.infer<typeof siteContentSchema>` — autocompletar no layout, sem tipos duplicados.
3. **Opcionalidade ⇒ omissão de UI**: todo campo/array opcional ausente faz a seção/elemento correspondente não renderizar, sem placeholder (FR-004).
4. **Acessibilidade obrigatória**: todo `ImageRef.alt` é `string` não vazia (FR-025).
5. **Contraste**: `theme` passa por verificação de contraste AA em teste unitário (SC-006); falha sinaliza paleta inadequada do cliente.

## Forma (resumo — detalhe de campos em [data-model.md](../data-model.md))

```ts
// Esboço de contrato (referência; implementação em src/content/schema.ts)
siteContentSchema = z.object({
  business:     businessProfileSchema,
  owner:        ownerSchema,
  theme:        themeSchema,
  contact:      contactChannelsSchema,
  location:     locationSchema,
  services:     z.array(serviceOfferingSchema).min(1),
  portfolio:    z.array(portfolioItemSchema).min(1),
  testimonials: z.array(testimonialSchema).optional(),
  about:        aboutContentSchema.optional(),
  seo:          seoMetaSchema.optional(),
  privacy:      privacyContentSchema,
});
```

## Regras de validação-chave (devem ter teste unitário)

- `contact.whatsapp` casa `^\+?[1-9]\d{7,14}$` (E.164).
- `contact.email` e `privacy.controllerContact` são e-mails válidos.
- `services[].id` e `portfolio[].id` são únicos dentro da respectiva lista.
- `portfolio[].category` ∈ mesmo enum de `services[].occasion`.
- `location.hours.weekly[].intervals[]`: `open < close`; `timezone` IANA válido.
- `ImageRef.alt` não vazio.
- `priceFrom` (se presente) ≥ 0.

## Critérios de aceitação do contrato

- [ ] Conteúdo de demo (`src/content/demo/`) valida sem erros (FR-027).
- [ ] Remover um campo obrigatório faz `parse` lançar erro claro com o caminho do campo.
- [ ] Omitir `testimonials`/`socials`/`about` renderiza a página sem lacunas (FR-004).
- [ ] Trocar `theme.primary` repinta todas as seções via CSS vars (FR-003).
- [ ] Substituir todo o objeto pelos dados de outro negócio reflete 100% na página sem editar layout (FR-002/SC-004).

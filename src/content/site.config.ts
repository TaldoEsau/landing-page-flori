import { parseSiteContent } from "@/content/schema";
import { demoContent } from "@/content/demo";

/**
 * ★ PONTO ÚNICO DE TROCA POR CLIENTE ★
 *
 * Para apresentar a landing a um novo cliente:
 *   1. Edite o conteúdo abaixo (ou substitua `demoContent` pelo dataset do cliente).
 *   2. Coloque as imagens em /public/content e referencie-as nos campos `src`.
 *   3. Rode `npm run build` — se faltar algum campo obrigatório, o build falha
 *      apontando exatamente o caminho do campo (validação Zod).
 *
 * Nenhum componente/layout precisa ser tocado.
 */
export const siteContent = parseSiteContent(demoContent);

export type { SiteContent } from "@/content/schema";

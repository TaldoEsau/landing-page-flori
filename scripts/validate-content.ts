/**
 * Valida o conteúdo do site contra o schema Zod (SC-004).
 * Uso: npm run validate:content
 * Obs.: `npm run build` também valida (site.config.ts roda parseSiteContent na
 * importação) — este script dá um retorno rápido sem precisar buildar.
 */
import { ZodError } from "zod";

async function main() {
  try {
    const { siteContent } = await import("../src/content/site.config");
    console.log(
      `✓ Conteúdo válido: ${siteContent.business.name} — ` +
        `${siteContent.portfolio.length} arranjos, ${siteContent.services.length} serviços.`,
    );
  } catch (err) {
    if (err instanceof ZodError) {
      console.error("✗ Conteúdo inválido:");
      for (const issue of err.issues) {
        console.error(`  - ${issue.path.join(".") || "(raiz)"}: ${issue.message}`);
      }
    } else {
      console.error("✗ Erro ao validar conteúdo:", err);
    }
    process.exit(1);
  }
}

void main();

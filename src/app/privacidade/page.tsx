import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteContent } from "@/content/site.config";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  robots: { index: true, follow: true },
};

export default function PrivacidadePage() {
  const { privacy, business } = siteContent;
  const updated = new Date(privacy.lastUpdated + "T00:00:00").toLocaleDateString("pt-BR");

  return (
    <main className="py-16 sm:py-24">
      <Container className="max-w-2xl">
        <Link href="/#contato" className="inline-flex items-center gap-2 text-sm text-brand hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar ao site
        </Link>
        <h1 className="mt-6 font-display text-4xl font-semibold">Política de Privacidade</h1>
        <p className="mt-2 text-sm text-ink/55">Última atualização: {updated}</p>

        <div className="mt-8 space-y-4 leading-relaxed text-ink/80">
          {privacy.policyBody.split("\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-black/5 bg-black/[0.02] p-6 text-sm">
          <h2 className="font-display text-lg font-semibold">Controlador dos dados</h2>
          <p className="mt-2 text-ink/75">{privacy.controllerName}</p>
          <p className="text-ink/75">
            Contato:{" "}
            <a href={`mailto:${privacy.controllerContact}`} className="text-brand underline">
              {privacy.controllerContact}
            </a>
          </p>
          <p className="mt-2 text-ink/55">
            {business.name} trata seus dados conforme a Lei Geral de Proteção de Dados (LGPD).
          </p>
        </div>
      </Container>
    </main>
  );
}

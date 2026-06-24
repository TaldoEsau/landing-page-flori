import { Flower2, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/motion";
import { Show } from "@/lib/optional";
import type { ImageRef } from "@/content/schema";

export function Hero({
  businessName,
  tagline,
  socialProof,
  whatsappHref,
  image,
}: {
  businessName: string;
  tagline: string;
  socialProof?: string;
  whatsappHref: string;
  image: ImageRef;
}) {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-secondary/[0.06] to-transparent" />
      <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div>
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-surface px-4 py-1.5 text-sm text-ink/70">
              <Flower2 className="h-4 w-4 text-brand-accent" aria-hidden="true" />
              {businessName}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-balance font-display text-4xl font-medium leading-[1.1] sm:text-5xl lg:text-6xl">
              {tagline}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-ink/70">
              Arranjos autorais montados à mão, com flores frescas selecionadas todos os dias.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <LinkButton
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                variant="primary"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Pedir um orçamento
              </LinkButton>
              <LinkButton href="#portfolio" size="lg" variant="outline">
                Ver arranjos
              </LinkButton>
            </div>
          </Reveal>
          <Show when={socialProof}>
            <Reveal delay={0.2}>
              <p className="mt-8 text-sm text-ink/55">{socialProof}</p>
            </Reveal>
          </Show>
        </div>

        <Reveal delay={0.1} className="lg:justify-self-end">
          <Media
            image={image}
            aspect="4 / 3"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="rounded-3xl shadow-xl ring-1 ring-black/5"
          />
        </Reveal>
      </Container>
    </section>
  );
}

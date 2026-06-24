import { Container, Section } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/motion";
import { hasItems, Show } from "@/lib/optional";
import type { z } from "zod";
import type { aboutContentSchema } from "@/content/schema";

type About = z.infer<typeof aboutContentSchema>;

export function Sobre({ about }: { about: About }) {
  return (
    <Section id="sobre" surface="muted">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Show when={about.image}>
          <Reveal>
            {about.image ? (
              <Media
                image={about.image}
                aspect="5 / 4"
                className="rounded-3xl shadow-lg ring-1 ring-black/5"
              />
            ) : null}
          </Reveal>
        </Show>
        <Reveal delay={0.05}>
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-brand-accent">
            Sobre o ateliê
          </p>
          <h2 className="text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
            {about.headline}
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-ink/75">{about.body}</p>

          <Show when={hasItems(about.highlights)}>
            <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {about.highlights?.map((h) => (
                <div key={h.label}>
                  <dt className="font-display text-2xl font-semibold text-brand">{h.value}</dt>
                  <dd className="mt-1 text-sm text-ink/60">{h.label}</dd>
                </div>
              ))}
            </dl>
          </Show>
        </Reveal>
      </Container>
    </Section>
  );
}

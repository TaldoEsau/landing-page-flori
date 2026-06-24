import { Container, Section } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/motion";
import type { z } from "zod";
import type { ownerSchema } from "@/content/schema";

type Owner = z.infer<typeof ownerSchema>;

export function Dono({ owner }: { owner: Owner }) {
  return (
    <Section id="dono">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
        <Reveal>
          <Media
            image={owner.photos[0]}
            aspect="4 / 5"
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="rounded-3xl shadow-lg ring-1 ring-black/5"
          />
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-brand-accent">
            Quem está por trás
          </p>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{owner.name}</h2>
          {owner.role ? <p className="mt-1 text-ink/60">{owner.role}</p> : null}
          <p className="mt-6 text-pretty text-lg leading-relaxed text-ink/75">{owner.bio}</p>

          {owner.photos.length > 1 ? (
            <div className="mt-6 flex gap-4">
              {owner.photos.slice(1, 3).map((p, i) => (
                <Media
                  key={i}
                  image={p}
                  aspect="1 / 1"
                  sizes="120px"
                  className="w-28 rounded-xl ring-1 ring-black/5"
                />
              ))}
            </div>
          ) : null}
        </Reveal>
      </Container>
    </Section>
  );
}

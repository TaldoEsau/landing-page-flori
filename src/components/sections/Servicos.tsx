import {
  Heart,
  Gift,
  Flower2,
  Building2,
  CalendarHeart,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { StaggerGroup, StaggerItem } from "@/components/motion";
import type { z } from "zod";
import type { serviceOfferingSchema } from "@/content/schema";

type Service = z.infer<typeof serviceOfferingSchema>;

const ICONS: Record<string, LucideIcon> = {
  Heart,
  Gift,
  Flower2,
  Building2,
  CalendarHeart,
  Sparkles,
};

export function Servicos({ services }: { services: Service[] }) {
  return (
    <Section id="servicos">
      <Container>
        <SectionHeading
          eyebrow="O que fazemos"
          title="Flores para cada momento"
          description="Do grande dia às pequenas lembranças — cuidamos de cada ocasião com a mesma dedicação."
        />
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = (s.icon && ICONS[s.icon]) || Flower2;
            return (
              <StaggerItem key={s.id}>
                <article className="h-full rounded-2xl border border-black/5 bg-surface p-7 transition-shadow hover:shadow-md">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-pretty leading-relaxed text-ink/70">{s.description}</p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </Section>
  );
}

import { Star, Quote } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { StaggerGroup, StaggerItem } from "@/components/motion";
import type { z } from "zod";
import type { testimonialSchema } from "@/content/schema";

type Testimonial = z.infer<typeof testimonialSchema>;

export function Depoimentos({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <Section id="depoimentos" surface="brand">
      <Container>
        <SectionHeading eyebrow="Depoimentos" title="O que dizem nossos clientes" />
        <StaggerGroup className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <StaggerItem key={i}>
              <figure className="flex h-full flex-col rounded-2xl bg-white/10 p-7 ring-1 ring-white/15">
                <Quote className="h-7 w-7 opacity-50" aria-hidden="true" />
                {typeof t.rating === "number" ? (
                  <div className="mt-3 flex gap-0.5" aria-label={`${t.rating} de 5 estrelas`}>
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className="h-4 w-4"
                        fill={s < t.rating! ? "currentColor" : "none"}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                ) : null}
                <blockquote className="mt-4 flex-1 text-pretty leading-relaxed">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-medium">{t.author}</span>
                  {t.occasion ? <span className="opacity-70"> · {t.occasion}</span> : null}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}

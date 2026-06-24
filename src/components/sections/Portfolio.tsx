"use client";

import { useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { StaggerGroup, StaggerItem } from "@/components/motion";
import { buildWhatsappLink } from "@/lib/whatsapp";
import { OCCASION_LABELS, type Occasion, type PortfolioItem } from "@/content/schema";

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function Portfolio({
  items,
  whatsappNumber,
  whatsappDefaultMessage,
}: {
  items: PortfolioItem[];
  whatsappNumber: string;
  whatsappDefaultMessage?: string;
}) {
  const categories = useMemo(() => {
    const present = Array.from(new Set(items.map((i) => i.category))) as Occasion[];
    return present;
  }, [items]);

  const [active, setActive] = useState<Occasion | "todos">("todos");
  const filtered = active === "todos" ? items : items.filter((i) => i.category === active);

  return (
    <Section id="portfolio" surface="muted">
      <Container>
        <SectionHeading
          eyebrow="Portfólio"
          title="Alguns dos nossos arranjos"
          description="Cada peça é montada sob encomenda. Use como inspiração e fale com a gente para personalizar."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filtrar por ocasião">
          <FilterButton active={active === "todos"} onClick={() => setActive("todos")}>
            Todos
          </FilterButton>
          {categories.map((c) => (
            <FilterButton key={c} active={active === c} onClick={() => setActive(c)}>
              {OCCASION_LABELS[c]}
            </FilterButton>
          ))}
        </div>

        <StaggerGroup key={active} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const href = buildWhatsappLink(whatsappNumber, {
              defaultMessage: whatsappDefaultMessage,
              context: item.name,
            });
            return (
              <StaggerItem key={item.id}>
                <article className="group h-full overflow-hidden rounded-2xl border border-black/5 bg-surface">
                  <Media
                    image={item.images[0]}
                    aspect="1 / 1"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="p-5">
                    <p className="text-xs uppercase tracking-wider text-brand-accent">
                      {OCCASION_LABELS[item.category]}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold">{item.name}</h3>
                    {item.description ? (
                      <p className="mt-1 text-sm leading-relaxed text-ink/65">{item.description}</p>
                    ) : null}
                    <div className="mt-4 flex items-center justify-between">
                      {typeof item.priceFrom === "number" ? (
                        <span className="text-sm text-ink/70">
                          a partir de <strong>{brl.format(item.priceFrom)}</strong>
                        </span>
                      ) : (
                        <span />
                      )}
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Pedir "${item.name}" no WhatsApp`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Pedir
                      </a>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </Section>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm transition-colors ${
        active ? "bg-brand text-on-brand" : "border border-black/10 text-ink/70 hover:bg-black/[0.04]"
      }`}
    >
      {children}
    </button>
  );
}

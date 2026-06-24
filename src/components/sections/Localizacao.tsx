"use client";

import { useEffect, useState } from "react";
import { MapPin, Clock, Navigation, Map as MapIcon } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Reveal } from "@/components/motion";
import { formatAddress, buildDirectionsUrl, buildOsmEmbedUrl } from "@/lib/maps";
import { formatWeeklyHours, getOpenState, type OpenState } from "@/lib/hours";
import type { Location } from "@/content/schema";

export function Localizacao({ location }: { location: Location }) {
  const address = formatAddress(location);
  const directionsUrl = buildDirectionsUrl(location);
  const embedUrl = buildOsmEmbedUrl(location);
  const weekly = formatWeeklyHours(location.hours);

  // Calculado só no cliente para refletir o "agora" sem mismatch de hidratação.
  const [openState, setOpenState] = useState<OpenState | null>(null);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    setOpenState(getOpenState(location.hours));
  }, [location.hours]);

  return (
    <Section id="localizacao" surface="muted">
      <Container>
        <SectionHeading
          eyebrow="Onde estamos"
          title="Venha nos visitar"
          description="Estamos de portas abertas. Veja o endereço, os horários e trace sua rota."
        />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <div className="space-y-7">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-semibold">Endereço</h3>
                  <p className="mt-1 text-ink/75">{address}</p>
                  {location.directionsNote ? (
                    <p className="mt-1 text-sm text-ink/55">{location.directionsNote}</p>
                  ) : null}
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-on-brand transition-transform hover:-translate-y-0.5"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Como chegar
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="mt-1 h-6 w-6 shrink-0 text-brand" aria-hidden="true" />
                <div className="w-full">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-lg font-semibold">Horários</h3>
                    {openState ? (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          openState.isOpen
                            ? "bg-brand/15 text-brand"
                            : "bg-black/10 text-ink/60"
                        }`}
                      >
                        {openState.label}
                      </span>
                    ) : null}
                  </div>
                  <dl className="mt-3 space-y-1.5 text-sm">
                    {weekly.map((w) => (
                      <div key={w.day} className="flex justify-between gap-4 border-b border-black/5 pb-1.5">
                        <dt className="text-ink/70">{w.day}</dt>
                        <dd className="text-ink/85">{w.text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            {embedUrl ? (
              <div className="relative h-full min-h-[320px] overflow-hidden rounded-3xl ring-1 ring-black/5">
                {showMap ? (
                  <iframe
                    title={`Mapa — ${address}`}
                    src={embedUrl}
                    loading="lazy"
                    className="h-full w-full"
                    style={{ border: 0, minHeight: 320 }}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowMap(true)}
                    className="flex h-full min-h-[320px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand/10 to-brand-accent/10 text-brand transition-colors hover:from-brand/15"
                  >
                    <MapIcon className="h-9 w-9" aria-hidden="true" />
                    <span className="font-medium">Carregar mapa interativo</span>
                    <span className="text-sm text-ink/55">Clique para ver no mapa</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="flex h-full min-h-[280px] items-center justify-center rounded-3xl bg-brand/5 p-8 text-center text-ink/60 ring-1 ring-black/5">
                Use o botão “Como chegar” para abrir a rota no seu aplicativo de mapas.
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

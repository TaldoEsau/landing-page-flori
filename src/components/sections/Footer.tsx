import Image from "next/image";
import { Instagram, Facebook, Youtube, MessageCircle, Link2, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { hasItems } from "@/lib/optional";
import type { z } from "zod";
import type { socialLinkSchema, ImageRef } from "@/content/schema";

type Social = z.infer<typeof socialLinkSchema>;

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  whatsapp: MessageCircle,
};

export function Footer({
  businessName,
  logo,
  tagline,
  socials,
  privacyHref = "/privacidade",
}: {
  businessName: string;
  logo: ImageRef;
  tagline: string;
  socials?: Social[];
  privacyHref?: string;
}) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-secondary text-white/80">
      <Container className="py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <Image src={logo.src} alt={logo.alt} width={36} height={36} className="h-9 w-9" />
              <span className="font-display text-lg font-medium text-white">{businessName}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/60">{tagline}</p>
          </div>

          {hasItems(socials) ? (
            <nav aria-label="Redes sociais" className="flex gap-3">
              {socials.map((s) => {
                const Icon = SOCIAL_ICONS[s.platform] ?? Link2;
                return (
                  <a
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label ?? s.platform}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                );
              })}
            </nav>
          ) : null}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {businessName}. Todos os direitos reservados.
          </p>
          <a href={privacyHref} className="hover:text-white/80">
            Política de Privacidade
          </a>
        </div>
      </Container>
    </footer>
  );
}

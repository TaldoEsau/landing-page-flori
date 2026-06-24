"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import type { ImageRef } from "@/content/schema";

interface NavLink {
  href: string;
  label: string;
}

const LINKS: NavLink[] = [
  { href: "#sobre", label: "Sobre" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#servicos", label: "Serviços" },
  { href: "#localizacao", label: "Onde estamos" },
  { href: "#contato", label: "Contato" },
];

export function Nav({
  businessName,
  logo,
  whatsappHref,
}: {
  businessName: string;
  logo: ImageRef;
  whatsappHref: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-surface/85 backdrop-blur-md">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a href="#inicio" className="flex items-center gap-2.5" aria-label={`${businessName} — início`}>
          <Image src={logo.src} alt={logo.alt} width={36} height={36} className="h-9 w-9" />
          <span className="font-display text-lg font-medium tracking-tight">{businessName}</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-ink/75 transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-on-brand transition-transform hover:-translate-y-0.5"
          >
            Falar no WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-black/5 bg-surface md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block py-3 text-base text-ink/80"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-full bg-brand px-5 py-3 text-center text-sm font-medium text-on-brand"
              >
                Falar no WhatsApp
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}

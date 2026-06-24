import { MessageCircle } from "lucide-react";

/**
 * Botão de contato flutuante e persistente (FR-006/SC-001): uma ação de
 * contato sempre a um toque, em qualquer ponto da rolagem.
 */
export function FloatingContact({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-3 text-on-brand shadow-lg transition-transform duration-200 hover:-translate-y-0.5 sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden text-sm font-medium sm:inline">WhatsApp</span>
    </a>
  );
}

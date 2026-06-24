/** Monta links de WhatsApp "click-to-chat" (FR-008/009/010). */

/** Normaliza para apenas dígitos (wa.me não aceita "+" nem símbolos). */
export function normalizeWhatsappNumber(raw: string): string {
  return raw.replace(/\D/g, "");
}

export interface WhatsappLinkOptions {
  /** Mensagem base configurada no conteúdo. */
  defaultMessage?: string;
  /** Contexto opcional (nome do item/serviço) anexado à mensagem (FR-009). */
  context?: string;
}

/**
 * Retorna a URL wa.me com a mensagem pré-preenchida. O wa.me abre o app no
 * mobile e o WhatsApp Web no desktop automaticamente (FR-010).
 */
export function buildWhatsappLink(number: string, options: WhatsappLinkOptions = {}): string {
  const digits = normalizeWhatsappNumber(number);
  const base = options.defaultMessage?.trim() || "Olá! Gostaria de mais informações.";
  const message = options.context ? `${base} (Tenho interesse em: ${options.context})` : base;
  const text = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${text}`;
}

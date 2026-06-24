import type { CSSProperties } from "react";
import type { Theme } from "@/content/schema";

/** Converte #rgb/#rrggbb em [r,g,b] 0-255. */
export function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

/** Luminância relativa (WCAG). */
export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Razão de contraste WCAG entre duas cores (1..21). */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

/** Atende contraste AA para texto normal (>= 4.5). */
export function meetsAA(fg: string, bg: string): boolean {
  return contrastRatio(fg, bg) >= 4.5;
}

const DEFAULTS = {
  secondary: "#2f4534",
  accent: "#b56b6b",
  neutralDark: "#26241f",
  neutralLight: "#f7f3ec",
};

/**
 * Gera as CSS custom properties da marca a partir do tema do conteúdo.
 * Injetadas no <html>/<body> e consumidas pelo Tailwind (@theme) e componentes.
 */
export function themeToCssVars(theme: Theme): CSSProperties {
  const primary = theme.primary;
  const secondary = theme.secondary ?? DEFAULTS.secondary;
  const accent = theme.accent ?? DEFAULTS.accent;
  const neutralDark = theme.neutralDark ?? DEFAULTS.neutralDark;
  const neutralLight = theme.neutralLight ?? DEFAULTS.neutralLight;

  // Texto sobre a cor primária: branco ou escuro conforme contraste.
  const onPrimary = contrastRatio("#ffffff", primary) >= 4.5 ? "#ffffff" : neutralDark;

  return {
    "--brand-primary": primary,
    "--brand-secondary": secondary,
    "--brand-accent": accent,
    "--brand-on-primary": onPrimary,
    "--brand-ink": neutralDark,
    "--brand-surface": neutralLight,
  } as CSSProperties;
}

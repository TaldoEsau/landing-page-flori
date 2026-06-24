import { Fraunces, Inter } from "next/font/google";

/**
 * Par tipográfico self-hosted (FR-023): display serifada de caráter + sans
 * legível. Foge do visual genérico e evita FOUT. Para usar outro par, troque
 * aqui e ajuste as variáveis em globals.css.
 */
export const fontDisplay = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

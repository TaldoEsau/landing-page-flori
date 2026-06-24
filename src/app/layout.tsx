import type { Metadata } from "next";
import "./globals.css";
import { fontDisplay, fontBody } from "./fonts";
import { siteContent } from "@/content/site.config";
import { themeToCssVars } from "@/lib/theme";

const { business, seo } = siteContent;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seo?.title || `${business.name} — ${business.tagline}`,
    template: `%s · ${business.name}`,
  },
  description: seo?.description || business.description,
  keywords: seo?.keywords,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: business.name,
    title: seo?.title || `${business.name} — ${business.tagline}`,
    description: seo?.description || business.description,
  },
  twitter: {
    card: "summary_large_image",
    title: seo?.title || business.name,
    description: seo?.description || business.description,
  },
  alternates: seo?.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fontDisplay.variable} ${fontBody.variable}`} style={themeToCssVars(siteContent.theme)}>
      <body>
        <a href="#inicio" className="skip-link">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}

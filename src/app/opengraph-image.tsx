import { ImageResponse } from "next/og";
import { siteContent } from "@/content/site.config";

export const runtime = "nodejs";
export const alt = `${siteContent.business.name} — ${siteContent.business.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const { business, theme } = siteContent;
  const bg = theme.secondary ?? theme.primary;
  const surface = theme.neutralLight ?? "#f7f3ec";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: `linear-gradient(135deg, ${bg}, ${theme.primary})`,
          color: surface,
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 30, opacity: 0.85, letterSpacing: 4, textTransform: "uppercase" }}>
          {business.name}
        </div>
        <div style={{ fontSize: 64, lineHeight: 1.1, marginTop: 24, maxWidth: 900 }}>
          {business.tagline}
        </div>
      </div>
    ),
    size,
  );
}

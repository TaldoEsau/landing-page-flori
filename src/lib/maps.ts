import type { Location } from "@/content/schema";

/** Endereço em uma linha, para exibição e busca. */
export function formatAddress(location: Location): string {
  const parts = [location.addressLine, `${location.city} - ${location.state}`, location.postalCode];
  return parts.filter(Boolean).join(", ");
}

/**
 * URL universal de rotas. Abre o app nativo de mapas no mobile e o Google Maps
 * no desktop. Usa coordenadas quando disponíveis; senão, o endereço textual
 * (FR-017/018 — funciona mesmo sem o mapa interativo).
 */
export function buildDirectionsUrl(location: Location): string {
  const destination = location.coordinates
    ? `${location.coordinates.lat},${location.coordinates.lng}`
    : formatAddress(location);
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

/**
 * URL de embed do OpenStreetMap (sem chave de API). Centraliza um marcador nas
 * coordenadas. Retorna null se não houver coordenadas (o mapa é então omitido,
 * mas endereço e rotas seguem funcionando — FR-018).
 */
export function buildOsmEmbedUrl(location: Location): string | null {
  if (!location.coordinates) return null;
  const { lat, lng } = location.coordinates;
  const d = 0.01; // bounding box ~1km
  const bbox = `${lng - d},${lat - d},${lng + d},${lat + d}`;
  const marker = `${lat},${lng}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    bbox,
  )}&layer=mapnik&marker=${encodeURIComponent(marker)}`;
}

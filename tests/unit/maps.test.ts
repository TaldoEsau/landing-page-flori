import { describe, it, expect } from "vitest";
import { formatAddress, buildDirectionsUrl, buildOsmEmbedUrl } from "@/lib/maps";
import type { Location } from "@/content/schema";

const baseHours = {
  timezone: "America/Sao_Paulo",
  weekly: Array.from({ length: 7 }, (_, i) => ({ weekday: i, intervals: [] })),
};

const withCoords: Location = {
  addressLine: "Rua das Flores, 10",
  city: "São Paulo",
  state: "SP",
  postalCode: "01000-000",
  coordinates: { lat: -23.5, lng: -46.6 },
  hours: baseHours,
};

const noCoords: Location = { ...withCoords, coordinates: undefined };

describe("maps", () => {
  it("formata o endereço em uma linha", () => {
    expect(formatAddress(withCoords)).toContain("Rua das Flores, 10");
    expect(formatAddress(withCoords)).toContain("São Paulo - SP");
  });

  it("usa coordenadas no link de rotas quando disponíveis", () => {
    expect(decodeURIComponent(buildDirectionsUrl(withCoords))).toContain("-23.5,-46.6");
  });

  it("usa o endereço no link de rotas quando não há coordenadas (FR-018)", () => {
    expect(decodeURIComponent(buildDirectionsUrl(noCoords))).toContain("Rua das Flores, 10");
  });

  it("retorna null para embed sem coordenadas", () => {
    expect(buildOsmEmbedUrl(noCoords)).toBeNull();
    expect(buildOsmEmbedUrl(withCoords)).toContain("openstreetmap.org");
  });
});

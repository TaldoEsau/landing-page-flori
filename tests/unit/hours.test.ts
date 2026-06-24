import { describe, it, expect } from "vitest";
import { getOpenState, formatWeeklyHours, getZonedParts } from "@/lib/hours";
import type { BusinessHours } from "@/content/schema";

const hours: BusinessHours = {
  timezone: "America/Sao_Paulo",
  weekly: [
    { weekday: 0, intervals: [] }, // domingo fechado
    { weekday: 1, intervals: [{ open: "09:00", close: "19:00" }] },
    { weekday: 2, intervals: [{ open: "09:00", close: "19:00" }] },
    { weekday: 3, intervals: [{ open: "09:00", close: "19:00" }] },
    { weekday: 4, intervals: [{ open: "09:00", close: "19:00" }] },
    { weekday: 5, intervals: [{ open: "09:00", close: "19:00" }] },
    { weekday: 6, intervals: [{ open: "09:00", close: "14:00" }] },
  ],
};

describe("hours", () => {
  it("converte para o fuso correto", () => {
    // 2026-06-22T15:00:00Z = segunda 12:00 em São Paulo (UTC-3)
    const parts = getZonedParts(new Date("2026-06-22T15:00:00Z"), "America/Sao_Paulo");
    expect(parts.weekday).toBe(1);
    expect(parts.minutes).toBe(12 * 60);
  });

  it("indica aberto dentro do horário (segunda 12:00)", () => {
    const s = getOpenState(hours, new Date("2026-06-22T15:00:00Z"));
    expect(s.isOpen).toBe(true);
    expect(s.label).toBe("Aberto agora");
  });

  it("indica fechado no domingo", () => {
    // 2026-06-21 é domingo
    const s = getOpenState(hours, new Date("2026-06-21T15:00:00Z"));
    expect(s.isOpen).toBe(false);
  });

  it("indica fechado fora do horário (segunda 21:00)", () => {
    const s = getOpenState(hours, new Date("2026-06-23T00:00:00Z")); // 21:00 BRT de segunda
    expect(s.isOpen).toBe(false);
  });

  it("formata o resumo semanal com 7 dias", () => {
    const w = formatWeeklyHours(hours);
    expect(w).toHaveLength(7);
    expect(w[0]).toEqual({ day: "Domingo", text: "Fechado" });
    expect(w[1].text).toBe("09:00–19:00");
  });
});

import type { BusinessHours } from "@/content/schema";

const WEEKDAY_NAMES = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const SHORT_TO_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

interface ZonedParts {
  weekday: number;
  minutes: number;
  ymd: string;
}

/** Extrai dia da semana, minutos do dia e data (YYYY-MM-DD) no fuso informado. */
export function getZonedParts(date: Date, timeZone: string): ZonedParts {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
  const weekday = SHORT_TO_INDEX[parts.weekday] ?? 0;
  const hour = parts.hour === "24" ? 0 : Number(parts.hour);
  const minutes = hour * 60 + Number(parts.minute);
  const ymd = `${parts.year}-${parts.month}-${parts.day}`;
  return { weekday, minutes, ymd };
}

export interface OpenState {
  isOpen: boolean;
  /** Rótulo curto para UI. */
  label: string;
  /** Intervalos vigentes hoje (considerando exceções). */
  todayIntervals: { open: string; close: string }[];
}

/** Calcula se a loja está aberta no momento (US3 cenário 4). */
export function getOpenState(hours: BusinessHours, now: Date = new Date()): OpenState {
  const { weekday, minutes, ymd } = getZonedParts(now, hours.timezone);

  const exception = hours.exceptions?.find((e) => e.date === ymd);
  let intervals: { open: string; close: string }[];
  if (exception) {
    intervals = exception.closed ? [] : (exception.intervals ?? []);
  } else {
    intervals = hours.weekly.find((d) => d.weekday === weekday)?.intervals ?? [];
  }

  const isOpen = intervals.some((i) => minutes >= toMinutes(i.open) && minutes < toMinutes(i.close));
  return {
    isOpen,
    label: isOpen ? "Aberto agora" : "Fechado agora",
    todayIntervals: intervals,
  };
}

/** Resumo semanal legível para exibição na seção de localização. */
export function formatWeeklyHours(
  hours: BusinessHours,
): { day: string; text: string }[] {
  return [...hours.weekly]
    .sort((a, b) => a.weekday - b.weekday)
    .map((d) => ({
      day: WEEKDAY_NAMES[d.weekday],
      text:
        d.intervals.length === 0
          ? "Fechado"
          : d.intervals.map((i) => `${i.open}–${i.close}`).join(", "),
    }));
}

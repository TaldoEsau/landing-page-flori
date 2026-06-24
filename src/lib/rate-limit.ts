/**
 * Limitador de envios simples, em memória (FR-015).
 * Suficiente para conter abuso repetido por instância. Para produção em escala,
 * troque por um store distribuído (ex.: Upstash Redis) — a interface é a mesma.
 */
const WINDOW_MS = 60_000; // 1 minuto
const MAX_HITS = 5;

const hits = new Map<string, number[]>();

export interface RateLimitResult {
  allowed: boolean;
  retryAfter: number; // segundos
}

export function checkRateLimit(key: string, now: number = Date.now()): RateLimitResult {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    const oldest = recent[0];
    return { allowed: false, retryAfter: Math.ceil((WINDOW_MS - (now - oldest)) / 1000) };
  }
  recent.push(now);
  hits.set(key, recent);
  return { allowed: true, retryAfter: 0 };
}

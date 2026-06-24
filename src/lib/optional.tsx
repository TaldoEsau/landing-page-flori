import type { ReactNode } from "react";

/**
 * Helpers de omissão elegante (FR-004): seções/elementos sem dados não são
 * renderizados — sem placeholders nem lacunas.
 */

export function hasItems<T>(arr: T[] | undefined | null): arr is T[] {
  return Array.isArray(arr) && arr.length > 0;
}

export function isPresent<T>(value: T | undefined | null): value is T {
  return value !== undefined && value !== null && value !== "";
}

/** Renderiza `children` apenas quando `when` é verdadeiro. */
export function Show({ when, children }: { when: unknown; children: ReactNode }) {
  return when ? <>{children}</> : null;
}

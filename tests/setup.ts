import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// Mocks de APIs de navegador usadas por animações/observers (motion/react).
if (!window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
// @ts-expect-error - polyfill mínimo para jsdom
window.IntersectionObserver = window.IntersectionObserver || IO;
// @ts-expect-error - polyfill mínimo para jsdom
window.ResizeObserver = window.ResizeObserver || IO;

export const isTouchDevice = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(hover: none), (pointer: coarse)").matches;

export const isMobile = (): boolean =>
  typeof window !== "undefined" && (window.innerWidth < 900 || isTouchDevice());

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

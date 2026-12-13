/**
 * Préférences d’animation — à consulter avant toute animation lourde.
 * Compatible React 19 / Vite ; zéro effet de bord UI.
 */

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function isLowPerfMode(): boolean {
  if (typeof document === 'undefined') return false
  return document.documentElement.classList.contains('low-perf-mode')
}

/** True si on doit éviter GSAP ScrollTrigger / Three / Lenis coûteux. */
export function shouldSimplifyMotion(): boolean {
  return prefersReducedMotion() || isLowPerfMode()
}

/** True si on peut activer des micro-interactions Motion (hover, etc.). */
export function canUseMicroMotion(): boolean {
  return !prefersReducedMotion()
}

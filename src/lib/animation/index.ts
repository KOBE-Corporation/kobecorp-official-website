/**
 * Couche animation KOBE — infrastructure uniquement.
 * Aucun smooth scroll global, aucune animation visuelle branchée ici.
 */

export {
  prefersReducedMotion,
  isLowPerfMode,
  shouldSimplifyMotion,
  canUseMicroMotion,
} from './motionPrefs'

export { useGsapScope, useGsapContext, useAnimationCleanup } from './lifecycle'

export {
  ensureGsapPlugins,
  gsap,
  ScrollTrigger,
  bindLenisToScrollTrigger,
} from './gsapSetup'

export { createLenis } from './lenisFactory'
export type { LenisInstance } from './lenisFactory'

export { loadThree } from './threeLoader'
export type { ThreeModule } from './threeLoader'

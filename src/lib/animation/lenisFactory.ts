import Lenis from 'lenis'
import { shouldSimplifyMotion } from './motionPrefs'

export type LenisInstance = Lenis

/**
 * Factory Lenis — **ne pas monter globalement pour l’instant**.
 * Retourne null si reduced-motion / low-perf.
 */
export function createLenis(options?: ConstructorParameters<typeof Lenis>[0]): Lenis | null {
  if (typeof window === 'undefined') return null
  if (shouldSimplifyMotion()) return null

  return new Lenis({
    duration: 1.1,
    smoothWheel: true,
    ...options,
  })
}

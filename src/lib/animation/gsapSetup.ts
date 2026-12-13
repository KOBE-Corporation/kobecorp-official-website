import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let registered = false

/**
 * Enregistre les plugins GSAP une seule fois (idempotent).
 * Ne démarre aucune animation et n’active pas Lenis.
 */
export function ensureGsapPlugins(): typeof gsap {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger)
    registered = true
  }
  return gsap
}

export { gsap, ScrollTrigger }

/**
 * Prépare la synchro future Lenis ↔ ScrollTrigger.
 * À appeler UNIQUEMENT quand un Lenis global sera branché (pas maintenant).
 *
 * @see https://github.com/darkroomengineering/lenis#gsap-scrolltrigger
 */
export function bindLenisToScrollTrigger(lenis: {
  on: (event: string, cb: (e: unknown) => void) => void
  raf: (time: number) => void
}): () => void {
  ensureGsapPlugins()

  const onScroll = () => {
    ScrollTrigger.update()
  }
  lenis.on('scroll', onScroll)

  const ticker = (time: number) => {
    // GSAP ticker time is in seconds
    lenis.raf(time * 1000)
  }
  gsap.ticker.add(ticker)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(ticker)
    // Lenis n’expose pas toujours off typé de façon uniforme — le caller doit aussi destroy()
  }
}

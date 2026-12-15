import { useEffect, type DependencyList, type RefObject } from 'react'
import {
  ensureGsapPlugins,
  gsap,
  ScrollTrigger,
  shouldSimplifyMotion,
} from '../lib/animation'

type RevealOptions = {
  /** Déclenchement ScrollTrigger (défaut: top 82%) */
  start?: string
  /** Stagger enfants de `[data-stagger]` */
  stagger?: number
  /** Durée fade/slide */
  duration?: number
  /** Scrub parallax pour `[data-parallax]` */
  enableParallax?: boolean
}

/**
 * Révélations scroll premium (GSAP ScrollTrigger) sur une section.
 * - `[data-reveal]` : up | left | right | scale | fade
 * - `[data-reveal-delay="0.12"]` : délai optionnel
 * - `[data-stagger]` : stagger des enfants directs
 * - `[data-parallax]` / `[data-parallax="-6"]` : léger yPercent scrub
 */
export function useGsapScrollReveal(
  rootRef: RefObject<HTMLElement | null>,
  deps: DependencyList = [],
  options: RevealOptions = {},
) {
  const {
    start = 'top 82%',
    stagger = 0.09,
    duration = 0.7,
    enableParallax = true,
  } = options

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const revealAll = () => {
      root.querySelectorAll<HTMLElement>('[data-reveal], [data-stagger] > *').forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
        el.style.filter = 'none'
        el.style.clipPath = 'none'
      })
    }

    if (shouldSimplifyMotion()) {
      revealAll()
      return
    }

    ensureGsapPlugins()

    const ctx = gsap.context(() => {
      const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]', root)

      reveals.forEach((el) => {
        const type = el.dataset.reveal || 'up'
        const delay = Number(el.dataset.revealDelay || 0)
        const from: gsap.TweenVars = { opacity: 0, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }

        if (type === 'up') from.y = 32
        else if (type === 'down') from.y = -24
        else if (type === 'left') from.x = -36
        else if (type === 'right') from.x = 36
        else if (type === 'scale') {
          from.y = 18
          from.scale = 0.94
        } else if (type === 'fade') {
          from.filter = 'blur(6px)'
        }

        gsap.fromTo(el, from, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
            toggleActions: 'play none none none',
          },
        })
      })

      const groups = gsap.utils.toArray<HTMLElement>('[data-stagger]', root)
      groups.forEach((group) => {
        const children = group.querySelectorAll<HTMLElement>(':scope > *')
        if (!children.length) return

        gsap.set(children, { opacity: 0, y: 26 })
        gsap.to(children, {
          opacity: 1,
          y: 0,
          duration: Math.min(duration, 0.6),
          stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        })
      })

      if (enableParallax) {
        const layers = gsap.utils.toArray<HTMLElement>('[data-parallax]', root)
        layers.forEach((el) => {
          const amount = Number(el.dataset.parallax || el.dataset.homeParallax || -8)
          gsap.fromTo(
            el,
            { yPercent: amount * -0.35 },
            {
              yPercent: amount,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('section') || el.parentElement || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            },
          )
        })
      }

      // Refresh après images / layout
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }, root)

    const safety = window.setTimeout(revealAll, 3200)

    return () => {
      window.clearTimeout(safety)
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps caller
  }, deps)
}

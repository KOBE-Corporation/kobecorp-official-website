import { useEffect } from 'react'
import {
  ensureGsapPlugins,
  gsap,
  ScrollTrigger,
  shouldSimplifyMotion,
} from '../../lib/animation'
import { onBootSplashDone } from '../../utils/bootSplash'

type PageScrollPolishProps = {
  /** Sections déjà orchestrées localement */
  skipIds?: string[]
  /** Bandes immersives (scrub brightness) */
  bandSelectors?: string[]
}

/**
 * Orchestrateur scroll premium (GSAP ScrollTrigger).
 * Cibles : `[data-home-header]`, `[data-stagger]`, `[data-home-panel]`, `[data-parallax]`.
 */
export function PageScrollPolish({
  skipIds = ['hero', 'mission'],
  bandSelectors = ['#approach-band', '#legacy-band'],
}: PageScrollPolishProps) {
  const skip = new Set(skipIds)

  useEffect(() => {
    if (shouldSimplifyMotion()) return

    ensureGsapPlugins()

    // États de départ posés tout de suite (sous le splash) ; les déclencheurs n'existent qu'après sa sortie,
    // sinon les animations du premier écran se jouent cachées derrière lui.
    const plays: Array<() => void> = []

    const ctx = gsap.context(() => {
      const sections = gsap.utils
        .toArray<HTMLElement>('main section[id]')
        .filter((s) => !skip.has(s.id))

      sections.forEach((section) => {
        const headers = section.querySelectorAll<HTMLElement>('[data-home-header]')
        headers.forEach((header) => {
          const parts = header.querySelectorAll<HTMLElement>(
            ':scope > *, :scope p, :scope h1, :scope h2, :scope h3, :scope a',
          )
          const targets = gsap.utils
            .toArray<HTMLElement>(parts)
            .filter((el, i, arr) => arr.indexOf(el) === i && !el.querySelector('h1, h2, h3, p'))
          const animTargets = targets.length ? targets : [header]

          gsap.set(animTargets, { opacity: 0, y: 28 })
          plays.push(() => gsap.to(animTargets, {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 84%',
              once: true,
            },
          }))
        })

        const groups = section.querySelectorAll<HTMLElement>('[data-stagger]')
        groups.forEach((group) => {
          const children = group.querySelectorAll<HTMLElement>(
            ':scope > li, :scope > a, :scope > button, :scope > article, :scope > div',
          )
          if (!children.length) return
          gsap.set(children, { opacity: 0, y: 28 })
          plays.push(() => gsap.to(children, {
            opacity: 1,
            y: 0,
            duration: 0.58,
            stagger: 0.085,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              once: true,
            },
          }))
        })

        const panels = section.querySelectorAll<HTMLElement>('[data-home-panel]')
        panels.forEach((panel) => {
          gsap.set(panel, { opacity: 0, y: 42, scale: 0.98 })
          plays.push(() => gsap.to(panel, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 90%',
              once: true,
            },
          }))
        })

        const layers = section.querySelectorAll<HTMLElement>('[data-parallax]')
        layers.forEach((el) => {
          const amount = Number(el.dataset.parallax || -7)
          gsap.fromTo(
            el,
            { yPercent: amount * -0.3 },
            {
              yPercent: amount,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            },
          )
        })
      })

      bandSelectors.forEach((sel) => {
        const band = document.querySelector<HTMLElement>(sel)
        if (!band) return
        gsap.fromTo(
          band,
          { filter: 'brightness(0.92)' },
          {
            filter: 'brightness(1)',
            ease: 'none',
            scrollTrigger: {
              trigger: band,
              start: 'top 92%',
              end: 'top 60%',
              scrub: true,
            },
          },
        )
      })
    })

    const unsubscribeSplash = onBootSplashDone(() => {
      ctx.add(() => plays.forEach((play) => play()))
      requestAnimationFrame(() => ScrollTrigger.refresh())
    })

    // Images, polices et contenus chargés à la demande changent la hauteur de la page :
    // recalculer les positions des déclencheurs pour qu’ils restent justes à l’aller comme au retour.
    let refreshTimer = 0
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer)
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 180)
    }
    const main = document.querySelector('main')
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleRefresh) : null
    if (main) resizeObserver?.observe(main)
    window.addEventListener('load', scheduleRefresh)
    document.fonts?.ready.then(scheduleRefresh).catch(() => {})

    return () => {
      unsubscribeSplash()
      window.clearTimeout(refreshTimer)
      resizeObserver?.disconnect()
      window.removeEventListener('load', scheduleRefresh)
      ctx.revert()
    }
  }, [skipIds.join('|'), bandSelectors.join('|')])

  return null
}

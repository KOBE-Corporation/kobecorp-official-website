import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Suit la section la plus visible (ids fournis) pour animer la nav / le header.
 */
export function useActiveSection(sectionIds: string[], enabled = true) {
  const location = useLocation()
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled || sectionIds.length === 0) {
      setActiveId(null)
      return
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) {
      setActiveId(null)
      return
    }

    const ratios = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        let bestId: string | null = null
        let bestRatio = 0
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }
        setActiveId(bestRatio > 0.08 ? bestId : null)
      },
      {
        root: null,
        // Zone centrale sous le header
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [enabled, location.pathname, sectionIds.join('|')])

  return activeId
}

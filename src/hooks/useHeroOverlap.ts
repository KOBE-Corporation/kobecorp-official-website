import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

function isHomePath(pathname: string) {
  return /^\/(fr|en)\/?$/.test(pathname) || pathname === '/'
}

/**
 * True tant que le bas du Hero est encore sous le seuil du header.
 * Attend l’apparition du nœud #hero (page lazy).
 */
export function useHeroOverlap(headerOffset = 64) {
  const location = useLocation()
  const onHome = isHomePath(location.pathname)
  const [heroActive, setHeroActive] = useState(() => onHome)

  useEffect(() => {
    if (!onHome) {
      setHeroActive(false)
      return
    }

    // Sur Home, partir caché tant que #hero n’est pas mesuré
    setHeroActive(true)

    let cleaned = false
    let io: IntersectionObserver | null = null
    let mo: MutationObserver | null = null
    let heroEl: HTMLElement | null = null

    const measure = () => {
      if (!heroEl) return
      const next = heroEl.getBoundingClientRect().bottom > headerOffset + 32
      setHeroActive((prev) => (prev === next ? prev : next))
    }

    const attach = (hero: HTMLElement) => {
      heroEl = hero
      measure()
      window.addEventListener('scroll', measure, { passive: true })
      window.addEventListener('resize', measure, { passive: true })
      io = new IntersectionObserver(() => measure(), {
        threshold: [0, 0.01, 0.1, 0.25, 0.5, 1],
        rootMargin: `-${headerOffset}px 0px 0px 0px`,
      })
      io.observe(hero)
    }

    const detach = () => {
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
      io?.disconnect()
      io = null
      heroEl = null
    }

    const existing = document.getElementById('hero')
    if (existing) {
      attach(existing)
    } else {
      mo = new MutationObserver(() => {
        const el = document.getElementById('hero')
        if (el && !cleaned) {
          mo?.disconnect()
          mo = null
          attach(el)
        }
      })
      mo.observe(document.body, { childList: true, subtree: true })
    }

    return () => {
      cleaned = true
      mo?.disconnect()
      detach()
    }
  }, [onHome, location.pathname, headerOffset])

  if (!onHome) return false
  return heroActive
}

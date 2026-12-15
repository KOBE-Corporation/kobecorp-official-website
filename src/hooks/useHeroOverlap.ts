import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

function isHomePath(pathname: string) {
  return /^\/(fr|en)\/?$/.test(pathname) || pathname === '/'
}

/**
 * True tant que la bande nuit Home (#night-band = Hero + Mission)
 * est encore sous le seuil du header. Fallback : #hero puis #mission.
 */
export function useHeroOverlap(headerOffset = 64) {
  const location = useLocation()
  const onHome = isHomePath(location.pathname)
  const [nightActive, setNightActive] = useState(() => onHome)

  useEffect(() => {
    if (!onHome) {
      setNightActive(false)
      return
    }

    setNightActive(true)

    let cleaned = false
    let io: IntersectionObserver | null = null
    let mo: MutationObserver | null = null
    let bandEl: HTMLElement | null = null

    const measure = () => {
      if (!bandEl) return
      const next = bandEl.getBoundingClientRect().bottom > headerOffset + 32
      setNightActive((prev) => (prev === next ? prev : next))
    }

    const resolveBand = (): HTMLElement | null =>
      document.getElementById('night-band') ||
      document.getElementById('mission') ||
      document.getElementById('hero')

    const attach = (el: HTMLElement) => {
      bandEl = el
      measure()
      window.addEventListener('scroll', measure, { passive: true })
      window.addEventListener('resize', measure, { passive: true })
      io = new IntersectionObserver(() => measure(), {
        threshold: [0, 0.01, 0.1, 0.25, 0.5, 1],
        rootMargin: `-${headerOffset}px 0px 0px 0px`,
      })
      io.observe(el)
    }

    const detach = () => {
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
      io?.disconnect()
      io = null
      bandEl = null
    }

    const existing = resolveBand()
    if (existing) {
      attach(existing)
    } else {
      mo = new MutationObserver(() => {
        const el = resolveBand()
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
  return nightActive
}

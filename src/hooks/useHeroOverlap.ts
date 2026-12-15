import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

function isHomePath(pathname: string) {
  return /^\/(fr|en)\/?$/.test(pathname) || pathname === '/'
}

/**
 * True tant que le bas du Hero est encore sous le header sticky.
 */
export function useHeroOverlap(headerOffset = 64) {
  const location = useLocation()
  const onHome = isHomePath(location.pathname)
  const [heroActive, setHeroActive] = useState(() => onHome)

  useEffect(() => {
    if (!onHome) {
      return
    }

    const hero = document.getElementById('hero')
    if (!hero) return

    const measure = () => {
      const bottom = hero.getBoundingClientRect().bottom
      const next = bottom > headerOffset + 8
      setHeroActive((prev) => (prev === next ? prev : next))
    }

    const raf = requestAnimationFrame(measure)
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure, { passive: true })

    const io = new IntersectionObserver(() => measure(), {
      threshold: [0, 0.01, 0.1, 0.25, 0.5, 1],
      rootMargin: `-${headerOffset}px 0px 0px 0px`,
    })
    io.observe(hero)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
      io.disconnect()
    }
  }, [onHome, location.pathname, headerOffset])

  if (!onHome) return false
  return heroActive
}

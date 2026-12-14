import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

function isHomePath(pathname: string) {
  return /^\/(fr|en)\/?$/.test(pathname) || pathname === '/'
}

/**
 * True tant que le Hero chevauche le header, ou que l’accueil est en haut de page.
 */
export function useHeroOverlap(headerOffset = 64) {
  const location = useLocation()
  const onHome = isHomePath(location.pathname)
  const [heroActive, setHeroActive] = useState(true)

  useEffect(() => {
    if (!onHome) return

    const hero = document.getElementById('hero')
    if (!hero) return

    const update = () => {
      const rect = hero.getBoundingClientRect()
      const next = window.scrollY < 48 || rect.bottom > headerOffset + 16
      setHeroActive((prev) => (prev === next ? prev : next))
    }

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [location.pathname, headerOffset, onHome])

  return onHome && heroActive
}

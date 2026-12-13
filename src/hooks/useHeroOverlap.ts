import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * True tant que le Hero (#hero) chevauche le haut du viewport
 * (utile pour basculer le header en mode sombre).
 */
export function useHeroOverlap(headerOffset = 64) {
  const location = useLocation()
  const [overHero, setOverHero] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) {
      setOverHero(false)
      return
    }

    const update = () => {
      const rect = hero.getBoundingClientRect()
      // Hero encore sous la barre sticky
      setOverHero(rect.bottom > headerOffset + 8 && rect.top < headerOffset + 8)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [location.pathname, headerOffset])

  return overHero
}

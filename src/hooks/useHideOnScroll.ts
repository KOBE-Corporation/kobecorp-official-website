import { useEffect, useState } from 'react'
import { isProgrammaticScroll } from '../utils/scrollToSection'

type Options = {
  enabled?: boolean
  /** En dessous de cette position, l’élément reste toujours visible */
  revealZone?: number
  /** Déplacement minimal (px) avant de changer d’état — évite le clignotement */
  tolerance?: number
}

/**
 * Masque un élément quand on défile vers le bas, le révèle dès qu’on remonte.
 */
export function useHideOnScroll({ enabled = true, revealZone = 120, tolerance = 8 }: Options = {}) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (!enabled) return

    let lastY = window.scrollY
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      const delta = y - lastY

      if (y <= revealZone || isProgrammaticScroll()) {
        setHidden(false)
        lastY = y
        return
      }
      if (Math.abs(delta) < tolerance) return

      setHidden(delta > 0)
      lastY = y
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [enabled, revealZone, tolerance])

  return enabled && hidden
}

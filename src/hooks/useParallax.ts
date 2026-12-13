import { useEffect, useState } from 'react'

/**
 * Parallaxe légère basée sur le scroll (transform only).
 * Désactivée automatiquement en low-perf / reduced-motion.
 */
export function useParallax(factor = 0.12) {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lowPerf =
      typeof document !== 'undefined' &&
      document.documentElement.classList.contains('low-perf-mode')

    if (reduced || lowPerf) {
      setOffset(0)
      return
    }

    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        setOffset(window.scrollY * factor)
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [factor])

  return offset
}

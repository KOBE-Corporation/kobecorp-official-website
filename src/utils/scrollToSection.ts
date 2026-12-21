import { HEADER_SCROLL_OFFSET } from '../constants/layout'
import { shouldSimplifyMotion } from '../lib/animation/motionPrefs'

/** Durée pendant laquelle le header reste visible après un défilement déclenché par la navigation */
const PROGRAMMATIC_LOCK_MS = 1200

let programmaticUntil = 0

/** True pendant un défilement lancé par la navigation (le header ne doit pas se masquer). */
export function isProgrammaticScroll() {
  return performance.now() < programmaticUntil
}

function headerOffset() {
  const header = document.querySelector('header')
  const height = header?.getBoundingClientRect().height
  return height && height > 0 ? Math.round(height) : HEADER_SCROLL_OFFSET
}

type ScrollOptions = {
  smooth?: boolean
  updateHash?: boolean
}

/**
 * Fait défiler jusqu’à une section en tenant compte du header fixe.
 * La première section d’une page (`hero`) ramène tout en haut.
 */
export function scrollToSection(id: string, { smooth = true, updateHash = true }: ScrollOptions = {}) {
  const el = document.getElementById(id)
  if (!el) return false

  const top = id === 'hero' ? 0 : el.getBoundingClientRect().top + window.scrollY - headerOffset()
  programmaticUntil = performance.now() + PROGRAMMATIC_LOCK_MS
  window.scrollTo({
    top: Math.max(0, Math.round(top)),
    left: 0,
    behavior: smooth && !shouldSimplifyMotion() ? 'smooth' : 'auto',
  })

  if (updateHash) {
    const { pathname, search } = window.location
    window.history.replaceState(window.history.state, '', `${pathname}${search}#${id}`)
  }
  return true
}

export function scrollToTop(smooth = true) {
  programmaticUntil = performance.now() + PROGRAMMATIC_LOCK_MS
  window.scrollTo({ top: 0, left: 0, behavior: smooth && !shouldSimplifyMotion() ? 'smooth' : 'auto' })
}

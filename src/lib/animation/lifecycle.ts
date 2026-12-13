import { useEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'

/**
 * Scope GSAP lié à un élément React : kill automatique au démontage.
 * Usage futur : const scope = useGsapScope(ref); scope.add(() => { gsap.to(...) })
 */
export function useGsapScope<T extends Element>(ref: RefObject<T | null>) {
  const ctxRef = useRef<gsap.Context | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {}, el)
    ctxRef.current = ctx

    return () => {
      ctx.revert()
      ctxRef.current = null
    }
  }, [ref])

  return ctxRef
}

/**
 * Enregistre un cleanup arbitraire (listeners, RAF, Lenis, Three) au démontage.
 */
export function useAnimationCleanup(cleanup: () => void) {
  const cleanupRef = useRef(cleanup)

  useEffect(() => {
    cleanupRef.current = cleanup
  }, [cleanup])

  useEffect(() => {
    return () => {
      cleanupRef.current()
    }
  }, [])
}

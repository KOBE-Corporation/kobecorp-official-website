import { useEffect, useRef, type DependencyList, type RefObject } from 'react'
import gsap from 'gsap'
import { ensureGsapPlugins } from './gsapSetup'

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
 * Exécute un setup GSAP dans un `gsap.context` scoped, avec cleanup au démontage.
 */
export function useGsapContext(
  scopeRef: RefObject<Element | null>,
  setup: () => void,
  deps: DependencyList = [],
) {
  useEffect(() => {
    const el = scopeRef.current
    if (!el) return

    ensureGsapPlugins()
    const ctx = gsap.context(setup, el)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps fournis par l'appelant
  }, deps)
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

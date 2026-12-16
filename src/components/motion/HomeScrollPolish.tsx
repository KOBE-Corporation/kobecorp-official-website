import { PageScrollPolish } from './PageScrollPolish'

/**
 * Orchestrateur scroll premium Home (GSAP ScrollTrigger).
 * Hero + Mission exclus (déjà orchestrés).
 */
export function HomeScrollPolish() {
  return (
    <PageScrollPolish
      skipIds={['hero', 'mission']}
      bandSelectors={['#approach-band', '#legacy-band']}
    />
  )
}

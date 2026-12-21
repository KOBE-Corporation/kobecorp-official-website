import { useEffect, useState } from 'react'
import { useActiveSection } from '../../hooks/useActiveSection'
import { scrollToSection } from '../../utils/scrollToSection'

export type RailSection = { id: string; label: string }

type SectionRailProps = {
  sections: RailSection[]
  /** Le rail reste masqué tant que cette section est la section active (ex. Hero) */
  hideOnId?: string
}

/**
 * Rail vertical de navigation entre sections (grands écrans).
 * Lisible sur fonds clairs comme sombres grâce à sa pastille vitrée.
 */
export function SectionRail({ sections, hideOnId = 'hero' }: SectionRailProps) {
  const ids = sections.map((s) => s.id)
  const observedId = useActiveSection(ids)
  const [pastHero, setPastHero] = useState(false)
  // Entre deux sections l’observateur ne renvoie rien : garder la dernière connue évite un rail qui saute
  const [lastId, setLastId] = useState<string | null>(null)
  if (observedId && observedId !== lastId) setLastId(observedId)
  const activeId = observedId ?? lastId

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const visible = pastHero && activeId !== hideOnId
  const activeIndex = Math.max(0, ids.indexOf(activeId ?? ''))

  return (
    <nav
      aria-label="Sections"
      aria-hidden={!visible}
      className={`fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] min-[1480px]:block 2xl:right-5 ${
        visible ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-4 opacity-0'
      }`}
    >
      <ol className="relative flex flex-col items-center gap-1 rounded-full border border-white/15 bg-[#0A1628]/55 px-1.5 py-2.5 shadow-[0_18px_40px_-18px_rgba(5,9,20,0.6)] backdrop-blur-md">
        {/* Indicateur de progression le long du rail */}
        <span
          className="pointer-events-none absolute left-1/2 top-[calc(0.625rem+0.75rem)] w-px -translate-x-1/2 bg-gradient-to-b from-glow to-accent-400 transition-[height] duration-500 ease-out"
          style={{ height: `calc(${activeIndex} * 1.75rem)` }}
          aria-hidden="true"
        />
        {sections.map((section) => {
          const isActive = section.id === activeId
          return (
            <li key={section.id} className="relative">
              <button
                type="button"
                tabIndex={visible ? 0 : -1}
                onClick={() => scrollToSection(section.id)}
                aria-label={section.label}
                aria-current={isActive ? 'true' : undefined}
                className="group relative flex h-6 w-6 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'h-2.5 w-2.5 bg-accent-400 shadow-[0_0_12px_rgba(253,192,2,0.8)]'
                      : 'h-1.5 w-1.5 bg-white/45 group-hover:scale-150 group-hover:bg-white'
                  }`}
                />
                <span
                  className={`pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-[#0A1628]/90 px-3 py-1 text-xs font-semibold text-white shadow-lg ring-1 ring-white/10 backdrop-blur-md transition-all duration-200 ${
                    isActive
                      ? 'translate-x-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                      : 'translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100'
                  }`}
                >
                  {section.label}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

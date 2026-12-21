import type { ReactNode } from 'react'
import { OptimizedImage } from '../../OptimizedImage'
import { NightDecor } from './NightDecor'

export type SectionTone = 'paper' | 'white' | 'night'

type PageSectionProps = {
  id: string
  tone?: SectionTone
  /** Côté du halo bleu sur fond nuit */
  glowRight?: boolean
  className?: string
  containerClassName?: string
  children: ReactNode
}

/**
 * Bande pleine largeur des pages internes, sur le modèle de la page Écosystème :
 * `paper` (bleu très pâle + texture), `white` (papier), `night` (bleu nuit).
 */
export function PageSection({
  id,
  tone = 'paper',
  glowRight = true,
  className = '',
  containerClassName = '',
  children,
}: PageSectionProps) {
  const toneClass =
    tone === 'night' ? 'bg-night-bg text-[#f3f6fa]' : tone === 'white' ? 'bg-white text-ink' : 'bg-[#f4f8fc] text-ink'

  return (
    <section
      id={id}
      className={`relative isolate scroll-mt-24 overflow-hidden py-14 md:py-24 ${toneClass} ${className}`}
    >
      {tone === 'night' && <NightDecor glowRight={glowRight} />}
      {tone === 'paper' && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <OptimizedImage
            src="/assets/brand/missions/missions-section-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>
      )}
      {tone === 'white' && (
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(0,113,252,0.06),transparent_45%),radial-gradient(ellipse_at_100%_100%,rgba(253,192,2,0.05),transparent_40%)]"
          aria-hidden="true"
        />
      )}
      <div className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${containerClassName}`}>{children}</div>
    </section>
  )
}

/** Carte claire standard (piliers, garanties…) avec survol sans transformation (GSAP pilote déjà `transform`). */
export const LIGHT_CARD =
  'group relative overflow-hidden rounded-[1.5rem] border border-brand-100/90 bg-white shadow-[0_14px_36px_-24px_rgba(0,113,252,0.35)] transition-[border-color,box-shadow] duration-300 hover:border-brand-200 hover:shadow-[0_22px_48px_-24px_rgba(0,113,252,0.5)]'

/** Carte sur fond nuit */
export const NIGHT_CARD =
  'group relative overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-white/[0.03] transition-[border-color,background-color] duration-300 hover:border-brand-400/30 hover:bg-white/[0.05]'

/** Pastille d’icône des cartes, qui s’allume au survol de la carte */
export function IconChip({ children, isNight = false }: { children: ReactNode; isNight?: boolean }) {
  return (
    <span
      className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-[transform,background-color,color,border-color] duration-300 group-hover:-translate-y-0.5 [&_svg]:h-6 [&_svg]:w-6 [&_svg]:text-current ${
        isNight
          ? 'border-white/15 bg-white/[0.06] text-brand-300 group-hover:border-brand-400/40 group-hover:bg-brand-500/20 group-hover:text-white'
          : 'border-brand-200 bg-brand-50 text-brand-600 group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white'
      }`}
    >
      {children}
    </span>
  )
}

/** Halo décoratif d’angle des cartes claires, qui grandit au survol */
export function CardGlow() {
  return (
    <div
      className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-brand-500/10 blur-2xl transition-transform duration-500 group-hover:scale-150"
      aria-hidden="true"
    />
  )
}

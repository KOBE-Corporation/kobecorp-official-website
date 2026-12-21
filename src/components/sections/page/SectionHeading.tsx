import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'center' | 'left'
  isNight?: boolean
  /** Titre de page (h1) plutôt que de section */
  as?: 'h1' | 'h2'
  className?: string
}

/** En-tête de section : sur-titre à filet doré, grand titre, chapeau — animé par `PageScrollPolish`. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  isNight = false,
  as: Tag = 'h2',
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <div data-home-header className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      <p
        className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] ${
          isNight ? 'text-accent-400' : 'text-brand-600'
        }`}
      >
        <span className="h-px w-8 bg-accent-400" aria-hidden="true" />
        {eyebrow}
      </p>
      <Tag
        className={`mt-4 text-balance font-display text-[1.85rem] leading-[1.15] sm:text-3xl md:text-5xl md:leading-tight ${
          isNight ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={`mt-5 text-base leading-relaxed md:text-lg ${centered ? 'mx-auto max-w-2xl' : ''} ${
            isNight ? 'text-white/65' : 'text-neutral-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}

/** Mot mis en valeur dans un titre */
export function Accent({ children, isNight = false }: { children: ReactNode; isNight?: boolean }) {
  return <span className={isNight ? 'text-brand-300' : 'text-brand-500'}>{children}</span>
}

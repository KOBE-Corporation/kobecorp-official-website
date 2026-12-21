import type { ReactNode } from 'react'
import { OptimizedImage } from '../../OptimizedImage'

type PageIntroProps = {
  id?: string
  eyebrow: string
  title: ReactNode
  lead: string
  description?: string
  actions?: ReactNode
  mascotSrc: string
  /** Contenu sous l’intro (piliers, accès rapides…) */
  children?: ReactNode
}

/** Ouverture des pages internes, sur le modèle de la page Écosystème : texte à gauche, mascotte à droite. */
export function PageIntro({
  id = 'hero',
  eyebrow,
  title,
  lead,
  description,
  actions,
  mascotSrc,
  children,
}: PageIntroProps) {
  return (
    <section
      id={id}
      className="section-band relative isolate scroll-mt-24 overflow-hidden bg-[#f4f8fc] pb-12 pt-8 md:pb-24 md:pt-14"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <OptimizedImage
          src="/assets/brand/missions/missions-section-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-home-header
          className="grid items-center gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-12 lg:gap-16"
        >
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-brand-600">
              <span className="h-px w-8 bg-accent-400" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="mt-4 text-balance font-display text-[1.85rem] font-semibold leading-[1.12] tracking-tight text-ink sm:text-3xl md:text-5xl lg:text-[3.25rem]">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">{lead}</p>
            {description && (
              <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">{description}</p>
            )}
            {actions && <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">{actions}</div>}
          </div>

          <div className="relative mx-auto w-full max-w-[11.5rem] sm:max-w-[14rem] md:max-w-[18rem] md:justify-self-end">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.18),rgba(253,192,2,0.08)_50%,transparent_70%)] blur-2xl"
              aria-hidden="true"
            />
            <div className="hero-mascot-float relative z-10">
              <OptimizedImage
                data-parallax="-5"
                src={mascotSrc}
                alt=""
                width={720}
                height={720}
                priority="high"
                className="h-auto w-full object-contain"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {children && <div className="mt-8 sm:mt-10 md:mt-16">{children}</div>}
      </div>
    </section>
  )
}

/** Bouton secondaire de l’intro (lien d’ancre ou externe) */
export const INTRO_SECONDARY_BUTTON =
  'group inline-flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-subtle transition-all duration-300 hover:border-brand-300 hover:bg-brand-50 sm:w-auto'

/** Bouton principal doré (classe à passer à `Button`) */
export const INTRO_PRIMARY_BUTTON =
  'btn-premium w-full justify-center !border-0 !bg-accent-400 !text-ink shadow-[0_14px_36px_-12px_rgba(253,192,2,0.65)] hover:!bg-[#FDCF02] sm:w-auto'

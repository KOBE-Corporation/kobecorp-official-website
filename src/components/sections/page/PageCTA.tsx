import type { ReactNode } from 'react'
import { useScrollAnimation } from '../../../hooks/useScrollAnimation'

type Step = { n: string; label: string }

type PageCTAProps = {
  id?: string
  eyebrow: string
  title: ReactNode
  description: string
  actions: ReactNode
  steps: {
    eyebrow: string
    title: string
    description?: string
    items: readonly Step[]
  }
}

/** Appel à l’action de fin de page : texte + carte nuit à frise animée (modèle : page Écosystème). */
export function PageCTA({ id = 'cta', eyebrow, title, description, actions, steps }: PageCTAProps) {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.3 })

  return (
    <section
      id={id}
      ref={elementRef}
      className="section-band section-band-paper relative scroll-mt-20 overflow-hidden bg-white"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(0,113,252,0.07),transparent_45%),radial-gradient(ellipse_at_100%_100%,rgba(253,192,2,0.05),transparent_40%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-28 lg:px-8">
        <div
          data-home-panel
          className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-brand-100/90 bg-white p-5 shadow-[0_20px_50px_-28px_rgba(0,113,252,0.3)] sm:gap-10 sm:p-8 md:grid-cols-12 md:gap-8 md:p-12 lg:p-16"
        >
          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-600">{eyebrow}</p>
            <h2 className="mt-4 text-balance font-display text-[1.7rem] leading-tight text-ink sm:mt-5 sm:text-3xl md:text-5xl lg:text-6xl">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 sm:mt-6 md:text-lg">
              {description}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">{actions}</div>
          </div>

          <div className="relative md:col-span-5">
            <div
              data-parallax="-4"
              className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.28),transparent_68%)] blur-2xl"
              aria-hidden="true"
            />
            <StepsCard {...steps} isVisible={isVisible} />
          </div>
        </div>
      </div>
    </section>
  )
}

function StepsCard({
  eyebrow,
  title,
  description,
  items,
  isVisible,
}: PageCTAProps['steps'] & { isVisible: boolean }) {
  return (
    <article className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0A1426] p-6 shadow-[0_40px_90px_-40px_rgba(0,60,180,0.7)] sm:p-8 md:p-10">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.35),transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/70 to-transparent"
        aria-hidden="true"
      />

      <div className="relative">
        <p className="inline-flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-accent-400">
          <span className="h-px w-7 bg-accent-400" aria-hidden="true" />
          {eyebrow}
        </p>

        <p className="mt-5 text-balance font-display text-[1.4rem] leading-snug text-white sm:text-2xl md:text-[1.85rem]">
          {title}
        </p>
        {description && <p className="mt-3 text-sm leading-relaxed text-white/60 md:text-base">{description}</p>}

        <ol data-stagger className="relative mt-8">
          <span
            className={`pointer-events-none absolute bottom-5 left-[0.9375rem] top-5 w-px origin-top bg-gradient-to-b from-brand-400/60 via-brand-400/30 to-accent-400/70 transition-transform delay-300 duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible ? 'scale-y-100' : 'scale-y-0'
            }`}
            aria-hidden="true"
          />
          {items.map((step, index) => {
            const isLast = index === items.length - 1
            return (
              <li key={step.n} className="relative flex items-center gap-4 py-2.5">
                <span
                  className={`relative z-10 flex h-[1.875rem] w-[1.875rem] shrink-0 items-center justify-center rounded-full text-[0.62rem] font-semibold tracking-[0.08em] ${
                    isLast
                      ? 'bg-accent-400 text-ink shadow-[0_0_0_4px_rgba(253,192,2,0.15),0_0_20px_rgba(253,192,2,0.45)]'
                      : 'bg-[#0A1426] text-brand-300 ring-1 ring-brand-400/50'
                  }`}
                >
                  {isLast && isVisible && (
                    <span
                      className="trajectory-node-ping pointer-events-none absolute inset-0 rounded-full ring-2 ring-accent-400/60"
                      aria-hidden="true"
                    />
                  )}
                  {step.n}
                </span>
                <span className={`text-sm font-medium md:text-[0.95rem] ${isLast ? 'text-white' : 'text-white/75'}`}>
                  {step.label}
                </span>
              </li>
            )
          })}
        </ol>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-white/45">Build Your Own Legacy</p>
          <span className="h-1.5 w-1.5 rounded-full bg-accent-400 shadow-[0_0_10px_rgba(253,192,2,0.8)]" aria-hidden="true" />
        </div>
      </div>
    </article>
  )
}

/** Bouton principal doré du CTA (classe à passer à `Button`) */
export const CTA_PRIMARY_BUTTON =
  'btn-premium w-full justify-center !border-0 !bg-accent-400 !px-6 !py-3.5 !text-sm !text-ink shadow-[0_14px_36px_-12px_rgba(253,192,2,0.65)] hover:!bg-accent-300 hover:!shadow-[0_18px_40px_-12px_rgba(253,192,2,0.75)] sm:w-auto sm:!px-10 sm:!py-4 sm:!text-base'

/** Lien secondaire du CTA */
export const CTA_SECONDARY_LINK =
  'group inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-brand-600 transition-colors duration-300 hover:text-brand-700'

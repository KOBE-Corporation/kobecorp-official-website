import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../../contexts/LanguageContext'
import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import { Button } from '../../ui/Button'
const TRAJECTORY = [
  { n: '01', fr: 'Premier message', en: 'First message' },
  { n: '02', fr: 'Parcours choisi', en: 'Chosen path' },
  { n: '03', fr: 'Contribution en prod', en: 'Contribution in prod' },
  { n: '04', fr: 'Réseau qui suit', en: 'The network that follows' },
] as const

function EcosystemCTA() {
  const { language } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.3 })

  return (
    <section
      id="cta"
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
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-600">
              KOBE · Community
            </p>
            <h2 className="mt-4 text-balance font-display text-[1.7rem] leading-tight text-ink sm:mt-5 sm:text-3xl md:text-5xl lg:text-6xl">
              {language === 'fr'
                ? 'Prêt à rejoindre la communauté ?'
                : 'Ready to join the community?'}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 sm:mt-6 md:text-lg">
              {language === 'fr'
                ? 'Écrivez-nous pour parler de votre parcours — freelance, stage, open source ou networking. Les portails dédiés arrivent bientôt ; en attendant, on vous répond.'
                : 'Write to us about your path — freelance, internship, open source or networking. Dedicated portals are coming soon; until then, we reply.'}
            </p>
            <div className="mt-7 sm:mt-10">
              <Button
                to="/contact"
                variant="primary"
                size="lg"
                className="btn-premium w-full justify-center !border-0 !bg-accent-400 !px-6 !py-3.5 !text-sm !text-ink shadow-[0_14px_36px_-12px_rgba(253,192,2,0.65)] hover:!bg-accent-300 hover:!shadow-[0_18px_40px_-12px_rgba(253,192,2,0.75)] sm:w-auto sm:!px-10 sm:!py-4 sm:!text-base"
                icon={<ArrowRightIcon className="h-5 w-5" />}
                iconPosition="right"
              >
                {language === 'fr' ? 'Nous contacter' : 'Contact us'}
              </Button>
            </div>
          </div>

          <div className="relative md:col-span-5">
            <div
              data-parallax="-4"
              className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.28),transparent_68%)] blur-2xl"
              aria-hidden="true"
            />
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
                  {language === 'fr' ? 'Trajectoire' : 'Trajectory'}
                </p>

                <p className="mt-5 text-balance font-display text-[1.4rem] leading-snug text-white sm:text-2xl md:text-[1.85rem]">
                  {language === 'fr' ? 'Un écosystème, une trajectoire.' : 'One ecosystem, one trajectory.'}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/60 md:text-base">
                  {language === 'fr'
                    ? 'Du premier message à la contribution en prod — et au réseau qui suit.'
                    : 'From the first message to a contribution in prod — and the network that follows.'}
                </p>

                <ol data-stagger className="relative mt-8">
                  <span
                    className={`pointer-events-none absolute bottom-5 left-[0.9375rem] top-5 w-px origin-top bg-gradient-to-b from-brand-400/60 via-brand-400/30 to-accent-400/70 transition-transform delay-300 duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isVisible ? 'scale-y-100' : 'scale-y-0'
                    }`}
                    aria-hidden="true"
                  />
                  {TRAJECTORY.map((step, index) => {
                    const isLast = index === TRAJECTORY.length - 1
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
                          {language === 'fr' ? step.fr : step.en}
                        </span>
                      </li>
                    )
                  })}
                </ol>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-white/45">
                    Build Your Own Legacy
                  </p>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-400 shadow-[0_0_10px_rgba(253,192,2,0.8)]" aria-hidden="true" />
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EcosystemCTA

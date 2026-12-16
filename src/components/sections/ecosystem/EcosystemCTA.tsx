import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../../contexts/LanguageContext'
import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import { Button } from '../../ui/Button'
import { HexField } from '../HexField'

const TRAJECTORY = [
  { n: '01', fr: 'Premier message', en: 'First message' },
  { n: '02', fr: 'Parcours choisi', en: 'Chosen path' },
  { n: '03', fr: 'Contribution en prod', en: 'Contribution in prod' },
  { n: '04', fr: 'Réseau qui suit', en: 'The network that follows' },
] as const

function EcosystemCTA() {
  const { language } = useLanguage()
  const { elementRef } = useScrollAnimation({ threshold: 0.15 })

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
            <article className="relative overflow-hidden rounded-3xl border border-brand-400/30 bg-gradient-to-br from-brand-600 via-[#022D8F] to-[#050914] p-5 shadow-[0_28px_60px_-28px_rgba(0,40,140,0.7)] sm:p-7 md:p-9">
              <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
                <HexField density="lite" idPrefix="eco-cta-hex" />
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(253,192,2,0.16),transparent_42%),radial-gradient(ellipse_at_100%_100%,rgba(31,195,251,0.18),transparent_46%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent-400/80 to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-[10px] rounded-[1.35rem] border border-white/10"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <p className="inline-flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-accent-400">
                    <span className="h-px w-7 bg-accent-400" aria-hidden="true" />
                    {language === 'fr' ? 'Trajectoire' : 'Trajectory'}
                  </p>
                  <p className="font-display text-5xl leading-none text-white/18 md:text-6xl">04</p>
                </div>

                <p className="mt-5 text-balance font-display text-[1.35rem] text-white sm:text-2xl md:text-[1.85rem] md:leading-snug">
                  {language === 'fr' ? 'Un écosystème, une trajectoire.' : 'One ecosystem, one trajectory.'}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/70 md:text-base">
                  {language === 'fr'
                    ? 'Du premier message à la contribution en prod — et au réseau qui suit.'
                    : 'From the first message to a contribution in prod — and the network that follows.'}
                </p>

                <ol data-stagger className="relative mt-7 space-y-2.5">
                  <span
                    className="pointer-events-none absolute bottom-3 left-[1.15rem] top-3 w-px bg-gradient-to-b from-accent-400/70 via-brand-300/40 to-transparent"
                    aria-hidden="true"
                  />
                  {TRAJECTORY.map((step) => (
                    <li
                      key={step.n}
                      className="relative flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2.5 backdrop-blur-sm"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent-400/50 bg-[#050914]/70 text-[0.65rem] font-semibold tracking-[0.12em] text-accent-400">
                        {step.n}
                      </span>
                      <span className="text-sm font-medium text-white/90">
                        {language === 'fr' ? step.fr : step.en}
                      </span>
                    </li>
                  ))}
                </ol>

                <div
                  className="mt-7 h-px w-full bg-gradient-to-r from-accent-400/85 via-brand-300/45 to-transparent"
                  aria-hidden="true"
                />
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-accent-400">
                  Build Your Own Legacy
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EcosystemCTA

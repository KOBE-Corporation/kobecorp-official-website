import { CheckIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../../contexts/LanguageContext'
import { programmes } from '../../../data/siteContent'
import { programmeDetails } from '../../../data/programmesPageContent'
import { formatEcosystemStatValue, getProgrammeStats } from '../../../data/ecosystemStats'
import { useEcosystemStats } from '../../../hooks/useEcosystemStats'
import { Button } from '../../ui/Button'
import { OptimizedImage } from '../../OptimizedImage'
import { CountUp } from '../../motion/CountUp'
/** Images d’origine de la page Programmes */
const PROGRAMME_IMAGES: Record<string, string[]> = {
  freelances: [
    'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=600&fit=crop&q=80&auto=format',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=600&fit=crop&q=80&auto=format',
  ],
  etudiants: [
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop&q=80&auto=format',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop&q=80&auto=format',
  ],
  'open-source': [
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop&q=80&auto=format',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80&auto=format',
  ],
  networking: [
    'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&h=600&fit=crop&q=80&auto=format',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&q=80&auto=format',
  ],
}

const PROGRAMME_CTA: Record<
  string,
  { href: string; labelFr: string; labelEn: string }
> = {
  freelances: {
    href: 'https://freelance.kobecorporation.com',
    labelFr: 'Rejoindre le programme Freelance',
    labelEn: 'Join the Freelance Program',
  },
  etudiants: {
    href: 'https://internship.kobecorporation.com',
    labelFr: 'Postuler pour un stage',
    labelEn: 'Apply for an internship',
  },
  'open-source': {
    href: 'https://open-source.kobecorporation.com',
    labelFr: 'Voir nos projets GitHub',
    labelEn: 'View our GitHub projects',
  },
  networking: {
    href: 'https://community.kobecorporation.com',
    labelFr: 'Rejoindre la communauté',
    labelEn: 'Join the community',
  },
}

/** Fond nuit sobre : un halo bleu côté visuels, une touche ambrée opposée, une trame de points estompée. */
function NightDecor({ visualsRight }: { visualsRight: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[#050914]" />
      <div
        className={`absolute top-1/2 h-[46rem] w-[46rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.2),transparent_62%)] ${
          visualsRight ? '-right-56' : '-left-56'
        }`}
      />
      <div
        className={`absolute -bottom-48 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(253,192,2,0.07),transparent_62%)] ${
          visualsRight ? '-left-32' : '-right-32'
        }`}
      />
      <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  )
}

/** Pastille ronde des listes Avantages / Garanties */
function ListMark({ tone, isNight }: { tone: 'brand' | 'accent'; isNight: boolean }) {
  const styles =
    tone === 'brand'
      ? isNight
        ? 'bg-brand-500/15 text-brand-300 ring-brand-400/30'
        : 'bg-brand-50 text-brand-600 ring-brand-200'
      : isNight
        ? 'bg-accent-400/10 text-accent-300 ring-accent-400/30'
        : 'bg-accent-400/15 text-[#A67C00] ring-accent-400/40'
  return (
    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ring-1 ${styles}`}>
      <CheckIcon className="h-3 w-3" strokeWidth={2.5} />
    </span>
  )
}

function EcosystemPrograms() {
  const { language } = useLanguage()
  const statsPayload = useEcosystemStats()

  return (
    <>
      {programmes.map((programme, index) => {
        const details = programmeDetails[programme.id as keyof typeof programmeDetails]
        const images = PROGRAMME_IMAGES[programme.id] ?? []
        const cta = PROGRAMME_CTA[programme.id]
        const reverse = index % 2 === 1
        /** Alterne : nuit animé → blanc → nuit → blanc */
        /** Calé sur Networking (nuit) en remontant : blanc → nuit → blanc → nuit */
        const isNight = index % 2 === 1
        const benefits = language === 'fr' ? details?.benefits : details?.benefitsEn
        const guarantees = language === 'fr' ? details?.guarantees : details?.guaranteesEn
        const stats = getProgrammeStats(programme.id, statsPayload)
        const title = language === 'fr' ? programme.title : programme.titleEn
        const showIntro = index === 0

        return (
          <section
            key={programme.id}
            id={programme.id}
            className={`relative isolate scroll-mt-24 overflow-hidden pb-12 md:pb-24 ${
              showIntro ? 'pt-12 md:pt-28' : 'pt-10 md:pt-20'
            } ${
              isNight
                ? 'bg-night-bg text-[#f3f6fa]'
                : 'bg-[#f4f8fc] text-ink'
            }`}
          >
            {showIntro && (
              <div id="programs" className="absolute -top-24 h-px w-px" aria-hidden="true" />
            )}
            {isNight ? (
              <NightDecor visualsRight={reverse} />
            ) : (
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <OptimizedImage
                  src="/assets/brand/missions/missions-section-bg.jpg"
                  alt=""
                  className="h-full w-full object-cover object-center"
                />
              </div>
            )}

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {showIntro && (
                <div data-home-header className="mx-auto mb-8 max-w-3xl text-center md:mb-16">
                  <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-brand-600">
                    <span className="h-px w-8 bg-accent-400" aria-hidden="true" />
                    {language === 'fr' ? 'Quatre parcours' : 'Four paths'}
                  </p>
                  <h2 className="mt-4 text-balance font-display text-[1.85rem] text-ink sm:text-3xl md:text-5xl md:leading-tight">
                    {language === 'fr' ? (
                      <>
                        Choisis ton{' '}
                        <span className="text-brand-500">entrée</span>
                      </>
                    ) : (
                      <>
                        Choose your{' '}
                        <span className="text-brand-500">entry</span>
                      </>
                    )}
                  </h2>
                  <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">
                    {language === 'fr'
                      ? 'Chaque programme a son rythme, ses garanties et ses prochaines portes — les inscriptions en ligne arrivent bientôt.'
                      : 'Each program has its pace, guarantees and next doors — online enrollment is coming soon.'}
                  </p>
                </div>
              )}

              <div
                data-home-panel
                className={`relative grid items-stretch gap-0 overflow-hidden rounded-[1.75rem] lg:grid-cols-12 ${
                  isNight
                    ? 'border border-white/[0.08] bg-[#0A1426] shadow-[0_40px_100px_-45px_rgba(0,113,252,0.6)]'
                    : 'border border-brand-100/90 bg-white shadow-[0_20px_50px_-28px_rgba(0,113,252,0.35)]'
                }`}
              >
                {isNight && (
                  <span
                    className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/70 to-transparent"
                    aria-hidden="true"
                  />
                )}
                <div
                  className={`relative flex flex-col gap-3 p-3 sm:p-4 lg:col-span-5 lg:gap-4 lg:p-5 ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  {images.map((imageUrl, imgIndex) => (
                    <div
                      key={imageUrl}
                      className={`relative overflow-hidden rounded-2xl ${isNight ? 'ring-1 ring-white/10' : ''} ${
                        imgIndex === 0
                          ? 'min-h-[168px] flex-1 sm:min-h-[200px] lg:min-h-[260px]'
                          : 'min-h-[132px] flex-[0.85] sm:min-h-[160px] lg:min-h-[200px]'
                      }`}
                    >
                      <OptimizedImage
                        data-parallax={imgIndex === 0 ? '-5' : '-4'}
                        src={imageUrl}
                        alt={`${title} — ${imgIndex + 1}`}
                        width={800}
                        height={600}
                        priority="low"
                        className="absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover"
                      />
                      <div
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent ${
                          isNight ? 'from-[#050914]/75 via-[#050914]/10' : 'from-ink/40 via-transparent'
                        }`}
                        aria-hidden="true"
                      />
                      {imgIndex === 0 && (
                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                          <span
                            className="font-display text-4xl leading-none text-white/85 drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)] md:text-5xl"
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`flex h-11 w-11 items-center justify-center rounded-xl border backdrop-blur-sm ${
                              isNight
                                ? 'border-white/20 bg-white/10 text-white'
                                : 'border-white/40 bg-white/90 text-brand-600'
                            }`}
                          >
                            {programme.icon}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div
                  className={`flex flex-col justify-center p-5 sm:p-8 md:p-10 lg:col-span-7 lg:p-12 xl:p-14 ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div data-home-header>
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.28em] ${
                        isNight ? 'text-accent-400' : 'text-brand-600'
                      }`}
                    >
                      {title}
                    </p>
                    <h2
                      className={`mt-3 text-balance font-display text-[1.45rem] leading-snug sm:text-2xl md:text-4xl md:leading-tight ${
                        isNight ? 'text-white' : 'text-ink'
                      }`}
                    >
                      {language === 'fr' ? programme.slogan : programme.sloganEn}
                    </h2>
                    <p
                      className={`mt-4 max-w-2xl text-base leading-relaxed md:text-lg ${
                        isNight ? 'text-white/70' : 'text-neutral-600'
                      }`}
                    >
                      {language === 'fr' ? programme.description : programme.descriptionEn}
                    </p>
                  </div>

                  {stats.length > 0 && (
                    <ul
                      data-stagger
                      className={`mt-6 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-3 ${
                        isNight ? '' : 'border-y border-neutral-200 py-4 sm:py-5'
                      }`}
                    >
                      {stats.map((stat) => (
                        <li
                          key={stat.id}
                          className={`min-w-0 text-center sm:text-left ${
                            isNight
                              ? 'rounded-2xl border border-white/[0.08] bg-white/[0.03] px-3 py-3 sm:px-4 sm:py-4'
                              : ''
                          }`}
                        >
                          <p
                            className={`font-display text-xl sm:text-2xl md:text-3xl ${
                              isNight ? 'text-white' : 'text-brand-600'
                            }`}
                          >
                            <CountUp value={formatEcosystemStatValue(stat, language)} />
                          </p>
                          <p
                            className={`mt-1 break-words text-[0.58rem] font-semibold uppercase leading-tight tracking-[0.06em] sm:text-[0.7rem] sm:tracking-[0.18em] md:text-xs ${
                              isNight ? 'text-brand-300/80' : 'text-neutral-500'
                            }`}
                          >
                            {stat.label[language]}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {benefits && (
                    <div className="mt-8">
                      <p
                        className={`text-xs font-semibold uppercase tracking-[0.22em] ${
                          isNight ? 'text-white/45' : 'text-neutral-500'
                        }`}
                      >
                        {language === 'fr' ? 'Avantages' : 'Benefits'}
                      </p>
                      <ul data-stagger className="mt-4 grid gap-2.5 sm:grid-cols-2">
                        {benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2.5">
                            <ListMark tone="brand" isNight={isNight} />
                            <span
                              className={`text-sm leading-relaxed ${
                                isNight ? 'text-white/80' : 'text-neutral-700'
                              }`}
                            >
                              {benefit}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {guarantees && (
                    <div className="mt-8">
                      <p
                        className={`text-xs font-semibold uppercase tracking-[0.22em] ${
                          isNight ? 'text-white/45' : 'text-neutral-500'
                        }`}
                      >
                        {language === 'fr' ? 'Garanties' : 'Guarantees'}
                      </p>
                      <ul data-stagger className="mt-4 grid gap-2.5 sm:grid-cols-2">
                        {guarantees.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <ListMark tone="accent" isNight={isNight} />
                            <span
                              className={`text-sm leading-relaxed ${
                                isNight ? 'text-white/80' : 'text-neutral-700'
                              }`}
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
                    {cta && (
                      <Button
                        href={cta.href}
                        disabled
                        variant="primary"
                        size="lg"
                        className="w-full justify-center whitespace-normal !rounded-2xl text-center !border-0 !bg-accent-400/80 !px-4 !py-3.5 !text-sm !leading-snug !text-ink sm:w-auto sm:!rounded-full sm:!px-8 sm:!py-4 sm:!text-base"
                        icon={<ArrowRightIcon className="h-5 w-5" />}
                        iconPosition="right"
                      >
                        {language === 'fr' ? cta.labelFr : cta.labelEn}
                      </Button>
                    )}
                    <span
                      className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                        isNight ? 'text-white/40' : 'text-neutral-400'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-400/80" aria-hidden="true" />
                      {language === 'fr' ? 'Bientôt disponible' : 'Coming soon'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}

export default EcosystemPrograms

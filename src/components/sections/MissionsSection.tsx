import { NavLink } from 'react-router-dom'
import {
  ShieldCheckIcon,
  ChartBarIcon,
  ViewfinderCircleIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { localizePath } from '../../utils/locale'
import { OptimizedImage } from '../OptimizedImage'

function MissionsSection() {
  const { language, t } = useLanguage()
  const { elementRef } = useScrollAnimation({ threshold: 0.15 })

  const missions = [
    {
      icon: ShieldCheckIcon,
      title: t('home.missions.secure.title'),
      text: t('home.missions.secure.text'),
    },
    {
      icon: ChartBarIcon,
      title: t('home.missions.modernize.title'),
      text: t('home.missions.modernize.text'),
    },
    {
      icon: ViewfinderCircleIcon,
      title: t('home.missions.measure.title'),
      text: t('home.missions.measure.text'),
    },
  ]

  return (
    <section
      id="missions"
      ref={elementRef}
      className="section-band relative overflow-hidden bg-[#f4f8fc]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <OptimizedImage
          src="/assets/brand/missions/missions-section-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-28 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Colonne gauche */}
          <div data-home-header className="lg:col-span-5">
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-brand-600">
              <span className="h-px w-7 bg-accent-400" aria-hidden="true" />
              {t('home.missions.eyebrow')}
            </p>
            <h2 className="mt-4 text-balance font-display text-[1.75rem] leading-tight text-ink sm:text-3xl md:text-4xl lg:text-5xl">
              {language === 'fr' ? (
                <>
                  Nos <span className="text-brand-500">missions</span> prioritaires
                </>
              ) : (
                <>
                  Our priority <span className="text-brand-500">missions</span>
                </>
              )}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-600 md:text-lg">
              {t('home.missions.subtitle')}
            </p>

            <div className="relative mt-7 md:mt-10">
              <span
                className="pointer-events-none absolute bottom-8 left-[1.375rem] top-8 hidden w-px bg-gradient-to-b from-accent-400/80 via-accent-400/50 to-accent-400/20 sm:block"
                aria-hidden="true"
              />
              <ul data-stagger className="space-y-4">
              {missions.map((mission) => {
                const Icon = mission.icon
                return (
                  <li key={mission.title} className="group relative">
                    <span
                      className="absolute left-[1.2rem] top-1/2 z-20 hidden h-2 w-2 -translate-y-1/2 rounded-full bg-accent-400 shadow-[0_0_8px_rgba(253,192,2,0.7)] sm:block"
                      aria-hidden="true"
                    />
                    <NavLink
                      to={localizePath('/services', language)}
                      className="flex items-center gap-3 rounded-2xl border border-brand-100/90 bg-white p-4 shadow-[0_14px_36px_-24px_rgba(0,113,252,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-[0_20px_44px_-22px_rgba(0,113,252,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 sm:gap-4 sm:pl-10 md:p-5 md:pl-12"
                    >
                      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center text-white">
                        <svg
                          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_6px_14px_rgba(0,113,252,0.4)]"
                          viewBox="0 0 48 48"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M24 3 L42 14 L42 34 L24 45 L6 34 L6 14 Z"
                            className="fill-brand-500 stroke-brand-400"
                            strokeWidth="1"
                          />
                        </svg>
                        <Icon className="relative z-10 h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-base font-semibold text-ink md:text-lg">
                          {mission.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-neutral-600">
                          {mission.text}
                        </span>
                      </span>
                      <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-200 bg-brand-50 text-brand-600 transition-colors group-hover:border-brand-400 group-hover:bg-brand-500 group-hover:text-white sm:flex">
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </NavLink>
                  </li>
                )
              })}
              </ul>
            </div>
          </div>

          {/* Panneau Why KOBE */}
          <div className="relative lg:col-span-7">
            <div
              data-home-panel
              className="missions-why relative flex h-full min-h-[28rem] flex-col overflow-hidden rounded-[1.75rem] border border-brand-400/30 bg-[#050914] shadow-[0_0_0_1px_rgba(31,195,251,0.1),0_32px_80px_-28px_rgba(0,113,252,0.55)] sm:min-h-[420px] lg:min-h-[580px]"
            >
              {/* Horizon Terre */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                {/* Plus haute que le cadre : la parallaxe ne doit pas découvrir de bord vide */}
                <OptimizedImage
                  data-parallax="-6"
                  src="/assets/brand/mission-africa-tech.jpg"
                  alt=""
                  className="h-[112%] w-full object-cover object-center opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/75 to-[#050914]/55" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#050914]/70 via-[#050914]/35 to-transparent" />
              </div>

              {/* Contenu — briefing legacy */}
              <div className="relative z-10 flex h-full flex-1 flex-col p-5 sm:p-7 md:p-9 lg:p-11">
                <p
                  className="pointer-events-none absolute right-6 top-4 font-display text-[5.5rem] leading-none text-white/[0.06] md:right-8 md:top-6 md:text-[7rem]"
                  aria-hidden="true"
                >
                  KOBE
                </p>

                <div className="relative max-w-[22rem] md:max-w-[24rem]">
                  <div className="inline-flex items-center gap-2 rounded-full border border-accent-400/40 bg-accent-400/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-300 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                    {t('home.missions.whyEyebrow')}
                  </div>

                  <h3 className="mt-5 text-balance font-display text-[1.65rem] leading-[1.12] text-white sm:mt-6 sm:text-3xl md:text-4xl">
                    {language === 'fr' ? (
                      <>
                        Construire un{' '}
                        <span className="text-brand-400">héritage</span> utile.
                      </>
                    ) : (
                      <>
                        Build a useful{' '}
                        <span className="text-brand-400">legacy</span>.
                      </>
                    )}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65 md:text-[0.95rem]">
                    {t('home.missions.whyText')}
                  </p>
                </div>

                <ul className="relative mt-7 grid max-w-xl grid-cols-1 gap-2.5 sm:max-w-none sm:grid-cols-2 lg:mt-8 lg:grid-cols-3">
                  {(
                    [
                      { key: 'africa', n: '01' },
                      { key: 'delivery', n: '02' },
                      { key: 'legacy', n: '03' },
                    ] as const
                  ).map((item) => (
                    <li
                      key={item.key}
                      className="rounded-2xl border border-white/10 bg-white/[0.06] px-3.5 py-3.5 backdrop-blur-md transition-colors hover:border-brand-400/35 hover:bg-white/[0.09]"
                    >
                      <span className="font-display text-[0.65rem] tracking-[0.2em] text-brand-300">
                        {item.n}
                      </span>
                      <p className="mt-1.5 font-display text-sm text-white">
                        {t(`home.missions.whyPoints.${item.key}.label`)}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-white/55">
                        {t(`home.missions.whyPoints.${item.key}.text`)}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-auto pt-8">
                  <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#050914]/55 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5">
                    <p className="max-w-xs text-sm leading-relaxed text-white/70">
                      {language === 'fr'
                        ? 'Un partenaire tech pour avancer sans friction — de l’idée à la prod.'
                        : 'A tech partner to move without friction — from idea to production.'}
                    </p>
                    <NavLink
                      to={localizePath('/contact', language)}
                      className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-accent-400 px-7 py-3 text-sm font-semibold text-[#171717] shadow-[0_12px_32px_-10px_rgba(253,192,2,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-300 sm:w-auto"
                    >
                      {t('home.missions.cta')}
                      <ArrowRightIcon className="h-4 w-4" />
                    </NavLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MissionsSection

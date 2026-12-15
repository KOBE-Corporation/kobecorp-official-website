import {
  CheckBadgeIcon,
  ShieldCheckIcon,
  SparklesIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { Button } from '../ui/Button'

function MissionsSection() {
  const { t } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.15 })

  const missions = [
    {
      icon: ShieldCheckIcon,
      title: t('home.missions.secure.title'),
      text: t('home.missions.secure.text'),
    },
    {
      icon: SparklesIcon,
      title: t('home.missions.modernize.title'),
      text: t('home.missions.modernize.text'),
    },
    {
      icon: CheckBadgeIcon,
      title: t('home.missions.measure.title'),
      text: t('home.missions.measure.text'),
    },
  ]

  return (
    <section
      id="missions"
      ref={elementRef}
      className="section-band section-band-frost relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(0,113,252,0.05)_0%,transparent_40%,rgba(253,192,2,0.06)_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div
            className={`lg:col-span-5 transition-all duration-700 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
              {t('home.missions.eyebrow')}
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-ink md:text-4xl lg:text-5xl">
              {t('home.missions.title')}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-600 md:text-lg">
              {t('home.missions.subtitle')}
            </p>

            <ul className="mt-10 space-y-4">
              {missions.map((mission, index) => {
                const Icon = mission.icon
                return (
                  <li
                    key={mission.title}
                    className={`group flex gap-4 rounded-2xl border border-brand-100/80 bg-white/80 p-4 shadow-sm backdrop-blur transition-all duration-500 hover:border-brand-300 hover:shadow-md ${
                      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                    }`}
                    style={{ transitionDelay: `${150 + index * 100}ms` }}
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-500/20 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-base font-semibold text-ink">
                        {mission.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-neutral-600">
                        {mission.text}
                      </span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div
            className={`relative overflow-hidden rounded-[2rem] lg:col-span-7 transition-all duration-700 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
            }`}
            style={{ transitionDelay: '180ms' }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#022D8F] via-[#0071FC] to-[#050914]" />
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 20% 20%, rgba(253,192,2,0.25), transparent 35%), radial-gradient(circle at 80% 70%, rgba(31,195,251,0.3), transparent 40%)',
              }}
              aria-hidden="true"
            />
            <div
              className="absolute -right-10 top-16 h-40 w-40 rounded-full border border-white/20"
              aria-hidden="true"
            />
            <div
              className="absolute bottom-20 left-10 h-24 w-24 rotate-12 rounded-3xl border border-accent-400/30"
              aria-hidden="true"
            />

            <div className="relative z-10 flex min-h-[420px] flex-col justify-between gap-12 p-8 md:p-12 lg:min-h-full lg:p-14">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                  {t('home.missions.whyEyebrow')}
                </div>
                <h3 className="max-w-md font-display text-3xl leading-snug text-white md:text-4xl">
                  {t('home.missions.whyTitle')}
                </h3>
                <p className="max-w-lg text-base leading-relaxed text-white/80 md:text-lg">
                  {t('home.missions.whyText')}
                </p>
              </div>

              <Button
                to="/contact"
                variant="secondary"
                size="md"
                className="w-full justify-center border-0 bg-white text-brand-700 hover:bg-brand-50 sm:w-auto"
                icon={<ArrowRightIcon className="h-4 w-4" />}
                iconPosition="right"
              >
                {t('home.missions.cta')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MissionsSection

import { NavLink } from 'react-router-dom'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { services } from '../../data/siteContent'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'

interface ServicesGridProps {
  showIntro?: boolean
}

function ServicesGrid({ showIntro = true }: ServicesGridProps) {
  const { language, t } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 })
  const lp = useLocalizedPath()

  const [featured, ...rest] = services

  return (
    <section
      id="services"
      ref={elementRef}
      className="section-band section-band-frost relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(0,113,252,0.1),transparent_45%),radial-gradient(ellipse_at_10%_100%,rgba(253,192,2,0.06),transparent_40%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        {showIntro && (
          <div
            className={`mb-14 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between transition-all duration-700 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
                {language === 'fr' ? 'Expertises' : 'Expertise'}
              </p>
              <h2 className="mt-3 font-display text-3xl text-ink md:text-5xl">
                {t('home.services.title')}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-lg">
                {language === 'fr'
                  ? 'Des solutions technologiques complètes pour transformer vos idées en réalité.'
                  : 'Complete technology solutions to transform your ideas into reality.'}
              </p>
            </div>
            <NavLink
              to={lp('/contact')}
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-brand-200 bg-white/80 px-5 py-2.5 text-sm font-semibold text-brand-700 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md md:self-auto"
            >
              {language === 'fr' ? 'Planifier un rendez-vous' : 'Schedule a meeting'}
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </NavLink>
          </div>
        )}

        <div className="grid gap-5 lg:grid-cols-12">
          {featured && (
            <article
              className={`immersive-tile group relative flex min-h-[320px] flex-col overflow-hidden rounded-[1.75rem] border border-brand-100/80 bg-gradient-to-br from-white via-white to-brand-50/80 p-8 shadow-[0_24px_60px_-36px_rgba(0,113,252,0.4)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-brand-300 lg:col-span-7 lg:min-h-[380px] lg:p-10 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-400/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-0 right-0 h-40 w-40 translate-x-8 translate-y-8 rounded-[2rem] border border-brand-200/60"
                aria-hidden="true"
              />
              <div className="relative mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-500/30">
                <div className="[&_svg]:h-7 [&_svg]:w-7 [&_svg]:!text-white">{featured.icon}</div>
              </div>
              <h3 className="relative font-display text-2xl text-ink md:text-3xl">
                {language === 'fr' ? featured.title : featured.titleEn}
              </h3>
              <p className="relative mt-4 max-w-md flex-1 text-base leading-relaxed text-neutral-600">
                {language === 'fr' ? featured.desc : featured.descEn}
              </p>
              <NavLink
                to={lp('/services')}
                className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition-all hover:gap-3 hover:text-brand-700"
              >
                {language === 'fr' ? 'En savoir plus' : 'Learn more'}
                <ArrowRightIcon className="h-4 w-4" />
              </NavLink>
            </article>
          )}

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {rest.map((service, index) => (
              <article
                key={service.slug}
                className={`immersive-tile group relative flex flex-col overflow-hidden rounded-3xl border border-brand-100/80 bg-white/75 p-6 shadow-[0_16px_40px_-32px_rgba(0,113,252,0.3)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-brand-300 hover:shadow-[0_24px_50px_-28px_rgba(0,113,252,0.45)] ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${(index + 1) * 90}ms` }}
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-500/25">
                    <div className="scale-90 [&_svg]:h-5 [&_svg]:w-5 [&_svg]:!text-white">{service.icon}</div>
                  </div>
                  <span className="font-display text-xs font-semibold text-brand-400/70">
                    {String(index + 2).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display text-lg text-ink transition-colors group-hover:text-brand-600">
                  {language === 'fr' ? service.title : service.titleEn}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                  {language === 'fr' ? service.desc : service.descEn}
                </p>
                <NavLink
                  to={lp('/services')}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition-all hover:gap-3"
                >
                  {language === 'fr' ? 'En savoir plus' : 'Learn more'}
                  <ArrowRightIcon className="h-4 w-4" />
                </NavLink>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServicesGrid

import { NavLink } from 'react-router-dom'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { programmes } from '../../data/siteContent'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'
import { HexField } from './HexField'

function ProgramsPreview() {
  const { language, t } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 })
  const lp = useLocalizedPath()

  return (
    <section
      id="programs"
      ref={elementRef}
      className="section-band section-band-night relative overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
        <HexField density="lite" idPrefix="programs-hex" className="opacity-80" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(0,113,252,0.22),transparent_50%),radial-gradient(ellipse_at_10%_90%,rgba(253,192,2,0.12),transparent_40%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div
          className={`mb-14 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-400">
              {language === 'fr' ? 'Communauté' : 'Community'}
            </p>
            <h2 className="mt-3 font-display text-3xl text-white md:text-5xl">
              {t('home.programs.title')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/65 md:text-lg">
              {language === 'fr'
                ? 'Freelances, étudiants, open source et networking — distinct de nos services clients'
                : 'Freelancers, students, open source and networking — separate from client services'}
            </p>
          </div>
          <NavLink
            to={lp('/programmes')}
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:border-brand-400/50 hover:bg-white/10 md:self-auto"
          >
            {language === 'fr' ? "Découvrir l’écosystème" : 'Explore the ecosystem'}
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </NavLink>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {programmes.map((programme, index) => (
            <article
              key={programme.id}
              className={`group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.07] ${
                index % 2 === 1 ? 'sm:mt-8' : ''
              } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div
                className="pointer-events-none absolute -right-10 top-0 h-32 w-32 rounded-full bg-brand-500/10 blur-2xl transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-brand-500/25 text-brand-200 transition-colors group-hover:border-brand-400/40 group-hover:text-accent-300">
                  <div className="[&_svg]:h-6 [&_svg]:w-6">{programme.icon}</div>
                </div>
                <span className="font-display text-sm text-white/25">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="font-display text-xl text-white md:text-2xl">
                {language === 'fr' ? programme.title : programme.titleEn}
              </h3>
              <p className="mt-2 text-sm font-medium text-accent-400">
                {language === 'fr' ? programme.slogan : programme.sloganEn}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/55 md:text-base">
                {language === 'fr'
                  ? programme.description.substring(0, 120) + '…'
                  : programme.descriptionEn.substring(0, 120) + '…'}
              </p>
              <NavLink
                to={lp(`/programmes#${programme.id}`)}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition-all hover:gap-3 hover:text-brand-200"
              >
                {language === 'fr' ? 'Découvrir' : 'Discover'}
                <ArrowRightIcon className="h-4 w-4" />
              </NavLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProgramsPreview

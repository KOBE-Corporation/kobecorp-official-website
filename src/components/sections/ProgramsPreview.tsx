import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ArrowRightIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { programmes } from '../../data/siteContent'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'

function ProgramsPreview() {
  const { language, t } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 })
  const lp = useLocalizedPath()
  const [hovered, setHovered] = useState<string | null>(programmes[0]?.id ?? null)

  return (
    <section
      id="programs"
      ref={elementRef}
      className="section-band section-band-ink relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(0,113,252,0.2),transparent_45%),radial-gradient(ellipse_at_100%_100%,rgba(253,192,2,0.1),transparent_40%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div
          className={`mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between transition-all duration-700 ${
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
            <p className="mt-4 text-base leading-relaxed text-white/60 md:text-lg">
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

        {/* Rail éditorial — une rangée par programme */}
        <ul className="relative border-t border-white/10">
          {programmes.map((programme, index) => {
            const isActive = hovered === programme.id
            return (
              <li
                key={programme.id}
                className={`group border-b border-white/10 transition-all duration-500 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
                onMouseEnter={() => setHovered(programme.id)}
                onFocus={() => setHovered(programme.id)}
              >
                <NavLink
                  to={lp(`/programmes#${programme.id}`)}
                  className="relative grid items-center gap-4 py-6 md:grid-cols-[5.5rem_1fr_auto] md:gap-8 md:py-8 lg:grid-cols-[6.5rem_minmax(0,1.1fr)_minmax(0,1fr)_auto]"
                >
                  <span
                    className={`font-display text-4xl leading-none transition-colors duration-300 md:text-5xl ${
                      isActive ? 'text-brand-400' : 'text-white/15 group-hover:text-white/30'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="min-w-0">
                    <span className="flex items-center gap-3">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                          isActive
                            ? 'border-brand-400/40 bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                            : 'border-white/15 bg-white/5 text-brand-300'
                        }`}
                      >
                        <span className="[&_svg]:h-5 [&_svg]:w-5 [&_svg]:!text-current">
                          {programme.icon}
                        </span>
                      </span>
                      <span>
                        <span className="block font-display text-xl text-white md:text-2xl">
                          {language === 'fr' ? programme.title : programme.titleEn}
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-accent-400">
                          {language === 'fr' ? programme.slogan : programme.sloganEn}
                        </span>
                      </span>
                    </span>
                  </span>

                  <span
                    className={`hidden max-w-md text-sm leading-relaxed transition-all duration-300 lg:block ${
                      isActive ? 'translate-x-0 text-white/70 opacity-100' : 'translate-x-2 text-white/40 opacity-70'
                    }`}
                  >
                    {language === 'fr'
                      ? programme.description.substring(0, 110) + '…'
                      : programme.descriptionEn.substring(0, 110) + '…'}
                  </span>

                  <span
                    className={`ml-auto flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? 'border-brand-400 bg-brand-500 text-white'
                        : 'border-white/15 text-white/50 group-hover:border-white/30 group-hover:text-white'
                    }`}
                  >
                    <ArrowUpRightIcon className="h-5 w-5" />
                  </span>
                </NavLink>

                {/* Description mobile */}
                <p
                  className={`pb-5 text-sm leading-relaxed text-white/55 transition-all duration-300 lg:hidden ${
                    isActive ? 'max-h-24 opacity-100' : 'max-h-0 overflow-hidden opacity-0'
                  }`}
                >
                  {language === 'fr'
                    ? programme.description.substring(0, 130) + '…'
                    : programme.descriptionEn.substring(0, 130) + '…'}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default ProgramsPreview

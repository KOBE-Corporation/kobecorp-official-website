import { NavLink } from 'react-router-dom'
import { ArrowRightIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'

const SLOTS = [
  {
    id: 'slot-1',
    accent: 'from-brand-500/20 via-brand-400/10 to-transparent',
    frame: 'bg-[#0B1220]',
  },
  {
    id: 'slot-2',
    accent: 'from-accent-400/25 via-brand-400/10 to-transparent',
    frame: 'bg-[#111827]',
  },
  {
    id: 'slot-3',
    accent: 'from-cyan-400/20 via-brand-500/10 to-transparent',
    frame: 'bg-[#0F172A]',
  },
] as const

function PortfolioPreview() {
  const { language } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 })
  const lp = useLocalizedPath()

  return (
    <section
      id="portfolio"
      ref={elementRef}
      className="section-band relative overflow-hidden bg-white"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(0,113,252,0.08),transparent_45%),radial-gradient(ellipse_at_10%_100%,rgba(253,192,2,0.06),transparent_40%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(rgba(15,23,42,0.06) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div
          className={`mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
              Portfolio
            </p>
            <h2 className="mt-3 font-display text-3xl text-ink md:text-5xl">
              {language === 'fr' ? 'Nos réalisations' : 'Our work'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-lg">
              {language === 'fr'
                ? 'Mockups et études de cas à venir — un espace honnête, prêt à accueillir vos prochaines références KOBE.'
                : 'Upcoming mockups and case studies — an honest space ready for the next KOBE references.'}
            </p>
          </div>
          <NavLink
            to={lp('/portfolio')}
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-brand-200 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md md:self-auto"
          >
            {language === 'fr' ? 'Voir le portfolio' : 'View portfolio'}
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </NavLink>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SLOTS.map((slot, index) => (
            <NavLink
              key={slot.id}
              to={lp('/portfolio')}
              className={`group relative flex min-h-[300px] flex-col overflow-hidden rounded-[1.5rem] border border-brand-100/80 bg-white shadow-[0_18px_40px_-28px_rgba(0,113,252,0.35)] transition-all duration-500 hover:-translate-y-1 hover:border-brand-300 hover:shadow-[0_28px_55px_-28px_rgba(0,113,252,0.45)] ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${120 + index * 90}ms` }}
            >
              {/* Cadre mockup */}
              <div className={`relative m-4 overflow-hidden rounded-2xl ${slot.frame}`}>
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${slot.accent}`}
                  aria-hidden="true"
                />
                <div className="relative aspect-[16/10] p-4">
                  <div className="flex h-full flex-col rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                    <div className="mb-3 flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-white/25" />
                      <span className="h-2 w-2 rounded-full bg-white/25" />
                      <span className="h-2 w-2 rounded-full bg-white/25" />
                    </div>
                    <div className="grid flex-1 grid-cols-3 gap-2">
                      <div className="col-span-2 rounded-lg bg-white/10" />
                      <div className="rounded-lg bg-brand-400/30" />
                      <div className="rounded-lg bg-white/10" />
                      <div className="col-span-2 rounded-lg bg-white/10" />
                    </div>
                  </div>
                  <span className="absolute bottom-5 left-5 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur">
                    {language === 'fr' ? 'À venir' : 'Soon'}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 items-end justify-between gap-3 px-5 pb-5">
                <div>
                  <h3 className="font-display text-lg text-ink group-hover:text-brand-600">
                    {language === 'fr' ? `Réalisation ${index + 1}` : `Case study ${index + 1}`}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-500">
                    {language === 'fr'
                      ? 'Emplacement réservé — mockup & livrable client.'
                      : 'Reserved slot — mockup & client deliverable.'}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-100 text-brand-600 transition-all group-hover:border-brand-400 group-hover:bg-brand-50">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PortfolioPreview

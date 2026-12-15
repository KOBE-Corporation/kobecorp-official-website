import { NavLink } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import { services } from '../../data/siteContent'
import { sectionIdMap } from '../../data/servicesPageContent'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'
import { OptimizedImage } from '../OptimizedImage'
import { BRAND_SERVICES_HUB_PATH } from '../../constants/brand'

interface ServicesGridProps {
  showIntro?: boolean
}

const BG = '#F6F6F6'
const INK = '#111827'
const MUTED = '#4B5563'

type Spot = {
  /** Zone cliquable sur le cube */
  hit: { left: string; top: string; width: string; height: string }
  /** Bloc texte à côté */
  label: {
    left: string
    top: string
    width: string
    align: 'left' | 'right' | 'center'
  }
}

/**
 * Positions calibrées sur l’illustration 16:9 (croix : haut / gauche / droite / bas).
 * Pourcentages relatifs au cadre de l’image.
 */
const SPOTS: Spot[] = [
  {
    // Développement — cube haut
    hit: { left: '43.5%', top: '7%', width: '13%', height: '24%' },
    label: { left: '58%', top: '10%', width: '20%', align: 'left' },
  },
  {
    // Hébergement — cube gauche
    hit: { left: '12%', top: '37%', width: '14%', height: '26%' },
    label: { left: '1.5%', top: '40%', width: '10%', align: 'right' },
  },
  {
    // Consultation — cube droit
    hit: { left: '74%', top: '37%', width: '14%', height: '26%' },
    label: { left: '89%', top: '40%', width: '10%', align: 'left' },
  },
  {
    // Formation — cube bas
    hit: { left: '43.5%', top: '68%', width: '13%', height: '24%' },
    label: { left: '58%', top: '72%', width: '20%', align: 'left' },
  },
]

function ServicesGrid({ showIntro = true }: ServicesGridProps) {
  const { language, t } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.08 })
  const lp = useLocalizedPath()
  const nodes = services.slice(0, 4)

  return (
    <section
      id="services"
      ref={elementRef}
      className="relative overflow-hidden"
      style={{ backgroundColor: BG }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.07) 1.1px, transparent 1.1px)',
          backgroundSize: '18px 18px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-20 sm:px-6 md:pt-24 lg:px-8 lg:pt-28">
        {showIntro && (
          <div
            className={`mx-auto max-w-3xl text-center transition-all duration-700 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#0071FC]">
              {language === 'fr' ? 'Expertises' : 'Expertise'}
            </p>
            <h2
              className="mt-4 font-display text-[1.85rem] font-semibold leading-[1.15] tracking-tight sm:text-4xl md:text-[2.75rem] lg:text-[3.15rem]"
              style={{ color: INK }}
            >
              <span className="md:block">{t('home.services.headlineLine1')}</span>{' '}
              <span className="md:block">{t('home.services.headlineLine2')}</span>
            </h2>
            <p
              className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-relaxed sm:text-base md:text-lg"
              style={{ color: MUTED }}
            >
              {t('home.services.subtitle')}
            </p>
          </div>
        )}
      </div>

      {/* Desktop / tablette large : image pleine largeur + textes + hotspots */}
      <div
        className={`relative mt-6 hidden w-full transition-all duration-700 md:mt-8 lg:block ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
        style={{ transitionDelay: '100ms' }}
      >
        <div className="relative mx-auto w-full max-w-[1600px]">
          <OptimizedImage
            src={BRAND_SERVICES_HUB_PATH}
            alt={
              language === 'fr'
                ? 'Hub KOBE — cliquez sur une expertise pour en savoir plus'
                : 'KOBE hub — click an expertise to learn more'
            }
            width={1600}
            height={900}
            priority="low"
            skipDerivedFormats
            className="relative block h-auto w-full select-none"
          />

          {nodes.map((service, index) => {
            const spot = SPOTS[index]
            const anchor = sectionIdMap[service.slug] || service.slug
            const title = language === 'fr' ? service.title : service.titleEn
            const desc = language === 'fr' ? service.desc : service.descEn
            const alignClass =
              spot.label.align === 'right'
                ? 'text-right'
                : spot.label.align === 'center'
                  ? 'text-center'
                  : 'text-left'

            return (
              <div key={service.slug} className="contents">
                {/* Texte explicatif noir */}
                <div
                  className={`pointer-events-none absolute z-20 hidden xl:block ${alignClass}`}
                  style={{
                    left: spot.label.left,
                    top: spot.label.top,
                    width: spot.label.width,
                  }}
                >
                  <p
                    className="font-display text-sm font-semibold leading-snug lg:text-[0.95rem]"
                    style={{ color: INK }}
                  >
                    {title}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed lg:text-xs" style={{ color: MUTED }}>
                    {desc}
                  </p>
                </div>

                {/* Zone cliquable sur le cube */}
                <NavLink
                  to={lp(`/services#${anchor}`)}
                  aria-label={title}
                  className="group absolute z-30 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071FC]/70"
                  style={{
                    left: spot.hit.left,
                    top: spot.hit.top,
                    width: spot.hit.width,
                    height: spot.hit.height,
                  }}
                >
                  <span
                    className="absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-300 group-hover:border-[#0071FC]/60 group-hover:bg-[#0071FC]/10 group-hover:shadow-[0_0_0_6px_rgba(0,113,252,0.12)]"
                    aria-hidden="true"
                  />
                  {/* Titre compact visible dès lg (si pas encore xl) */}
                  <span
                    className="pointer-events-none absolute left-1/2 top-full z-40 mt-2 w-max max-w-[12rem] -translate-x-1/2 rounded-md bg-white/95 px-2 py-1 text-center text-[11px] font-semibold shadow-md ring-1 ring-black/5 xl:hidden"
                    style={{ color: INK }}
                  >
                    {title}
                  </span>
                </NavLink>
              </div>
            )
          })}

          <NavLink
            to={lp('/services')}
            aria-label={language === 'fr' ? 'Voir tous les services' : 'See all services'}
            className="group absolute left-[43.5%] top-[38%] z-30 h-[24%] w-[13%] rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071FC]/70"
          >
            <span
              className="absolute inset-0 rounded-2xl transition-all duration-300 group-hover:bg-[#0071FC]/08 group-hover:shadow-[0_0_0_6px_rgba(0,113,252,0.12)]"
              aria-hidden="true"
            />
          </NavLink>
        </div>
      </div>

      {/* Mobile / tablette : image + liste claire (hotspots trop petits) */}
      <div
        className={`relative mt-8 block px-4 transition-all duration-700 sm:px-6 lg:hidden ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <OptimizedImage
          src={BRAND_SERVICES_HUB_PATH}
          alt={
            language === 'fr'
              ? 'Hub KOBE — expertises connectées'
              : 'KOBE hub — connected expertise'
          }
          width={1600}
          height={900}
          priority="low"
          skipDerivedFormats
          className="mx-auto h-auto w-full max-w-3xl select-none"
        />

        <ul className="mx-auto mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
          {nodes.map((service, index) => {
            const anchor = sectionIdMap[service.slug] || service.slug
            const title = language === 'fr' ? service.title : service.titleEn
            const desc = language === 'fr' ? service.desc : service.descEn

            return (
              <li key={service.slug}>
                <NavLink
                  to={lp(`/services#${anchor}`)}
                  className="group flex h-full gap-3 rounded-2xl border border-black/5 bg-white p-4 shadow-[0_10px_28px_-18px_rgba(15,23,42,0.35)] transition-all hover:-translate-y-0.5 hover:border-[#0071FC]/35"
                  style={{ transitionDelay: `${80 + index * 40}ms` }}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FF] ring-1 ring-[#D6E6FF] [&_svg]:h-5 [&_svg]:w-5 [&_svg]:!text-[#0071FC]">
                    {service.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-semibold" style={{ color: INK }}>
                      {title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed" style={{ color: MUTED }}>
                      {desc}
                    </span>
                  </span>
                </NavLink>
              </li>
            )
          })}
        </ul>
      </div>

    </section>
  )
}

export default ServicesGrid

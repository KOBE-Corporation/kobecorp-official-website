import {
  AcademicCapIcon,
  ArrowDownIcon,
  ArrowRightIcon,
  CodeBracketSquareIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import { useLanguage } from '../../../contexts/LanguageContext'
import { Button } from '../../ui/Button'
import { OptimizedImage } from '../../OptimizedImage'
import { BRAND_MASCOT_ECOSYSTEM_PATH } from '../../../constants/brand'
import { programmes } from '../../../data/siteContent'
import { scrollToSection } from '../../../utils/scrollToSection'

const FIRST_PROGRAMME_ID = programmes[0]?.id ?? 'programs'

const PILLARS = [
  {
    icon: CodeBracketSquareIcon,
    titleFr: 'Talent',
    titleEn: 'Talent',
    textFr: 'Freelances et contributeurs accompagnés pour exercer avec un cadre clair et des projets sérieux.',
    textEn: 'Freelancers and contributors supported with a clear framework and serious projects.',
  },
  {
    icon: AcademicCapIcon,
    titleFr: 'Pratique',
    titleEn: 'Practice',
    textFr: 'Stages et open source sur du code utile — mentorat, reviews, portfolio qui parle.',
    textEn: 'Internships and open source on useful code — mentoring, reviews, a portfolio that speaks.',
  },
  {
    icon: UserGroupIcon,
    titleFr: 'Réseau',
    titleEn: 'Network',
    textFr: 'Événements, mises en relation et communauté pour multiplier les opportunités.',
    textEn: 'Events, introductions and community to multiply opportunities.',
  },
] as const

function EcosystemNarrative() {
  const { language } = useLanguage()

  return (
    <section
      id="overview"
      className="section-band relative scroll-mt-24 overflow-hidden bg-[#f4f8fc] pb-12 pt-8 md:pb-24 md:pt-14"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <OptimizedImage
          src="/assets/brand/missions/missions-section-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-home-header
          className="grid items-center gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-12 lg:gap-16"
        >
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-brand-600">
              <span className="h-px w-8 bg-accent-400" aria-hidden="true" />
              {language === 'fr' ? 'Communauté KOBE' : 'KOBE Community'}
            </p>
            <h1 className="mt-4 text-balance font-display text-[1.85rem] font-semibold leading-[1.12] tracking-tight text-ink sm:text-3xl md:text-5xl lg:text-[3.25rem]">
              {language === 'fr' ? (
                <>
                  Écosystème{' '}
                  <span className="text-brand-500">talent</span>
                </>
              ) : (
                <>
                  Talent{' '}
                  <span className="text-brand-500">ecosystem</span>
                </>
              )}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">
              {language === 'fr'
                ? 'Freelances, étudiants, open source et networking — des parcours concrets pour grandir avec KOBE, distincts de nos services clients.'
                : 'Freelancers, students, open source and networking — concrete paths to grow with KOBE, separate from our client services.'}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">
              {language === 'fr'
                ? 'Un pont entre talents et opportunités : le vivier où freelances, étudiants et contributeurs progressent — pendant que nos services clients restent un parcours séparé.'
                : 'A bridge between talent and opportunity: the hub where freelancers, students and contributors grow — while client services stay a separate path.'}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              <Button
                to="/contact"
                variant="primary"
                size="md"
                className="btn-premium w-full justify-center !border-0 !bg-accent-400 !text-ink shadow-[0_14px_36px_-12px_rgba(253,192,2,0.65)] hover:!bg-[#FDCF02] sm:w-auto"
                icon={<ArrowRightIcon className="h-4 w-4" />}
                iconPosition="right"
              >
                {language === 'fr' ? 'Nous écrire' : 'Get in touch'}
              </Button>
              <a
                href={`#${FIRST_PROGRAMME_ID}`}
                onClick={(event) => {
                  if (scrollToSection(FIRST_PROGRAMME_ID)) event.preventDefault()
                }}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-subtle transition-all duration-300 hover:border-brand-300 hover:bg-brand-50 sm:w-auto"
              >
                {language === 'fr' ? 'Voir les parcours' : 'Browse paths'}
                <ArrowDownIcon className="h-4 w-4 text-brand-500 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[11.5rem] sm:max-w-[14rem] md:max-w-[18rem] md:justify-self-end">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.18),rgba(253,192,2,0.08)_50%,transparent_70%)] blur-2xl"
              aria-hidden="true"
            />
            <div className="hero-mascot-float relative z-10">
              <OptimizedImage
                data-parallax="-5"
                src={BRAND_MASCOT_ECOSYSTEM_PATH}
                alt=""
                width={720}
                height={720}
                priority="high"
                className="h-auto w-full object-contain"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <ul
          data-stagger
          className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4 md:mt-16 md:gap-8"
        >
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <li
                key={pillar.titleEn}
                className="group relative overflow-hidden rounded-[1.5rem] border border-brand-100/90 bg-white p-5 shadow-[0_14px_36px_-24px_rgba(0,113,252,0.35)] transition-[border-color,box-shadow] duration-300 hover:border-brand-200 hover:shadow-[0_22px_48px_-24px_rgba(0,113,252,0.5)] md:p-8"
              >
                <div
                  className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-brand-500/10 blur-2xl transition-transform duration-500 group-hover:scale-150"
                  aria-hidden="true"
                />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-brand-200 bg-brand-50 text-brand-600 transition-[transform,background-color,color] duration-300 group-hover:-translate-y-0.5 group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="relative mt-5 font-display text-xl text-ink md:text-2xl">
                  {language === 'fr' ? pillar.titleFr : pillar.titleEn}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">
                  {language === 'fr' ? pillar.textFr : pillar.textEn}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default EcosystemNarrative

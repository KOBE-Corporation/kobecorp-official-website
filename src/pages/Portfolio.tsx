import { NavLink } from 'react-router-dom'
import { ArrowDownIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../contexts/LanguageContext'
import SEO from '../components/SEO'
import { getSEOData } from '../data/seoData'
import { services, process } from '../data/siteContent'
import { sectionIdMap } from '../data/servicesPageContent'
import { Button } from '../components/ui/Button'
import StackMarquee from '../components/sections/StackMarquee'
import { PageScrollPolish } from '../components/motion/PageScrollPolish'
import { SectionRail } from '../components/navigation/SectionRail'
import { BRAND_MASCOT_PORTFOLIO_PATH } from '../constants/brand'
import { useLocalizedPath } from '../hooks/useLocalizedPath'
import { scrollToSection } from '../utils/scrollToSection'
import { INTRO_PRIMARY_BUTTON, INTRO_SECONDARY_BUTTON, PageIntro } from '../components/sections/page/PageIntro'
import { IconChip, NIGHT_CARD, PageSection } from '../components/sections/page/PageSection'
import { Accent, SectionHeading } from '../components/sections/page/SectionHeading'
import { CTA_PRIMARY_BUTTON, CTA_SECONDARY_LINK, PageCTA } from '../components/sections/page/PageCTA'

/** Emplacements prêts pour de futurs projets — aucun faux cas client. */
const PLACEHOLDER_SLOTS = 3

const RAIL_SECTIONS = [
  ['hero', 'portfolio'],
  ['projects', 'projects'],
  ['capabilities', 'capabilities'],
  ['stack', 'stack'],
  ['cta', 'contact'],
] as const

function Portfolio() {
  const { language, t } = useLanguage()
  const fr = language === 'fr'
  const localize = useLocalizedPath()
  const seo = getSEOData('/portfolio', language)
  const railSections = RAIL_SECTIONS.map(([id, key]) => ({ id, label: t(`nav.sections.${key}`) }))

  return (
    <>
      <SEO title={seo.title} description={seo.description} keywords={seo.keywords} />
      <PageScrollPolish skipIds={[]} bandSelectors={[]} />
      <SectionRail sections={railSections} />

      <PageIntro
        eyebrow="Portfolio"
        title={
          fr ? (
            <>
              Nos <Accent>réalisations</Accent>
            </>
          ) : (
            <>
              Our <Accent>work</Accent>
            </>
          )
        }
        lead={
          fr
            ? 'Espace dédié aux prochaines études de cas KOBE — honnête, extensible, sans inventaire fictif.'
            : 'A space for upcoming KOBE case studies — honest, extensible, with no fictional inventory.'
        }
        mascotSrc={BRAND_MASCOT_PORTFOLIO_PATH}
        actions={
          <>
            <Button
              to="/contact"
              variant="primary"
              size="md"
              className={INTRO_PRIMARY_BUTTON}
              icon={<ArrowRightIcon className="h-4 w-4" />}
              iconPosition="right"
            >
              {fr ? 'Discutons de votre idée' : "Let's discuss your idea"}
            </Button>
            <a
              href="#capabilities"
              onClick={(event) => {
                if (scrollToSection('capabilities')) event.preventDefault()
              }}
              className={INTRO_SECONDARY_BUTTON}
            >
              {fr ? 'Ce que nous construisons' : 'What we build'}
              <ArrowDownIcon className="h-4 w-4 text-brand-500 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </>
        }
      />

      <PageSection id="projects" tone="white">
        <SectionHeading
          eyebrow={fr ? 'Études de cas' : 'Case studies'}
          title={
            fr ? (
              <>
                Les prochaines <Accent>réalisations</Accent>
              </>
            ) : (
              <>
                Upcoming <Accent>case studies</Accent>
              </>
            )
          }
          description={
            fr
              ? 'Ces emplacements accueilleront nos réalisations clients au fil de leur publication.'
              : 'These slots will host our client work as it gets published.'
          }
        />
        <ul data-stagger className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-6">
          {Array.from({ length: PLACEHOLDER_SLOTS }).map((_, index) => (
            <li
              key={index}
              className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[1.5rem] border border-dashed border-brand-200 bg-[#f4f8fc] p-3 transition-[border-color,box-shadow] duration-300 hover:border-brand-300 hover:shadow-[0_22px_48px_-28px_rgba(0,113,252,0.45)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0A1426]">
                <div
                  className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.4),transparent_65%)] transition-transform duration-700 group-hover:scale-125"
                  aria-hidden="true"
                />
                <div className="relative flex h-full flex-col items-center justify-center gap-3">
                  <span className="font-display text-5xl leading-none text-white/15">{String(index + 1).padStart(2, '0')}</span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-400" aria-hidden="true" />
                    {fr ? 'À venir' : 'Coming soon'}
                  </span>
                </div>
              </div>
              <div className="px-3 pb-3 pt-5">
                <h3 className="font-display text-lg text-ink">{fr ? `Projet ${index + 1}` : `Project ${index + 1}`}</h3>
                <p className="mt-1 text-sm text-neutral-500">
                  {fr ? 'Emplacement réservé pour une réalisation client.' : 'Reserved slot for a client case study.'}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection id="capabilities" tone="night">
        <SectionHeading
          isNight
          eyebrow={fr ? 'Savoir-faire' : 'Capabilities'}
          title={
            fr ? (
              <>
                Ce que nous <Accent isNight>construisons</Accent>
              </>
            ) : (
              <>
                What we <Accent isNight>build</Accent>
              </>
            )
          }
          description={
            fr
              ? 'Les prestations sur lesquelles porteront nos futures études de cas.'
              : 'The services our future case studies will cover.'
          }
        />
        <ul data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-6">
          {services.map((service) => (
            <li key={service.slug} className="flex">
              <NavLink
                to={localize(`/services#${sectionIdMap[service.slug] ?? service.slug}`)}
                className={`${NIGHT_CARD} flex w-full flex-col p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50`}
              >
                <IconChip isNight>{service.icon}</IconChip>
                <h3 className="mt-5 font-display text-lg text-white md:text-xl">{fr ? service.title : service.titleEn}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{fr ? service.desc : service.descEn}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-400">
                  {fr ? 'Voir le service' : 'See the service'}
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </PageSection>

      <StackMarquee />

      <PageCTA
        eyebrow="KOBE · Portfolio"
        title={fr ? 'Vous avez un projet en tête ?' : 'Have a project in mind?'}
        description={fr ? 'Construisons-le ensemble.' : 'Let’s build it together.'}
        actions={
          <>
            <Button
              to="/contact"
              variant="primary"
              size="lg"
              className={CTA_PRIMARY_BUTTON}
              icon={<ArrowRightIcon className="h-5 w-5" />}
              iconPosition="right"
            >
              {fr ? 'Discutons de votre idée' : "Let's discuss your idea"}
            </Button>
            <NavLink to={localize('/services')} className={CTA_SECONDARY_LINK}>
              {fr ? 'Découvrir nos services' : 'Discover our services'}
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </NavLink>
          </>
        }
        steps={{
          eyebrow: fr ? 'Méthodologie' : 'Methodology',
          title: fr ? 'De la découverte à la maintenance.' : 'From discovery to maintenance.',
          items: process.map((step) => ({ n: String(step.step).padStart(2, '0'), label: fr ? step.title : step.titleEn })),
        }}
      />
    </>
  )
}

export default Portfolio

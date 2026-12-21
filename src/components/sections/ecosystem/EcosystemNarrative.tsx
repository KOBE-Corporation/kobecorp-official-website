import {
  AcademicCapIcon,
  ArrowDownIcon,
  ArrowRightIcon,
  CodeBracketSquareIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import { useLanguage } from '../../../contexts/LanguageContext'
import { Button } from '../../ui/Button'
import { BRAND_MASCOT_ECOSYSTEM_PATH } from '../../../constants/brand'
import { programmes } from '../../../data/siteContent'
import { scrollToSection } from '../../../utils/scrollToSection'
import { INTRO_PRIMARY_BUTTON, INTRO_SECONDARY_BUTTON, PageIntro } from '../page/PageIntro'
import { CardGlow, IconChip, LIGHT_CARD } from '../page/PageSection'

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
  const fr = language === 'fr'

  return (
    <PageIntro
      id="overview"
      eyebrow={fr ? 'Communauté KOBE' : 'KOBE Community'}
      title={
        fr ? (
          <>
            Écosystème <span className="text-brand-500">talent</span>
          </>
        ) : (
          <>
            Talent <span className="text-brand-500">ecosystem</span>
          </>
        )
      }
      lead={
        fr
          ? 'Freelances, étudiants, open source et networking — des parcours concrets pour grandir avec KOBE, distincts de nos services clients.'
          : 'Freelancers, students, open source and networking — concrete paths to grow with KOBE, separate from our client services.'
      }
      description={
        fr
          ? 'Un pont entre talents et opportunités : le vivier où freelances, étudiants et contributeurs progressent — pendant que nos services clients restent un parcours séparé.'
          : 'A bridge between talent and opportunity: the hub where freelancers, students and contributors grow — while client services stay a separate path.'
      }
      mascotSrc={BRAND_MASCOT_ECOSYSTEM_PATH}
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
            {fr ? 'Nous écrire' : 'Get in touch'}
          </Button>
          <a
            href={`#${FIRST_PROGRAMME_ID}`}
            onClick={(event) => {
              if (scrollToSection(FIRST_PROGRAMME_ID)) event.preventDefault()
            }}
            className={INTRO_SECONDARY_BUTTON}
          >
            {fr ? 'Voir les parcours' : 'Browse paths'}
            <ArrowDownIcon className="h-4 w-4 text-brand-500 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </>
      }
    >
      <ul data-stagger className="grid gap-3 sm:grid-cols-3 sm:gap-4 md:gap-8">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon
          return (
            <li key={pillar.titleEn} className={`${LIGHT_CARD} p-5 md:p-8`}>
              <CardGlow />
              <IconChip>
                <Icon />
              </IconChip>
              <h3 className="relative mt-5 font-display text-xl text-ink md:text-2xl">
                {fr ? pillar.titleFr : pillar.titleEn}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">
                {fr ? pillar.textFr : pillar.textEn}
              </p>
            </li>
          )
        })}
      </ul>
    </PageIntro>
  )
}

export default EcosystemNarrative

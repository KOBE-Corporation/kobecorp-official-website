import { NavLink } from 'react-router-dom'
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  CheckBadgeIcon,
  ShieldCheckIcon,
  SparklesIcon,
  GlobeAltIcon,
  BuildingOffice2Icon,
  MapPinIcon,
  ClockIcon,
  CodeBracketIcon,
  AcademicCapIcon,
  UserGroupIcon,
  BriefcaseIcon,
  CalendarDaysIcon,
} from '@heroicons/react/24/outline'
import { useLanguage } from '../contexts/LanguageContext'
import { companyInfo, valeurs } from '../data/siteContent'
import { getAboutHistory } from '../data/aboutContent'
import SEO from '../components/SEO'
import { getSEOData } from '../data/seoData'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useLocalizedPath } from '../hooks/useLocalizedPath'
import benDjibrilPhoto from '../assets/people/ben-djibril-official-with-glass-nbg.png'
import benDjibrilPhotoWebp from '../assets/people/ben-djibril-official-with-glass-nbg.webp'
import benDjibrilPhotoAvif from '../assets/people/ben-djibril-official-with-glass-nbg.avif'
import { OptimizedImage } from '../components/OptimizedImage'
import { Button } from '../components/ui/Button'
import { GitHubIcon, LinkedInIcon, XIcon } from '../components/icons/SocialIcons'
import { PageScrollPolish } from '../components/motion/PageScrollPolish'
import { SectionRail } from '../components/navigation/SectionRail'
import { BRAND_MASCOT_ABOUT_PATH } from '../constants/brand'
import { scrollToSection } from '../utils/scrollToSection'
import { INTRO_PRIMARY_BUTTON, INTRO_SECONDARY_BUTTON, PageIntro } from '../components/sections/page/PageIntro'
import { CardGlow, IconChip, LIGHT_CARD, NIGHT_CARD, PageSection } from '../components/sections/page/PageSection'
import { Accent, SectionHeading } from '../components/sections/page/SectionHeading'
import { MarkedList } from '../components/sections/page/ListMark'
import { CTA_PRIMARY_BUTTON, CTA_SECONDARY_LINK, PageCTA } from '../components/sections/page/PageCTA'

const RAIL_SECTIONS = [
  ['hero', 'home'],
  ['story', 'story'],
  ['values', 'values'],
  ['team', 'team'],
  ['why', 'why'],
  ['guarantees', 'guarantees'],
  ['quality', 'quality'],
  ['ecosystem', 'ecosystem'],
  ['commitment', 'commitment'],
  ['location', 'location'],
  ['cta', 'contact'],
] as const

const BEN_DJIBRIL_SOCIAL = {
  website: 'https://ben-djibril.kobecorporation.com',
  linkedin: 'https://www.linkedin.com/in/Ben-Djibril',
  x: 'https://x.com/le_bendji',
  github: 'https://github.com/azerty-78',
}

function StoryTimeline({ language }: { language: 'fr' | 'en' }) {
  const milestones = getAboutHistory(language)
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 })

  return (
    <div ref={elementRef} className="relative mx-auto mt-10 max-w-5xl md:mt-16">
      <span
        className={`pointer-events-none absolute bottom-6 left-[1.1875rem] top-6 w-px origin-top bg-gradient-to-b from-brand-400/70 via-brand-300/40 to-accent-400/80 transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:left-1/2 lg:-translate-x-1/2 ${
          isVisible ? 'scale-y-100' : 'scale-y-0'
        }`}
        aria-hidden="true"
      />
      <ol data-stagger className="space-y-6 lg:space-y-10">
        {milestones.map((milestone, index) => {
          const left = index % 2 === 0
          const isLast = index === milestones.length - 1
          return (
            <li key={milestone.title} className="relative pl-14 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0">
              <span
                className={`absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full font-display text-sm lg:left-1/2 lg:-translate-x-1/2 ${
                  isLast
                    ? 'bg-accent-400 text-ink shadow-[0_0_0_5px_rgba(253,192,2,0.15),0_0_22px_rgba(253,192,2,0.45)]'
                    : 'bg-white text-brand-600 shadow-[0_8px_20px_-10px_rgba(0,113,252,0.6)] ring-1 ring-brand-200'
                }`}
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <article className={`${LIGHT_CARD} p-6 md:p-8 ${left ? 'lg:col-start-1' : 'lg:col-start-2'}`}>
                <CardGlow />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
                    <ClockIcon className="h-3.5 w-3.5" />
                    {milestone.year}
                  </span>
                  <IconChip>{milestone.icon}</IconChip>
                </div>
                <h3 className="relative mt-5 font-display text-xl text-ink md:text-2xl">{milestone.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">{milestone.description}</p>
              </article>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function About() {
  const { language, t } = useLanguage()
  const fr = language === 'fr'
  const localize = useLocalizedPath()
  const seo = getSEOData('/about', language)
  const railSections = RAIL_SECTIONS.map(([id, key]) => ({ id, label: t(`nav.sections.${key}`) }))
  const history = getAboutHistory(language)

  const facts = [
    { icon: <CalendarDaysIcon />, label: fr ? 'Fondée en' : 'Founded in', value: companyInfo.year },
    { icon: <MapPinIcon />, label: fr ? 'Basée à' : 'Based in', value: `${companyInfo.address.city}, ${companyInfo.address.country}` },
    { icon: <SparklesIcon />, label: fr ? 'Notre devise' : 'Our motto', value: companyInfo.slogan },
  ]

  const differentiators = [
    {
      icon: <GlobeAltIcon />,
      title: fr ? 'Expertise Locale, Standards Internationaux' : 'Local Expertise, International Standards',
      text: fr ? 'Compréhension du marché africain avec qualité mondiale' : 'Understanding of African market with world-class quality',
    },
    {
      icon: <ShieldCheckIcon />,
      title: fr ? 'Disponibilité & Réactivité' : 'Availability & Responsiveness',
      text: fr
        ? 'Canaux de contact ouverts et suivi réactif sur vos demandes'
        : 'Open contact channels and responsive follow-up on your requests',
    },
    {
      icon: <SparklesIcon />,
      title: fr ? 'Approche Personnalisée' : 'Personalized Approach',
      text: fr ? 'Solutions sur mesure avec accompagnement dédié' : 'Tailor-made solutions with dedicated support',
    },
    {
      icon: <BuildingOffice2Icon />,
      title: fr ? 'Écosystème Complet' : 'Complete Ecosystem',
      text: fr ? 'Développement + Hébergement + Formation en guichet unique' : 'Development + Hosting + Training in one-stop shop',
    },
    {
      icon: <CheckBadgeIcon />,
      title: fr ? 'Engagement Communautaire' : 'Community Engagement',
      text: fr ? 'Formation de talents et contribution open source' : 'Talent development and open source contribution',
    },
  ]

  const guarantees = [
    {
      icon: <ShieldCheckIcon />,
      title: fr ? 'Engagement Qualité' : 'Quality Commitment',
      description: fr
        ? 'Revue de code systématique, tests automatisés sur les livraisons clés et documentation livrée avec chaque projet.'
        : 'Systematic code review, automated tests on key deliveries, and documentation delivered with every project.',
    },
    {
      icon: <ClockIcon />,
      title: fr ? 'Respect des Délais' : 'Deadline Respect',
      description: fr
        ? 'Engagement sur les délais convenus, avec communication proactive en cas d’ajustement.'
        : 'Commitment to agreed deadlines, with proactive communication if adjustments are needed.',
    },
    {
      icon: <CheckBadgeIcon />,
      title: fr ? 'Support Post-Lancement' : 'Post-Launch Support',
      description: fr
        ? 'Support technique inclus après livraison ; la durée et le périmètre sont définis au contrat.'
        : 'Technical support included after delivery; duration and scope are defined in the contract.',
    },
    {
      icon: <GlobeAltIcon />,
      title: fr ? 'Confidentialité' : 'Confidentiality',
      description: fr
        ? 'NDA sur demande, bonnes pratiques de sécurité des données et respect de la vie privée.'
        : 'NDA on request, data-security best practices, and respect for privacy.',
    },
    {
      icon: <SparklesIcon />,
      title: fr ? 'Innovation Continue' : 'Continuous Innovation',
      description: fr
        ? 'Veille technologique constante et adoption des meilleures pratiques du marché.'
        : 'Constant technological watch and adoption of market best practices.',
    },
    {
      icon: <BuildingOffice2Icon />,
      title: fr ? 'Scalabilité Assurée' : 'Assured Scalability',
      description: fr
        ? 'Architectures conçues pour évoluer avec votre croissance et vos besoins futurs.'
        : 'Architectures designed to evolve with your growth and future needs.',
    },
  ]

  const qualitySteps = [
    {
      title: fr ? 'Analyse' : 'Analysis',
      description: fr
        ? 'Analyse approfondie des besoins et définition des spécifications'
        : 'In-depth needs analysis and specification definition',
    },
    {
      title: fr ? 'Conception' : 'Design',
      description: fr
        ? 'Architecture technique et design UX/UI validés avec vous'
        : 'Technical architecture and UX/UI design validated with you',
    },
    {
      title: fr ? 'Développement' : 'Development',
      description: fr ? 'Code review, tests automatisés et intégration continue' : 'Code review, automated tests and continuous integration',
    },
    {
      title: fr ? 'Livraison' : 'Delivery',
      description: fr ? 'Tests finaux, documentation et formation des équipes' : 'Final tests, documentation and team training',
    },
  ]

  const ecosystem = [
    {
      id: 'freelances',
      icon: <BriefcaseIcon />,
      title: fr ? 'Programme Freelance' : 'Freelance Program',
      description: fr
        ? 'Cadre administratif structuré pour freelances : facturation, contrats et accompagnement au quotidien.'
        : 'Structured administrative framework for freelancers: invoicing, contracts and day-to-day support.',
    },
    {
      id: 'etudiants',
      icon: <AcademicCapIcon />,
      title: fr ? 'Programme Étudiants' : 'Student Program',
      description: fr
        ? 'Stages sur des projets concrets, mentorat dédié et attestation de compétences pour enrichir votre parcours.'
        : 'Internships on concrete projects, dedicated mentoring and a skills certificate to strengthen your path.',
    },
    {
      id: 'open-source',
      icon: <CodeBracketIcon />,
      title: fr ? 'Programme Open Source' : 'Open Source Program',
      description: fr
        ? 'Contribuez à des projets open source utiles, avec revue de code et un portfolio GitHub plus solide.'
        : 'Contribute to useful open source projects, with code review and a stronger GitHub portfolio.',
    },
    {
      id: 'networking',
      icon: <UserGroupIcon />,
      title: fr ? 'Programme Networking' : 'Networking Program',
      description: fr
        ? 'Accès à des rencontres, ateliers et opportunités de mise en relation au sein de la communauté KOBE.'
        : 'Access to meetups, workshops and introductions within the KOBE community.',
    },
  ]

  const commitments = [
    {
      icon: <ShieldCheckIcon />,
      title: fr ? 'Transparence Totale' : 'Total Transparency',
      description: fr
        ? 'Communication régulière, rapports détaillés et visibilité complète sur l\'avancement de votre projet.'
        : 'Regular communication, detailed reports and complete visibility on your project progress.',
    },
    {
      icon: <ClockIcon />,
      title: fr ? 'Réactivité' : 'Responsiveness',
      description: fr
        ? 'Réponse sous 24 h en règle générale, avec un suivi prioritaire selon l’urgence de votre demande.'
        : 'Response within 24 hours as a rule, with priority follow-up based on the urgency of your request.',
    },
    {
      icon: <SparklesIcon />,
      title: fr ? 'Excellence Continue' : 'Continuous Excellence',
      description: fr
        ? 'Amélioration continue, veille technologique et adoption des meilleures pratiques du marché.'
        : 'Continuous improvement, technological watch and adoption of market best practices.',
    },
    {
      icon: <CheckBadgeIcon />,
      title: fr ? 'Partenariat Durable' : 'Long-term Partnership',
      description: fr
        ? 'Accompagnement au-delà de la livraison, évolution de votre solution et support continu.'
        : 'Support beyond delivery, evolution of your solution and continuous support.',
    },
  ]

  return (
    <>
      <SEO title={seo.title} description={seo.description} keywords={seo.keywords} />
      <PageScrollPolish skipIds={[]} bandSelectors={[]} />
      <SectionRail sections={railSections} />

      <PageIntro
        eyebrow="KOBE Corporation"
        title={
          fr ? (
            <>
              Notre <Accent>histoire</Accent>
            </>
          ) : (
            <>
              Our <Accent>story</Accent>
            </>
          )
        }
        lead={
          fr
            ? 'Fondée en 2025 à Yaoundé par Ben Djibril — Build Your Own Legacy.'
            : 'Founded in 2025 in Yaoundé by Ben Djibril — Build Your Own Legacy.'
        }
        description={
          fr
            ? 'Nous concevons des logiciels sur mesure, hébergeons vos applications et accompagnons les talents tech. Technique solide, communication claire, et une vision long terme pour votre héritage numérique.'
            : 'We design custom software, host your applications and support tech talent. Solid engineering, clear communication, and a long-term vision for your digital legacy.'
        }
        mascotSrc={BRAND_MASCOT_ABOUT_PATH}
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
              {fr ? 'Nous contacter' : 'Contact us'}
            </Button>
            <a
              href="#story"
              onClick={(event) => {
                if (scrollToSection('story')) event.preventDefault()
              }}
              className={INTRO_SECONDARY_BUTTON}
            >
              {fr ? 'Découvrir notre histoire' : 'Discover our story'}
              <ArrowDownIcon className="h-4 w-4 text-brand-500 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </>
        }
      >
        <ul data-stagger className="grid gap-3 sm:grid-cols-3 sm:gap-4 md:gap-8">
          {facts.map((fact) => (
            <li key={fact.label} className={`${LIGHT_CARD} flex items-center gap-4 p-5 md:p-6`}>
              <CardGlow />
              <IconChip>{fact.icon}</IconChip>
              <div className="relative min-w-0">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-neutral-500">{fact.label}</p>
                <p className="mt-1 font-display text-lg text-ink md:text-xl">{fact.value}</p>
              </div>
            </li>
          ))}
        </ul>
      </PageIntro>

      <PageSection id="story" tone="white">
        <SectionHeading
          eyebrow={fr ? 'Chronologie' : 'Timeline'}
          title={
            fr ? (
              <>
                De la vision à <Accent>l’impact</Accent>
              </>
            ) : (
              <>
                From vision to <Accent>impact</Accent>
              </>
            )
          }
        />
        <StoryTimeline language={language} />
      </PageSection>

      <PageSection id="values" tone="night">
        <SectionHeading
          isNight
          eyebrow={fr ? 'Valeurs' : 'Values'}
          title={
            fr ? (
              <>
                Nos <Accent isNight>valeurs</Accent>
              </>
            ) : (
              <>
                Our <Accent isNight>values</Accent>
              </>
            )
          }
        />
        <ul data-stagger className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-6">
          {valeurs.map((valeur) => (
            <li key={valeur.titleEn} className={`${NIGHT_CARD} p-6 md:p-8`}>
              <IconChip isNight>{valeur.icon}</IconChip>
              <h3 className="mt-5 font-display text-xl text-white md:text-2xl">{fr ? valeur.title : valeur.titleEn}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65 md:text-base">{fr ? valeur.text : valeur.textEn}</p>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection id="team" tone="paper">
        <SectionHeading
          eyebrow={fr ? 'Équipe' : 'Team'}
          title={
            fr ? (
              <>
                Notre <Accent>équipe</Accent>
              </>
            ) : (
              <>
                Our <Accent>team</Accent>
              </>
            )
          }
          description={
            fr
              ? 'Rencontrez les personnes qui font de KOBE Corporation ce qu\'elle est'
              : 'Meet the people who make KOBE Corporation what it is'
          }
        />
        <div
          data-home-panel
          className="relative mx-auto mt-10 grid max-w-5xl items-center gap-8 overflow-hidden rounded-[1.75rem] border border-brand-100/90 bg-white p-6 shadow-[0_20px_50px_-28px_rgba(0,113,252,0.35)] sm:p-8 md:mt-14 md:grid-cols-[auto_minmax(0,1fr)] md:gap-12 md:p-12"
        >
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.12),transparent_65%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto">
            <div
              className="pointer-events-none absolute inset-0 scale-110 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.35),rgba(253,192,2,0.15)_55%,transparent_72%)] blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-full border-4 border-white shadow-[0_24px_50px_-20px_rgba(0,60,180,0.55)] ring-1 ring-brand-100">
              <OptimizedImage
                src={benDjibrilPhoto}
                webpSrc={benDjibrilPhotoWebp}
                avifSrc={benDjibrilPhotoAvif}
                alt={`${companyInfo.founder} - ${fr ? 'PDG et Fondateur de' : 'CEO and Founder of'} ${companyInfo.name}`}
                width={224}
                height={224}
                className="h-44 w-44 object-cover md:h-56 md:w-56"
                style={{ objectPosition: 'center 15%', objectFit: 'cover' }}
              />
            </div>
          </div>

          <div className="relative text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-600">
              {fr ? 'PDG & Fondateur' : 'CEO & Founder'}
            </p>
            <h3 className="mt-2 font-display text-3xl text-ink md:text-4xl">{companyInfo.founder}</h3>
            <p className="mt-5 text-base leading-relaxed text-neutral-600">
              {fr ? (
                <>
                  {companyInfo.founder} est un développeur full-stack spécialisé en Kotlin, KMP et Spring Boot, avec une
                  expertise reconnue en développement mobile et backend. Avant de créer KOBE Corporation, il a travaillé sur
                  de nombreux projets open source et a développé une compréhension unique des défis auxquels font face les
                  développeurs africains. Sa vision : permettre à chaque développeur africain de facturer ses clients sans
                  créer sa propre entreprise, de travailler sur de vrais projets en production, et de construire un
                  portfolio technique reconnu internationalement.
                </>
              ) : (
                <>
                  {companyInfo.founder} is a full-stack developer specialized in Kotlin, KMP and Spring Boot, with
                  recognized expertise in mobile and backend development. Before creating KOBE Corporation, he worked on
                  numerous open source projects and developed a unique understanding of the challenges facing African
                  developers. His vision: enable every African developer to invoice their clients without creating their
                  own company, work on real production projects, and build an internationally recognized technical
                  portfolio.
                </>
              )}
            </p>

            <div className="mt-7 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap md:items-center">
              <a
                href={BEN_DJIBRIL_SOCIAL.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 ring-1 ring-brand-100 transition-colors duration-300 hover:bg-brand-100"
              >
                ben-djibril.kobecorporation.com
                <ArrowTopRightOnSquareIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <div className="flex items-center gap-2.5">
                {[
                  { href: BEN_DJIBRIL_SOCIAL.linkedin, label: 'LinkedIn', Icon: LinkedInIcon, tone: 'hover:bg-[#0A66C2]' },
                  { href: BEN_DJIBRIL_SOCIAL.x, label: 'X (Twitter)', Icon: XIcon, tone: 'hover:bg-neutral-900' },
                  { href: BEN_DJIBRIL_SOCIAL.github, label: 'GitHub', Icon: GitHubIcon, tone: 'hover:bg-neutral-800' },
                ].map(({ href, label, Icon, tone }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:text-white hover:shadow-lg ${tone}`}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageSection>

      <PageSection id="why" tone="white">
        <SectionHeading
          eyebrow={fr ? 'Différence' : 'Difference'}
          title={
            fr ? (
              <>
                Pourquoi choisir <Accent>KOBE</Accent> ?
              </>
            ) : (
              <>
                Why choose <Accent>KOBE</Accent>?
              </>
            )
          }
        />
        <ul data-stagger className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {differentiators.map((item) => (
            <li key={item.title} className={`${LIGHT_CARD} p-6 md:p-7`}>
              <CardGlow />
              <IconChip>{item.icon}</IconChip>
              <h3 className="relative mt-5 font-display text-lg text-ink md:text-xl">{item.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-neutral-600">{item.text}</p>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection id="guarantees" tone="paper">
        <SectionHeading
          eyebrow={fr ? 'Garanties' : 'Guarantees'}
          title={
            fr ? (
              <>
                Nos garanties & <Accent>engagements</Accent>
              </>
            ) : (
              <>
                Our guarantees & <Accent>commitments</Accent>
              </>
            )
          }
          description={fr ? 'Des engagements concrets pour votre tranquillité d\'esprit' : 'Concrete commitments for your peace of mind'}
        />
        <ul data-stagger className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {guarantees.map((item) => (
            <li key={item.title} className={`${LIGHT_CARD} p-6 md:p-7`}>
              <CardGlow />
              <IconChip>{item.icon}</IconChip>
              <h3 className="relative mt-5 font-display text-lg text-ink md:text-xl">{item.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-neutral-600">{item.description}</p>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection id="quality" tone="night" glowRight={false}>
        <SectionHeading
          isNight
          eyebrow={fr ? 'Qualité' : 'Quality'}
          title={
            fr ? (
              <>
                Notre processus <Accent isNight>qualité</Accent>
              </>
            ) : (
              <>
                Our quality <Accent isNight>process</Accent>
              </>
            )
          }
          description={
            fr ? 'Un processus rigoureux pour garantir l\'excellence à chaque étape' : 'A rigorous process to ensure excellence at every step'
          }
        />
        <ol data-stagger className="relative mt-10 grid gap-4 md:mt-14 md:grid-cols-4 md:gap-6">
          <span
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-gradient-to-r from-brand-400/50 via-brand-300/40 to-accent-400/70 md:block"
            aria-hidden="true"
          />
          {qualitySteps.map((step, index) => {
            const isLast = index === qualitySteps.length - 1
            return (
              <li key={step.title} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                <span
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-lg ${
                    isLast
                      ? 'bg-accent-400 text-ink shadow-[0_0_0_5px_rgba(253,192,2,0.15),0_0_24px_rgba(253,192,2,0.45)]'
                      : 'bg-[#0A1426] text-brand-300 ring-1 ring-brand-400/50'
                  }`}
                >
                  {index + 1}
                </span>
                <div className="md:mt-5">
                  <h3 className="font-display text-xl text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{step.description}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </PageSection>

      <PageSection id="ecosystem" tone="white">
        <SectionHeading
          eyebrow={fr ? 'Écosystème' : 'Ecosystem'}
          title={
            fr ? (
              <>
                Notre écosystème <Accent>talent</Accent>
              </>
            ) : (
              <>
                Our talent <Accent>ecosystem</Accent>
              </>
            )
          }
          description={
            fr
              ? 'Quatre programmes pour freelances, étudiants, open source et networking — en complément de nos services clients'
              : 'Four programs for freelancers, students, open source and networking — alongside our client services'
          }
        />
        <ul data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-6">
          {ecosystem.map((item) => (
            <li key={item.id} className="flex">
              <NavLink
                to={localize(`/programmes#${item.id}`)}
                className={`${LIGHT_CARD} flex w-full flex-col p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40`}
              >
                <CardGlow />
                <IconChip>{item.icon}</IconChip>
                <h3 className="relative mt-5 font-display text-lg text-ink">{item.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-neutral-600">{item.description}</p>
                <span className="relative mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                  {fr ? 'Voir le parcours' : 'See the path'}
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection id="commitment" tone="paper">
        <SectionHeading
          eyebrow={fr ? 'Engagement' : 'Commitment'}
          title={
            fr ? (
              <>
                Notre engagement <Accent>client</Accent>
              </>
            ) : (
              <>
                Our client <Accent>commitment</Accent>
              </>
            )
          }
          description={fr ? 'Des promesses que nous tenons pour chaque projet' : 'Promises we keep for every project'}
        />
        <ul data-stagger className="mx-auto mt-10 grid max-w-5xl gap-4 md:mt-14 md:grid-cols-2 md:gap-6">
          {commitments.map((item) => (
            <li key={item.title} className={`${LIGHT_CARD} flex items-start gap-5 p-6 md:p-7`}>
              <CardGlow />
              <IconChip>{item.icon}</IconChip>
              <div className="relative">
                <h3 className="font-display text-lg text-ink md:text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection id="location" tone="night">
        <SectionHeading
          isNight
          eyebrow={fr ? 'Localisation' : 'Location'}
          title={
            fr ? (
              <>
                Où nous <Accent isNight>trouver</Accent>
              </>
            ) : (
              <>
                Find <Accent isNight>us</Accent>
              </>
            )
          }
          description={companyInfo.address.full}
        />
        <div data-home-panel className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-12 lg:gap-6">
          <div className="overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0A1426] p-2 shadow-[0_40px_100px_-45px_rgba(0,113,252,0.6)] lg:col-span-7">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.8!2d11.5021!3d3.8480!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwNTAnNTIuOCJOIDExwrAzMCcwNy42IkU!5e0!3m2!1sfr!2scm!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={fr ? 'Localisation KOBE Corporation' : 'KOBE Corporation Location'}
              className="h-[320px] w-full rounded-[1.35rem] md:h-[400px]"
            />
          </div>
          <div className="grid gap-5 lg:col-span-5">
            <div className={`${NIGHT_CARD} p-6 md:p-8`}>
              <div className="flex items-center gap-4">
                <IconChip isNight>
                  <MapPinIcon />
                </IconChip>
                <h3 className="font-display text-xl text-white">{fr ? 'Adresse' : 'Address'}</h3>
              </div>
              <address className="mt-5 space-y-1 text-sm not-italic leading-relaxed text-white/75 md:text-base">
                <p>{companyInfo.address.street}</p>
                <p>{companyInfo.address.city}</p>
                <p>{companyInfo.address.region}</p>
                <p>{companyInfo.address.country}</p>
              </address>
            </div>
            <div className={`${NIGHT_CARD} p-6 md:p-8`}>
              <MarkedList
                isNight
                columns={1}
                tone="accent"
                label={fr ? 'Zone de service' : 'Service area'}
                items={[
                  fr ? 'Cameroun (principal)' : 'Cameroon (main)',
                  fr ? 'Afrique Centrale et de l\'Ouest' : 'Central and West Africa',
                  fr ? 'International (projets à distance)' : 'International (remote projects)',
                ]}
              />
            </div>
          </div>
        </div>
      </PageSection>

      <PageCTA
        eyebrow="KOBE · Contact"
        title={fr ? 'Bâtissons ensemble votre héritage numérique.' : "Let's build your digital legacy together."}
        description={
          fr
            ? 'Un projet, une question ou l’envie de rejoindre l’écosystème ? Écrivez-nous : nous vous répondons.'
            : 'A project, a question or the wish to join the ecosystem? Write to us: we will get back to you.'
        }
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
              {fr ? 'Nous contacter' : 'Contact us'}
            </Button>
            <NavLink to={localize('/services')} className={CTA_SECONDARY_LINK}>
              {fr ? 'Découvrir nos services' : 'Discover our services'}
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </NavLink>
          </>
        }
        steps={{
          eyebrow: fr ? 'Chronologie' : 'Timeline',
          title: fr ? 'De la vision à l’impact.' : 'From vision to impact.',
          items: history.map((milestone, index) => ({
            n: String(index + 1).padStart(2, '0'),
            label: `${milestone.title} · ${milestone.year}`,
          })),
        }}
      />
    </>
  )
}

export default About

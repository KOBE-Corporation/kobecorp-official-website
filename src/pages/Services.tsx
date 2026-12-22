import { ArrowDownIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../contexts/LanguageContext'
import { services, process } from '../data/siteContent'
import SEO from '../components/SEO'
import { getSEOData } from '../data/seoData'
import {
  getServiceDetails,
  serviceImages,
  sectionIdMap,
  type ServiceDetail,
} from '../data/servicesPageContent'
import { SERVICE_SLUG_TO_PROJECT_TYPE } from '../data/contactFormOptions'
import { Button } from '../components/ui/Button'
import { OptimizedImage } from '../components/OptimizedImage'
import { SaaSPricing } from '../components/sections/SaaSPricing'
import { PageScrollPolish } from '../components/motion/PageScrollPolish'
import { SectionRail } from '../components/navigation/SectionRail'
import { BRAND_MASCOT_SERVICES_PATH } from '../constants/brand'
import { scrollToSection } from '../utils/scrollToSection'
import { INTRO_PRIMARY_BUTTON, INTRO_SECONDARY_BUTTON, PageIntro } from '../components/sections/page/PageIntro'
import { CardGlow, IconChip, LIGHT_CARD, PageSection } from '../components/sections/page/PageSection'
import { Accent, SectionHeading } from '../components/sections/page/SectionHeading'
import { MarkedList } from '../components/sections/page/ListMark'
import { CTA_PRIMARY_BUTTON, CTA_SECONDARY_LINK, PageCTA } from '../components/sections/page/PageCTA'

const RAIL_SECTIONS = [
  ['hero', 'home'],
  ['forfait-saas', 'saasPlans'],
  ['development', 'development'],
  ['hosting', 'hosting'],
  ['consultation', 'consultation'],
  ['training', 'training'],
  ['methodology', 'methodology'],
  ['cta', 'contact'],
] as const

function sectionIdOf(slug: string) {
  return sectionIdMap[slug] || slug
}

function listsOf(detail: ServiceDetail, fr: boolean, slug: string) {
  const lists: Array<{ label: string; items: string[]; tone: 'brand' | 'accent' }> = []
  if (detail.features) lists.push({ label: fr ? 'Caractéristiques premium' : 'Premium features', items: detail.features, tone: 'brand' })
  if (detail.services) lists.push({ label: fr ? 'Services inclus' : 'Services included', items: detail.services, tone: 'brand' })
  if (detail.deliverables) lists.push({ label: fr ? 'Livrables' : 'Deliverables', items: detail.deliverables, tone: 'brand' })
  if (detail.programs) lists.push({ label: fr ? 'Programmes de formation' : 'Training programs', items: detail.programs, tone: 'brand' })
  if (detail.formats) lists.push({ label: fr ? 'Formats disponibles' : 'Available formats', items: detail.formats, tone: 'brand' })
  if (detail.guarantees) {
    const commitments = slug === 'hebergement-infrastructure'
    lists.push({
      label: commitments ? (fr ? 'Nos engagements' : 'Our commitments') : fr ? 'Nos garanties' : 'Our guarantees',
      items: detail.guarantees,
      tone: 'accent',
    })
  }
  return lists
}

function ServiceDetailSection({
  service,
  detail,
  images,
  index,
  fr,
}: {
  service: (typeof services)[number]
  detail: ServiceDetail
  images: readonly string[]
  index: number
  fr: boolean
}) {
  const isNight = index % 2 === 1
  const reverse = index % 2 === 1
  const title = fr ? service.title : service.titleEn

  return (
    <PageSection id={sectionIdOf(service.slug)} tone={isNight ? 'night' : 'paper'} glowRight={reverse}>
      <div
        data-home-panel
        className={`relative grid items-stretch overflow-hidden rounded-[1.75rem] lg:grid-cols-12 ${
          isNight
            ? 'border border-white/[0.08] bg-[#0A1426] shadow-[0_40px_100px_-45px_rgba(0,113,252,0.6)]'
            : 'border border-brand-100/90 bg-white shadow-[0_20px_50px_-28px_rgba(0,113,252,0.35)]'
        }`}
      >
        {isNight && (
          <span
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/70 to-transparent"
            aria-hidden="true"
          />
        )}

        <div className={`relative flex flex-col gap-3 p-3 sm:p-4 lg:col-span-5 lg:gap-4 lg:p-5 ${reverse ? 'lg:order-2' : ''}`}>
          {images.map((imageUrl, imgIndex) => (
            <div
              key={imageUrl}
              className={`relative overflow-hidden rounded-2xl ${isNight ? 'ring-1 ring-white/10' : ''} ${
                imgIndex === 0
                  ? 'min-h-[168px] flex-1 sm:min-h-[200px] lg:min-h-[260px]'
                  : 'min-h-[132px] flex-[0.85] sm:min-h-[160px] lg:min-h-[200px]'
              }`}
            >
              <OptimizedImage
                data-parallax={imgIndex === 0 ? '-5' : '-4'}
                src={imageUrl}
                alt={`${detail.title} — ${imgIndex + 1}`}
                width={800}
                height={600}
                priority="low"
                className="absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover"
              />
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent ${
                  isNight ? 'from-[#050914]/75 via-[#050914]/10' : 'from-ink/40 via-transparent'
                }`}
                aria-hidden="true"
              />
              {imgIndex === 0 && (
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <span className="font-display text-4xl leading-none text-white/85 drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)] md:text-5xl">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border backdrop-blur-sm [&_svg]:h-6 [&_svg]:w-6 [&_svg]:text-current ${
                      isNight ? 'border-white/20 bg-white/10 text-white' : 'border-white/40 bg-white/90 text-brand-600'
                    }`}
                  >
                    {service.icon}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className={`flex flex-col justify-center p-5 sm:p-8 md:p-10 lg:col-span-7 lg:p-12 xl:p-14 ${reverse ? 'lg:order-1' : ''}`}>
          <div data-home-header>
            <p className={`text-xs font-semibold uppercase tracking-[0.28em] ${isNight ? 'text-accent-400' : 'text-brand-600'}`}>
              {title}
            </p>
            <h2
              className={`mt-3 text-balance font-display text-[1.45rem] leading-snug sm:text-2xl md:text-4xl md:leading-tight ${
                isNight ? 'text-white' : 'text-ink'
              }`}
            >
              {detail.title}
            </h2>
            <p className={`mt-4 max-w-2xl text-base leading-relaxed md:text-lg ${isNight ? 'text-white/70' : 'text-neutral-600'}`}>
              {detail.description}
            </p>
          </div>

          {detail.sections && (
            <ul data-stagger className="mt-8 grid gap-3">
              {detail.sections.map((section) => (
                <li
                  key={section.subtitle}
                  className={`group flex items-start gap-4 rounded-2xl border p-4 transition-colors duration-300 ${
                    isNight
                      ? 'border-white/[0.08] bg-white/[0.03] hover:border-brand-400/30'
                      : 'border-brand-100 bg-brand-50/40 hover:border-brand-200 hover:bg-white'
                  }`}
                >
                  <IconChip isNight={isNight}>{section.icon}</IconChip>
                  <div>
                    <h3 className={`font-semibold ${isNight ? 'text-white' : 'text-ink'}`}>{section.subtitle}</h3>
                    <p className={`mt-1 text-sm leading-relaxed ${isNight ? 'text-white/65' : 'text-neutral-600'}`}>
                      {section.content}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {detail.plans && (
            <div className="mt-8">
              <p className={`text-xs font-semibold uppercase tracking-[0.22em] ${isNight ? 'text-white/45' : 'text-neutral-500'}`}>
                {fr ? "Plans d'hébergement" : 'Hosting plans'}
              </p>
              <ul data-stagger className="mt-4 grid gap-3 sm:grid-cols-2">
                {detail.plans.map((plan) => (
                  <li
                    key={plan.name}
                    className={`rounded-2xl border p-4 transition-colors duration-300 ${
                      isNight
                        ? 'border-white/[0.08] bg-white/[0.03] hover:border-brand-400/30'
                        : 'border-brand-100 bg-white hover:border-brand-200'
                    }`}
                  >
                    <p className={`font-display text-lg ${isNight ? 'text-white' : 'text-ink'}`}>{plan.name}</p>
                    <p className={`mt-0.5 text-xs ${isNight ? 'text-white/55' : 'text-neutral-500'}`}>{plan.desc}</p>
                    {plan.features && (
                      <ul className="mt-3 space-y-1">
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            className={`flex items-center gap-2 text-xs ${isNight ? 'text-white/75' : 'text-neutral-600'}`}
                          >
                            <span className={`h-1 w-1 rounded-full ${isNight ? 'bg-brand-300' : 'bg-brand-500'}`} aria-hidden="true" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {listsOf(detail, fr, service.slug).map((list) => (
            <div key={list.label} className="mt-8">
              <MarkedList label={list.label} items={list.items} tone={list.tone} isNight={isNight} />
            </div>
          ))}

          <div className="mt-8 sm:mt-10">
            <Button
              to={`/contact?type=${SERVICE_SLUG_TO_PROJECT_TYPE[service.slug] ?? 'other'}#form`}
              variant="primary"
              size="lg"
              className="w-full justify-center !rounded-2xl !border-0 !bg-accent-400 !px-6 !py-3.5 !text-sm !text-ink shadow-[0_14px_36px_-12px_rgba(253,192,2,0.55)] hover:!bg-accent-300 sm:w-auto sm:!rounded-full sm:!px-8"
              icon={<ArrowRightIcon className="h-5 w-5" />}
              iconPosition="right"
            >
              {fr ? 'Discuter de ce service' : 'Discuss this service'}
            </Button>
          </div>
        </div>
      </div>
    </PageSection>
  )
}

function Services() {
  const { language, t } = useLanguage()
  const fr = language === 'fr'
  const seo = getSEOData('/services', language)
  const serviceDetails = getServiceDetails(language)
  const railSections = RAIL_SECTIONS.map(([id, key]) => ({ id, label: t(`nav.sections.${key}`) }))
  const servicesStructuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: fr ? 'Forfaits SaaS KOBE Corporation' : 'KOBE Corporation SaaS Plans',
      url: `https://www.kobecorporation.com/${language}/services#forfait-saas`,
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Pro',
          price: '27700',
          priceCurrency: 'XAF',
          url: 'https://pricing.kobecorporation.com',
          availability: 'https://schema.org/InStock',
        },
        {
          '@type': 'Offer',
          name: 'Good Deal',
          price: '15500',
          priceCurrency: 'XAF',
          url: 'https://pricing.kobecorporation.com',
          availability: 'https://schema.org/InStock',
        },
        {
          '@type': 'Offer',
          name: 'Ultra',
          price: '40900',
          priceCurrency: 'XAF',
          url: 'https://pricing.kobecorporation.com',
          availability: 'https://schema.org/InStock',
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: fr ? 'Où voir tous les détails des forfaits SaaS ?' : 'Where can I see full SaaS plan details?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: fr
              ? 'Tous les détails des offres Pro, Good Deal et Ultra sont disponibles sur la page https://pricing.kobecorporation.com.'
              : 'Full details for Pro, Good Deal and Ultra plans are available at https://pricing.kobecorporation.com.',
          },
        },
        {
          '@type': 'Question',
          name: fr ? 'Les prix affichés sont-ils mensuels ?' : 'Are the displayed prices monthly?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: fr
              ? 'Oui, les prix affichés sur la section Forfait SaaS sont mensuels et hors taxes.'
              : 'Yes, prices shown in the SaaS plans section are monthly and tax excluded.',
          },
        },
      ],
    },
  ]

  return (
    <>
      <SEO title={seo.title} description={seo.description} keywords={seo.keywords} structuredData={servicesStructuredData} />
      <PageScrollPolish skipIds={[]} bandSelectors={[]} />
      <SectionRail sections={railSections} />

      <PageIntro
        eyebrow={fr ? 'Offre clients' : 'Client services'}
        title={
          fr ? (
            <>
              Nos <Accent>services</Accent>
            </>
          ) : (
            <>
              Our <Accent>services</Accent>
            </>
          )
        }
        lead={
          fr
            ? 'Développement, hébergement, consultation et formation — pour vos projets d’entreprise.'
            : 'Development, hosting, consulting and training — for your business projects.'
        }
        description={
          fr
            ? 'Des prestations concrètes pour concevoir, héberger et faire évoluer vos solutions. L’écosystème talent (freelances, étudiants…) est présenté à part.'
            : 'Concrete services to design, host and evolve your solutions. Our talent ecosystem (freelancers, students…) is presented separately.'
        }
        mascotSrc={BRAND_MASCOT_SERVICES_PATH}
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
              {fr ? 'Parler de votre projet' : 'Discuss your project'}
            </Button>
            <a
              href="#forfait-saas"
              onClick={(event) => {
                if (scrollToSection('forfait-saas')) event.preventDefault()
              }}
              className={INTRO_SECONDARY_BUTTON}
            >
              {fr ? 'Voir les forfaits' : 'See the plans'}
              <ArrowDownIcon className="h-4 w-4 text-brand-500 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </>
        }
      >
        <ul data-stagger className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          {services.map((service, index) => {
            const id = sectionIdOf(service.slug)
            return (
              <li key={service.slug} className="flex">
                <a
                  href={`#${id}`}
                  onClick={(event) => {
                    if (scrollToSection(id)) event.preventDefault()
                  }}
                  className={`${LIGHT_CARD} flex w-full flex-col p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 md:p-6`}
                >
                  <CardGlow />
                  <div className="relative flex items-center justify-between">
                    <IconChip>{service.icon}</IconChip>
                    <span className="font-display text-sm text-brand-500/50">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h2 className="relative mt-5 font-display text-lg text-ink md:text-xl">{fr ? service.title : service.titleEn}</h2>
                  <p className="relative mt-2 text-sm leading-relaxed text-neutral-600">{fr ? service.desc : service.descEn}</p>
                  <span className="relative mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                    {fr ? 'Découvrir' : 'Explore'}
                    <ArrowDownIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </PageIntro>

      <SaaSPricing />

      {services.map((service, index) => (
        <ServiceDetailSection
          key={service.slug}
          service={service}
          detail={serviceDetails[index]}
          images={serviceImages[service.slug as keyof typeof serviceImages] || []}
          index={index}
          fr={fr}
        />
      ))}

      <PageSection id="methodology" tone="white">
        <SectionHeading
          eyebrow={fr ? 'Méthodologie' : 'Methodology'}
          title={
            fr ? (
              <>
                Notre <Accent>méthodologie</Accent>
              </>
            ) : (
              <>
                Our <Accent>methodology</Accent>
              </>
            )
          }
          description={
            fr
              ? 'Un processus clair pour avancer étape par étape, avec des points de validation réguliers'
              : 'A clear process to move step by step, with regular validation checkpoints'
          }
        />
        <ol data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-6">
          {process.map((step) => (
            <li key={step.step} className={`${LIGHT_CARD} p-6 md:p-7`}>
              <CardGlow />
              <div className="relative flex items-baseline justify-between gap-3">
                <span className="font-display text-5xl leading-none text-brand-500/15 transition-colors duration-300 group-hover:text-brand-500/30">
                  {String(step.step).padStart(2, '0')}
                </span>
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-brand-600">
                  {fr ? 'Étape' : 'Step'} {step.step}/{process.length}
                </span>
              </div>
              <h3 className="relative mt-5 font-display text-xl text-ink md:text-2xl">{fr ? step.title : step.titleEn}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-neutral-600 md:text-base">
                {fr ? step.description : step.descriptionEn}
              </p>
              <div className="relative mt-6 h-1 overflow-hidden rounded-full bg-brand-50" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-400"
                  style={{ width: `${(step.step / process.length) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageCTA
        eyebrow="KOBE · Services"
        title={fr ? 'Prêt à démarrer votre projet ?' : 'Ready to start your project?'}
        description={
          fr
            ? "Contactez-nous dès aujourd'hui pour discuter de vos besoins. Notre équipe d'experts est prête à vous accompagner dans votre transformation digitale."
            : 'Contact us today to discuss your needs. Our team of experts is ready to accompany you in your digital transformation.'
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
              {fr ? 'Commencer maintenant' : 'Get started now'}
            </Button>
            <a
              href="#forfait-saas"
              onClick={(event) => {
                if (scrollToSection('forfait-saas')) event.preventDefault()
              }}
              className={CTA_SECONDARY_LINK}
            >
              {fr ? 'Revoir les forfaits' : 'Review the plans'}
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </>
        }
        steps={{
          eyebrow: fr ? 'Méthodologie' : 'Methodology',
          title: fr ? 'De la découverte à la maintenance.' : 'From discovery to maintenance.',
          description: fr
            ? 'Six étapes, avec des points de validation réguliers.'
            : 'Six steps, with regular validation checkpoints.',
          items: process.map((step) => ({ n: String(step.step).padStart(2, '0'), label: fr ? step.title : step.titleEn })),
        }}
      />
    </>
  )
}

export default Services

import { ArrowRightIcon } from '@heroicons/react/24/outline'
import SEO from '../../components/SEO'
import { PageScrollPolish } from '../../components/motion/PageScrollPolish'
import { PageIntro, INTRO_PRIMARY_BUTTON, INTRO_SECONDARY_BUTTON } from '../../components/sections/page/PageIntro'
import { PageSection, LIGHT_CARD, NIGHT_CARD } from '../../components/sections/page/PageSection'
import { SectionHeading } from '../../components/sections/page/SectionHeading'
import { ListMark } from '../../components/sections/page/ListMark'
import { useLanguage } from '../../contexts/LanguageContext'
import { BRAND_MASCOT_ECOSYSTEM_PATH } from '../../constants/brand'
import { programmes } from '../../data/siteContent'
import { programmeDetails } from '../../data/programmesPageContent'
import { getTenantUrl } from '../resolveTenant'
import type { TenantConfig } from '../types'

/** Accueil d'un site de programme : contenus repris de la page Écosystème du site principal. */
function ProgramHome({ tenant }: { tenant: TenantConfig }) {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const programme = programmes.find((item) => item.id === tenant.programmeId)
  const details = tenant.programmeId ? programmeDetails[tenant.programmeId] : undefined

  if (!programme || !details) return null

  const benefits = fr ? details.benefits : details.benefitsEn
  const guarantees = fr ? details.guarantees : details.guaranteesEn
  const contactUrl = getTenantUrl(
    'kobe',
    `/${language}/contact?type=${tenant.contactProjectType ?? 'other'}#form`,
  )
  const ecosystemUrl = getTenantUrl('kobe', `/${language}/programmes#${programme.id}`)

  return (
    <>
      <SEO
        title={tenant.name[language]}
        description={fr ? programme.description : programme.descriptionEn}
        canonical={getTenantUrl(tenant.id, `/${language}`)}
        noindex={!tenant.live}
      />
      <PageScrollPolish skipIds={[]} bandSelectors={[]} />

      <PageIntro
        eyebrow={fr ? `Programme ${programme.title}` : `${programme.titleEn} program`}
        title={fr ? programme.slogan : programme.sloganEn}
        lead={fr ? programme.description : programme.descriptionEn}
        mascotSrc={BRAND_MASCOT_ECOSYSTEM_PATH}
        actions={
          <>
            <a href={contactUrl} className={`inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold transition-all duration-300 ${INTRO_PRIMARY_BUTTON}`}>
              {fr ? 'Nous écrire' : 'Write to us'}
              <ArrowRightIcon className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href={ecosystemUrl} className={INTRO_SECONDARY_BUTTON}>
              {fr ? "Voir tout l'écosystème KOBE" : 'See the whole KOBE ecosystem'}
            </a>
          </>
        }
      >
        {!tenant.live && (
          <p
            role="status"
            className="inline-flex items-center gap-2 rounded-full border border-accent-400/60 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink shadow-subtle"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-400" aria-hidden="true" />
            {fr ? 'Site en construction — inscriptions bientôt' : 'Site under construction — enrollment soon'}
          </p>
        )}
      </PageIntro>

      <PageSection id="benefits" tone="white">
        <SectionHeading
          eyebrow={fr ? 'Avantages' : 'Benefits'}
          title={fr ? 'Ce que le programme vous apporte' : 'What the program brings you'}
        />
        <ul data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <li key={benefit} className={`${LIGHT_CARD} flex items-start gap-3 p-6`}>
              <ListMark tone="brand" />
              <span className="text-sm leading-relaxed text-neutral-700 md:text-base">{benefit}</span>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection id="guarantees" tone="night">
        <SectionHeading
          isNight
          eyebrow={fr ? 'Garanties' : 'Guarantees'}
          title={fr ? 'Nos engagements' : 'Our commitments'}
        />
        <ul data-stagger className="mt-10 grid gap-4 sm:grid-cols-2">
          {guarantees.map((item) => (
            <li key={item} className={`${NIGHT_CARD} flex items-start gap-3 p-6`}>
              <ListMark tone="accent" isNight />
              <span className="text-sm leading-relaxed text-white/80 md:text-base">{item}</span>
            </li>
          ))}
        </ul>
      </PageSection>
    </>
  )
}

export default ProgramHome

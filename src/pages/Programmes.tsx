import EcosystemNarrative from '../components/sections/ecosystem/EcosystemNarrative'
import EcosystemPrograms from '../components/sections/ecosystem/EcosystemPrograms'
import EcosystemCTA from '../components/sections/ecosystem/EcosystemCTA'
import StackMarquee from '../components/sections/StackMarquee'
import PartnersSection from '../components/sections/PartnersSection'
import SEO from '../components/SEO'
import { PageScrollPolish } from '../components/motion/PageScrollPolish'
import { SectionRail } from '../components/navigation/SectionRail'
import { useLanguage } from '../contexts/LanguageContext'
import { getSEOData } from '../data/seoData'

const RAIL_SECTIONS = [
  ['overview', 'programs'],
  ['freelances', 'freelances'],
  ['etudiants', 'students'],
  ['open-source', 'openSource'],
  ['networking', 'networking'],
  ['stack', 'stack'],
  ['partners', 'partners'],
  ['cta', 'contact'],
] as const

function Programmes() {
  const { language, t } = useLanguage()
  const seo = getSEOData('/programmes', language)
  const railSections = RAIL_SECTIONS.map(([id, key]) => ({ id, label: t(`nav.sections.${key}`) }))

  return (
    <>
      <SEO title={seo.title} description={seo.description} keywords={seo.keywords} />
      <PageScrollPolish skipIds={[]} bandSelectors={[]} />
      <SectionRail sections={railSections} hideOnId="overview" />

      <EcosystemNarrative />
      <EcosystemPrograms />
      <StackMarquee />
      <PartnersSection />
      <EcosystemCTA />
    </>
  )
}

export default Programmes

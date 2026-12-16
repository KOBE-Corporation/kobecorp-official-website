import EcosystemNarrative from '../components/sections/ecosystem/EcosystemNarrative'
import EcosystemPrograms from '../components/sections/ecosystem/EcosystemPrograms'
import EcosystemCTA from '../components/sections/ecosystem/EcosystemCTA'
import StackMarquee from '../components/sections/StackMarquee'
import PartnersSection from '../components/sections/PartnersSection'
import SEO from '../components/SEO'
import { PageScrollPolish } from '../components/motion/PageScrollPolish'
import { useLanguage } from '../contexts/LanguageContext'
import { getSEOData } from '../data/seoData'

function Programmes() {
  const { language } = useLanguage()
  const seo = getSEOData('/programmes', language)

  return (
    <>
      <SEO title={seo.title} description={seo.description} keywords={seo.keywords} />
      <PageScrollPolish skipIds={[]} bandSelectors={[]} />

      <EcosystemNarrative />
      <EcosystemPrograms />
      <StackMarquee />
      <PartnersSection />
      <EcosystemCTA />
    </>
  )
}

export default Programmes

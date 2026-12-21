import { useLanguage } from '../contexts/LanguageContext'
import SEO from '../components/SEO'
import { getSEOData } from '../data/seoData'
import { companyInfo } from '../data/siteContent'
import { UserGroupIcon, CreditCardIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { LegalLayout, type LegalArticle } from '../components/sections/page/LegalLayout'
import { Accent } from '../components/sections/page/SectionHeading'

function Terms() {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const seo = getSEOData('/terms', language)

  const articles: LegalArticle[] = [
    {
      id: 'acceptance',
      title: fr ? 'Acceptation des conditions' : 'Acceptance of Terms',
      icon: <UserGroupIcon />,
      content: (
        <p>
          {fr
            ? 'En accédant et en utilisant ce site web, vous acceptez d\'être lié par ces conditions générales d\'utilisation. Si vous n\'acceptez pas ces conditions, veuillez ne pas utiliser ce site.'
            : 'By accessing and using this website, you agree to be bound by these terms and conditions. If you do not agree to these terms, please do not use this site.'}
        </p>
      ),
    },
    {
      id: 'use',
      title: fr ? 'Utilisation du site' : 'Use of the Site',
      content: (
        <>
          <p>
            {fr
              ? 'Vous vous engagez à utiliser ce site de manière légale et conforme à ces conditions. Vous ne devez pas :'
              : 'You agree to use this site in a legal manner and in accordance with these terms. You must not:'}
          </p>
          <ul>
            <li>{fr ? 'Utiliser le site à des fins illégales' : 'Use the site for illegal purposes'}</li>
            <li>{fr ? 'Tenter d\'accéder à des zones non autorisées' : 'Attempt to access unauthorized areas'}</li>
            <li>{fr ? 'Transmettre des virus ou codes malveillants' : 'Transmit viruses or malicious code'}</li>
            <li>{fr ? 'Copier ou reproduire le contenu sans autorisation' : 'Copy or reproduce content without authorization'}</li>
            <li>{fr ? 'Perturber le fonctionnement du site' : 'Disrupt the site\'s operation'}</li>
          </ul>
        </>
      ),
    },
    {
      id: 'services',
      title: fr ? 'Services proposés' : 'Services Offered',
      content: (
        <>
          <p>{fr ? 'KOBE Corporation propose les services suivants :' : 'KOBE Corporation offers the following services:'}</p>
          <ul>
            <li>{fr ? 'Développement logiciel sur mesure' : 'Custom software development'}</li>
            <li>{fr ? 'Hébergement et infrastructure' : 'Hosting and infrastructure'}</li>
            <li>{fr ? 'Consultation et audit IT' : 'IT consultation and audit'}</li>
            <li>{fr ? 'Formation et bootcamp' : 'Training and bootcamp'}</li>
          </ul>
          <p>
            {fr
              ? 'Les détails spécifiques de chaque service sont définis dans des contrats séparés.'
              : 'Specific details for each service are defined in separate contracts.'}
          </p>
        </>
      ),
    },
    {
      id: 'pricing',
      title: fr ? 'Tarifs et paiement' : 'Pricing and Payment',
      icon: <CreditCardIcon />,
      content: (
        <p>
          {fr
            ? 'Les tarifs de nos services sont indiqués sur demande. Les modalités de paiement sont définies dans chaque contrat de service. Tous les prix sont exprimés en FCFA (Franc CFA) sauf indication contraire.'
            : 'Our service prices are available upon request. Payment terms are defined in each service contract. All prices are expressed in FCFA (CFA Franc) unless otherwise indicated.'}
        </p>
      ),
    },
    {
      id: 'intellectual-property',
      title: fr ? 'Propriété intellectuelle' : 'Intellectual Property',
      content: (
        <p>
          {fr
            ? 'Tous les contenus de ce site (textes, images, logos, code source) sont la propriété de KOBE Corporation ou de ses partenaires. Toute reproduction non autorisée est interdite.'
            : 'All content on this site (texts, images, logos, source code) is the property of KOBE Corporation or its partners. Any unauthorized reproduction is prohibited.'}
        </p>
      ),
    },
    {
      id: 'liability',
      title: fr ? 'Limitation de responsabilité' : 'Limitation of Liability',
      icon: <ExclamationTriangleIcon />,
      content: (
        <p>
          {fr
            ? 'KOBE Corporation ne pourra être tenue responsable des dommages directs, indirects, accessoires ou consécutifs résultant de l\'utilisation ou de l\'impossibilité d\'utiliser ce site ou nos services, sauf en cas de faute lourde ou de dol.'
            : 'KOBE Corporation cannot be held liable for direct, indirect, incidental or consequential damages resulting from the use or inability to use this site or our services, except in case of gross negligence or fraud.'}
        </p>
      ),
    },
    {
      id: 'changes',
      title: fr ? 'Modification des conditions' : 'Modification of Terms',
      content: (
        <p>
          {fr
            ? 'KOBE Corporation se réserve le droit de modifier ces conditions générales à tout moment. Les modifications entrent en vigueur dès leur publication sur le site. Il est de votre responsabilité de consulter régulièrement ces conditions.'
            : 'KOBE Corporation reserves the right to modify these terms and conditions at any time. Modifications take effect upon publication on the site. It is your responsibility to regularly review these terms.'}
        </p>
      ),
    },
    {
      id: 'contact',
      title: 'Contact',
      content: (
        <>
          <p>
            {fr
              ? 'Pour toute question concernant ces conditions générales, contactez-nous :'
              : 'For any questions regarding these terms and conditions, contact us:'}
          </p>
          <p>
            <strong className="text-ink">{companyInfo.name}</strong>
          </p>
          <p>{companyInfo.address.full}</p>
          <p>
            {fr ? 'Email :' : 'Email:'} <a href={`mailto:${companyInfo.contact.email}`}>{companyInfo.contact.email}</a>
          </p>
          <p>
            {fr ? 'Téléphone :' : 'Phone:'} <a href={`tel:${companyInfo.contact.phone}`}>{companyInfo.contact.phone}</a>
          </p>
        </>
      ),
    },
  ]

  return (
    <>
      <SEO {...seo} />
      <LegalLayout
        eyebrow={fr ? 'Conditions générales' : 'Terms & Conditions'}
        title={
          fr ? (
            <>
              Conditions Générales <Accent>d'Utilisation</Accent>
            </>
          ) : (
            <>
              Terms & <Accent>Conditions</Accent>
            </>
          )
        }
        intro={
          fr
            ? 'Les conditions générales d\'utilisation régissent l\'utilisation de notre site web et de nos services.'
            : 'The terms and conditions govern the use of our website and services.'
        }
        articles={articles}
      />
    </>
  )
}

export default Terms

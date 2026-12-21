import { useLanguage } from '../contexts/LanguageContext'
import SEO from '../components/SEO'
import { getSEOData } from '../data/seoData'
import { companyInfo } from '../data/siteContent'
import { BuildingOfficeIcon, MapPinIcon, EnvelopeIcon } from '@heroicons/react/24/outline'
import { LegalLayout, type LegalArticle } from '../components/sections/page/LegalLayout'
import { Accent } from '../components/sections/page/SectionHeading'

function Legal() {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const seo = getSEOData('/legal', language)

  const articles: LegalArticle[] = [
    {
      id: 'publisher',
      title: fr ? 'Éditeur du site' : 'Website Publisher',
      icon: <BuildingOfficeIcon />,
      content: (
        <>
          <p>
            <strong className="text-ink">{fr ? 'Raison sociale :' : 'Company name:'}</strong> {companyInfo.name}
          </p>
          <p>
            <strong className="text-ink">{fr ? 'Fondateur :' : 'Founder:'}</strong> {companyInfo.founder}
          </p>
          <p>
            <strong className="text-ink">{fr ? 'Année de création :' : 'Year of creation:'}</strong> {companyInfo.year}
          </p>
          <p>
            <strong className="text-ink">{fr ? 'Slogan :' : 'Slogan:'}</strong> {companyInfo.slogan}
          </p>
        </>
      ),
    },
    {
      id: 'address',
      title: fr ? 'Adresse' : 'Address',
      icon: <MapPinIcon />,
      content: (
        <address className="space-y-1 not-italic">
          <p>{companyInfo.address.street}</p>
          <p>{companyInfo.address.city}</p>
          <p>{companyInfo.address.region}</p>
          <p>{companyInfo.address.country}</p>
        </address>
      ),
    },
    {
      id: 'contact',
      title: 'Contact',
      icon: <EnvelopeIcon />,
      content: (
        <>
          <p>
            {fr ? 'Email :' : 'Email:'} <a href={`mailto:${companyInfo.contact.email}`}>{companyInfo.contact.email}</a>
          </p>
          <p>
            {fr ? 'Téléphone :' : 'Phone:'} <a href={`tel:${companyInfo.contact.phone}`}>{companyInfo.contact.phone}</a>
          </p>
          <p>
            {fr ? 'Disponibilité :' : 'Availability:'} {companyInfo.contact.availability}
          </p>
        </>
      ),
    },
    {
      id: 'hosting',
      title: fr ? 'Hébergement' : 'Hosting',
      content: (
        <p>
          {fr
            ? 'Ce site web est hébergé sur nos propres serveurs. Pour toute question concernant l\'hébergement, veuillez nous contacter.'
            : 'This website is hosted on our own servers. For any questions regarding hosting, please contact us.'}
        </p>
      ),
    },
    {
      id: 'intellectual-property',
      title: fr ? 'Propriété intellectuelle' : 'Intellectual Property',
      content: (
        <p>
          {fr
            ? 'L\'ensemble du contenu de ce site (textes, images, logos, graphismes, etc.) est la propriété exclusive de KOBE Corporation, sauf mention contraire. Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans autorisation écrite préalable.'
            : 'All content on this site (texts, images, logos, graphics, etc.) is the exclusive property of KOBE Corporation, unless otherwise stated. Any reproduction, representation, modification, publication or adaptation of all or part of the site elements, regardless of the means or process used, is prohibited without prior written authorization.'}
        </p>
      ),
    },
    {
      id: 'liability',
      title: fr ? 'Responsabilité' : 'Liability',
      content: (
        <p>
          {fr
            ? 'KOBE Corporation s\'efforce de fournir des informations exactes et à jour. Cependant, nous ne pouvons garantir l\'exactitude, la complétude ou l\'actualité des informations diffusées sur le site. KOBE Corporation ne pourra être tenue responsable des dommages directs ou indirects résultant de l\'utilisation du site.'
            : 'KOBE Corporation strives to provide accurate and up-to-date information. However, we cannot guarantee the accuracy, completeness or timeliness of the information published on the site. KOBE Corporation cannot be held liable for direct or indirect damages resulting from the use of the site.'}
        </p>
      ),
    },
    {
      id: 'external-links',
      title: fr ? 'Liens externes' : 'External Links',
      content: (
        <p>
          {fr
            ? 'Ce site peut contenir des liens vers des sites externes. KOBE Corporation n\'est pas responsable du contenu de ces sites externes.'
            : 'This site may contain links to external sites. KOBE Corporation is not responsible for the content of these external sites.'}
        </p>
      ),
    },
    {
      id: 'applicable-law',
      title: fr ? 'Droit applicable' : 'Applicable Law',
      content: (
        <p>
          {fr
            ? 'Les présentes mentions légales sont régies par le droit camerounais. Tout litige relatif à l\'utilisation du site sera de la compétence exclusive des tribunaux de Yaoundé, Cameroun.'
            : 'These legal notices are governed by Cameroonian law. Any dispute relating to the use of the site will be under the exclusive jurisdiction of the courts of Yaoundé, Cameroon.'}
        </p>
      ),
    },
  ]

  return (
    <>
      <SEO {...seo} />
      <LegalLayout
        eyebrow={fr ? 'Mentions légales' : 'Legal notice'}
        title={
          fr ? (
            <>
              Mentions <Accent>légales</Accent>
            </>
          ) : (
            <>
              Legal <Accent>notice</Accent>
            </>
          )
        }
        intro={
          fr
            ? 'Informations légales concernant KOBE Corporation et l\'utilisation de ce site web.'
            : 'Legal information regarding KOBE Corporation and the use of this website.'
        }
        articles={articles}
      />
    </>
  )
}

export default Legal

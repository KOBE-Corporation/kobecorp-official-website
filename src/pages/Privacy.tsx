import { useLanguage } from '../contexts/LanguageContext'
import SEO from '../components/SEO'
import { getSEOData } from '../data/seoData'
import { companyInfo } from '../data/siteContent'
import { ShieldCheckIcon, LockClosedIcon, EyeIcon, DocumentTextIcon } from '@heroicons/react/24/outline'
import { LegalLayout, type LegalArticle } from '../components/sections/page/LegalLayout'
import { Accent } from '../components/sections/page/SectionHeading'

function Privacy() {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const seo = getSEOData('/privacy', language)

  const articles: LegalArticle[] = [
    {
      id: 'introduction',
      title: 'Introduction',
      icon: <DocumentTextIcon />,
      content: (
        <p>
          {fr
            ? `${companyInfo.name} ("nous", "notre", "nos") s'engage à protéger votre vie privée. Cette politique de confidentialité explique comment nous collectons, utilisons, divulguons et protégeons vos informations personnelles lorsque vous utilisez notre site web ${companyInfo.social.website}.`
            : `${companyInfo.name} ("we", "our", "us") is committed to protecting your privacy. This privacy policy explains how we collect, use, disclose and protect your personal information when you use our website ${companyInfo.social.website}.`}
        </p>
      ),
    },
    {
      id: 'data-collected',
      title: fr ? 'Données que nous collectons' : 'Data We Collect',
      icon: <EyeIcon />,
      content: (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#f4f8fc] p-5">
            <h3 className="mb-2 font-semibold text-ink">{fr ? 'Données que vous nous fournissez :' : 'Data you provide to us:'}</h3>
            <ul>
              <li>{fr ? 'Nom et prénom' : 'First and last name'}</li>
              <li>{fr ? 'Adresse e-mail' : 'Email address'}</li>
              <li>{fr ? 'Numéro de téléphone' : 'Phone number'}</li>
              <li>{fr ? 'Nom de l\'entreprise (si applicable)' : 'Company name (if applicable)'}</li>
              <li>{fr ? 'Messages et communications' : 'Messages and communications'}</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-[#f4f8fc] p-5">
            <h3 className="mb-2 font-semibold text-ink">{fr ? 'Données collectées automatiquement :' : 'Automatically collected data:'}</h3>
            <ul>
              <li>{fr ? 'Adresse IP' : 'IP address'}</li>
              <li>{fr ? 'Type de navigateur et appareil' : 'Browser and device type'}</li>
              <li>{fr ? 'Pages visitées et temps passé' : 'Pages visited and time spent'}</li>
              <li>{fr ? 'Préférences de langue' : 'Language preferences'}</li>
              <li>{fr ? 'Cookies (voir notre politique de cookies)' : 'Cookies (see our cookie policy)'}</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'data-use',
      title: fr ? 'Utilisation des données' : 'Use of Data',
      icon: <LockClosedIcon />,
      content: (
        <>
          <p>{fr ? 'Nous utilisons vos données personnelles pour :' : 'We use your personal data to:'}</p>
          <ul>
            <li>{fr ? 'Répondre à vos demandes et vous fournir nos services' : 'Respond to your requests and provide our services'}</li>
            <li>{fr ? 'Améliorer notre site web et nos services' : 'Improve our website and services'}</li>
            <li>{fr ? 'Vous envoyer des communications importantes' : 'Send you important communications'}</li>
            <li>{fr ? 'Respecter nos obligations légales' : 'Comply with our legal obligations'}</li>
            <li>
              {fr
                ? 'Personnaliser votre expérience (préférences de langue, etc.)'
                : 'Personalize your experience (language preferences, etc.)'}
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'data-sharing',
      title: fr ? 'Partage des données' : 'Data Sharing',
      content: (
        <>
          <p>
            {fr
              ? 'Nous ne vendons, ne louons ni ne partageons vos données personnelles avec des tiers, sauf dans les cas suivants :'
              : 'We do not sell, rent or share your personal data with third parties, except in the following cases:'}
          </p>
          <ul>
            <li>{fr ? 'Avec votre consentement explicite' : 'With your explicit consent'}</li>
            <li>{fr ? 'Pour respecter une obligation légale' : 'To comply with a legal obligation'}</li>
            <li>{fr ? 'Pour protéger nos droits et notre sécurité' : 'To protect our rights and security'}</li>
            <li>
              {fr
                ? 'Avec nos prestataires de services (hébergement, email) sous contrat de confidentialité'
                : 'With our service providers (hosting, email) under confidentiality agreement'}
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'security',
      title: fr ? 'Sécurité des données' : 'Data Security',
      icon: <ShieldCheckIcon />,
      content: (
        <p>
          {fr
            ? 'Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos données personnelles contre l\'accès non autorisé, la perte, la destruction ou l\'altération. Cependant, aucune méthode de transmission sur Internet n\'est 100% sécurisée.'
            : 'We implement appropriate technical and organizational security measures to protect your personal data against unauthorized access, loss, destruction or alteration. However, no method of transmission over the Internet is 100% secure.'}
        </p>
      ),
    },
    {
      id: 'rights',
      title: fr ? 'Vos droits' : 'Your Rights',
      content: (
        <>
          <p>
            {fr
              ? 'Conformément au RGPD et aux lois applicables, vous avez le droit de :'
              : 'In accordance with GDPR and applicable laws, you have the right to:'}
          </p>
          <ul>
            <li>{fr ? 'Accéder à vos données personnelles' : 'Access your personal data'}</li>
            <li>{fr ? 'Rectifier vos données inexactes' : 'Rectify your inaccurate data'}</li>
            <li>{fr ? 'Demander la suppression de vos données' : 'Request deletion of your data'}</li>
            <li>{fr ? 'Vous opposer au traitement de vos données' : 'Object to the processing of your data'}</li>
            <li>{fr ? 'Demander la portabilité de vos données' : 'Request portability of your data'}</li>
            <li>{fr ? 'Retirer votre consentement à tout moment' : 'Withdraw your consent at any time'}</li>
          </ul>
        </>
      ),
    },
    {
      id: 'cookies',
      title: 'Cookies',
      content: (
        <p>
          {fr
            ? 'Nous utilisons des cookies pour améliorer votre expérience. Vous pouvez gérer vos préférences de cookies à tout moment via les paramètres de votre navigateur ou via notre bannière de cookies. Pour plus d\'informations, consultez notre politique de cookies.'
            : 'We use cookies to improve your experience. You can manage your cookie preferences at any time via your browser settings or via our cookie banner. For more information, see our cookie policy.'}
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
              ? 'Pour toute question concernant cette politique de confidentialité ou pour exercer vos droits, contactez-nous :'
              : 'For any questions regarding this privacy policy or to exercise your rights, contact us:'}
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
        eyebrow={fr ? 'Confidentialité' : 'Privacy'}
        title={
          fr ? (
            <>
              Politique de <Accent>Confidentialité</Accent>
            </>
          ) : (
            <>
              Privacy <Accent>Policy</Accent>
            </>
          )
        }
        intro={
          fr
            ? 'Votre vie privée est importante pour nous. Découvrez comment nous collectons, utilisons et protégeons vos données personnelles.'
            : 'Your privacy is important to us. Learn how we collect, use and protect your personal data.'
        }
        articles={articles}
      />
    </>
  )
}

export default Privacy

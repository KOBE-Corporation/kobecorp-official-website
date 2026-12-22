import { useLanguage } from '../contexts/LanguageContext'
import { useCookies } from '../contexts/CookieContext'
import SEO from '../components/SEO'
import { getSEOData } from '../data/seoData'
import { companyInfo } from '../data/siteContent'
import {
  AdjustmentsHorizontalIcon,
  DocumentTextIcon,
  EyeIcon,
  LockClosedIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline'
import { LegalLayout, type LegalArticle } from '../components/sections/page/LegalLayout'
import { Accent } from '../components/sections/page/SectionHeading'
import { scrollToSection } from '../utils/scrollToSection'

function Privacy() {
  const { language } = useLanguage()
  const { hasConsented, preferences, consentUpdatedAt, openSettings, acceptAll, rejectAll } =
    useCookies()
  const fr = language === 'fr'
  const seo = getSEOData('/privacy', language)

  const activeOptionalCategories = [
    preferences.preferences ? (fr ? 'Préférences & cartes' : 'Preferences & maps') : null,
    preferences.analytics ? (fr ? 'Mesure d’audience' : 'Analytics') : null,
    preferences.marketing ? 'Marketing' : null,
  ].filter(Boolean) as string[]

  const formattedConsentDate = consentUpdatedAt
    ? new Intl.DateTimeFormat(fr ? 'fr-FR' : 'en-US', {
        dateStyle: 'medium',
      }).format(new Date(consentUpdatedAt))
    : null

  const articles: LegalArticle[] = [
    {
      id: 'introduction',
      title: 'Introduction',
      icon: <DocumentTextIcon />,
      content: (
        <p>
          {fr
            ? `${companyInfo.name} ("nous", "notre", "nos") s'engage à protéger votre vie privée. Cette politique de confidentialité explique quelles informations sont traitées, sur quelle base et comment vous gardez le contrôle lorsque vous utilisez notre site web ${companyInfo.social.website}.`
            : `${companyInfo.name} ("we", "our", "us") is committed to protecting your privacy. This privacy policy explains what information is processed, on what basis, and how you stay in control when using our website ${companyInfo.social.website}.`}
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
            <h3 className="mb-2 font-semibold text-ink">
              {fr ? 'Données que vous nous fournissez volontairement :' : 'Data you voluntarily provide:'}
            </h3>
            <ul>
              <li>{fr ? 'Nom et prénom (formulaire de contact)' : 'First and last name (contact form)'}</li>
              <li>{fr ? 'Adresse e-mail (contact ou newsletter)' : 'Email address (contact or newsletter)'}</li>
              <li>{fr ? 'Numéro de téléphone (optionnel)' : 'Phone number (optional)'}</li>
              <li>{fr ? 'Entreprise, type de projet et budget (optionnels)' : 'Company, project type and budget (optional)'}</li>
              <li>{fr ? 'Contenu de votre message' : 'Content of your message'}</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-[#f4f8fc] p-5">
            <h3 className="mb-2 font-semibold text-ink">
              {fr ? 'Données techniques et soumises au consentement :' : 'Technical & consent-based data:'}
            </h3>
            <ul>
              <li>
                {fr
                  ? 'Journaux techniques d’hébergement strictement nécessaires (requête HTTP, sécurité)'
                  : 'Strictly necessary hosting technical logs (HTTP request, security)'}
              </li>
              <li>
                {fr
                  ? 'Choix de confidentialité (conservé 6 mois)'
                  : 'Privacy choice (stored for 6 months)'}
              </li>
              <li>
                {fr
                  ? 'Préférence de langue (uniquement si « Préférences » est accepté)'
                  : 'Language preference (only if "Preferences" is accepted)'}
              </li>
              <li>
                {fr
                  ? 'Mesure d’audience anonymisée (uniquement si « Mesure d’audience » est acceptée)'
                  : 'Anonymized analytics (only if "Analytics" is accepted)'}
              </li>
              <li>
                <a
                  href="#cookies"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('cookies')
                  }}
                >
                  {fr ? 'Voir le détail des cookies et stockages locaux' : 'See full cookie and local storage details'}
                </a>
              </li>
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
          <p>{fr ? 'Nous utilisons vos données personnelles uniquement pour :' : 'We use your personal data strictly to:'}</p>
          <ul>
            <li>{fr ? 'Répondre à vos demandes de contact et de devis' : 'Respond to your contact and quote requests'}</li>
            <li>{fr ? 'Vous envoyer la newsletter uniquement si vous vous y êtes inscrit' : 'Send you the newsletter only if you subscribed to it'}</li>
            <li>{fr ? 'Mémoriser vos choix d’affichage et de confidentialité' : 'Remember your display and privacy preferences'}</li>
            <li>{fr ? 'Améliorer la qualité technique du site (avec votre accord)' : 'Improve website technical quality (with your consent)'}</li>
            <li>{fr ? 'Respecter nos obligations légales et assurer la sécurité du service' : 'Comply with legal obligations and keep the service secure'}</li>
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
              ? 'Nous ne vendons ni ne louons jamais vos données personnelles. Elles ne peuvent être transmises que dans les cas stricts suivants :'
              : 'We never sell or rent your personal data. It may only be shared in the following strict cases:'}
          </p>
          <ul>
            <li>
              {fr
                ? 'Prestataires techniques indispensables (hébergement, acheminement des emails de contact via EmailJS) tenus à la confidentialité'
                : 'Essential technical providers (hosting, contact email delivery via EmailJS) bound by confidentiality'}
            </li>
            <li>
              {fr
                ? 'Services tiers activés uniquement avec votre accord explicite (Google Maps sur la page À propos, Google Analytics 4 si activé)'
                : 'Third-party services enabled only with your explicit consent (Google Maps on the About page, Google Analytics 4 if enabled)'}
            </li>
            <li>{fr ? 'Pour respecter une obligation légale ou protéger la sécurité du service' : 'To comply with a legal obligation or protect service security'}</li>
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
            ? 'Nous appliquons des mesures techniques et organisationnelles adaptées : chiffrement HTTPS, attributs de cookies sécurisés (SameSite=Lax, Secure), politique de référent stricte, filtrage des paramètres sensibles d’URL et purge automatique des traceurs dès le retrait du consentement.'
            : 'We apply appropriate technical and organizational safeguards: HTTPS encryption, secure cookie attributes (SameSite=Lax, Secure), strict referrer policy, redaction of sensitive URL parameters, and automatic tracker cleanup upon consent withdrawal.'}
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
              ? 'Conformément au RGPD et aux lois applicables sur la protection des données personnelles, vous disposez à tout moment des droits suivants :'
              : 'In accordance with GDPR and applicable data protection laws, you have the right at any time to:'}
          </p>
          <ul>
            <li>{fr ? 'Accéder à vos données personnelles' : 'Access your personal data'}</li>
            <li>{fr ? 'Rectifier toute donnée inexacte ou incomplète' : 'Rectify any inaccurate or incomplete data'}</li>
            <li>{fr ? 'Demander l’effacement de vos données' : 'Request deletion of your data'}</li>
            <li>{fr ? 'Vous opposer au traitement ou en demander la limitation' : 'Object to or restrict processing'}</li>
            <li>{fr ? 'Demander la portabilité de vos données' : 'Request portability of your data'}</li>
            <li>{fr ? 'Retirer votre consentement à tout moment en un clic' : 'Withdraw your consent at any time in one click'}</li>
          </ul>
        </>
      ),
    },
    {
      id: 'cookies',
      title: fr ? 'Cookies & stockage local' : 'Cookies & Local Storage',
      content: (
        <div className="space-y-5">
          <p>
            {fr
              ? 'Aucun cookie ou traceur non essentiel n’est déposé sans votre accord préalable. Votre choix est conservé pendant 6 mois (180 jours), puis redemandé automatiquement. Les signaux navigateur Global Privacy Control (GPC) et Do Not Track sont pris en compte.'
              : 'No non-essential cookie or tracker is set without your prior consent. Your choice is stored for 6 months (180 days) and then requested again automatically. Browser Global Privacy Control (GPC) and Do Not Track signals are respected.'}
          </p>

          <ul>
            <li>
              <strong className="text-ink">
                {fr ? 'Essentiels (toujours actifs) — ' : 'Essential (always active) — '}
              </strong>
              <code>kobe-cookie-consent-v2</code>, <code>kobe_consent</code> :{' '}
              {fr
                ? 'conservent uniquement votre décision de confidentialité pendant 6 mois.'
                : 'only store your privacy decision for 6 months.'}
            </li>
            <li>
              <strong className="text-ink">
                {fr ? 'Brouillon du formulaire de contact — ' : 'Contact form draft — '}
              </strong>
              <code>kobe-contact-draft</code> :{' '}
              {fr
                ? 'garde votre saisie sur cet appareil le temps de la session (onglet ouvert) pour ne rien perdre si vous changez de page. Supprimé dès l’envoi ou à la fermeture de l’onglet.'
                : 'keeps what you typed on this device for the session (open tab) so nothing is lost if you change page. Deleted once sent or when the tab is closed.'}
            </li>
            <li>
              <strong className="text-ink">
                {fr ? 'Préférences & contenus tiers — ' : 'Preferences & embeds — '}
              </strong>
              <code>kobe-language</code> &amp; Google Maps :{' '}
              {fr
                ? 'mémorisent votre langue (FR/EN) et autorisent le chargement direct de la carte interactive sur la page À propos. Supprimés dès le retrait.'
                : 'remember your language (FR/EN) and allow direct loading of the interactive map on the About page. Deleted immediately upon withdrawal.'}
            </li>
            <li>
              <strong className="text-ink">
                {fr ? 'Mesure d’audience — ' : 'Analytics — '}
              </strong>
              <code>_ga</code>, <code>_ga_*</code> (Google Analytics 4) :{' '}
              {fr
                ? 'chargés uniquement si configurés et acceptés, avec anonymisation d’IP et Google Consent Mode v2. Désactivés et purgés immédiatement en cas de refus.'
                : 'loaded only if configured and accepted, with IP anonymization and Google Consent Mode v2. Disabled and purged immediately if rejected.'}
            </li>
            <li>
              <strong className="text-ink">Marketing — </strong>
              {fr
                ? 'désactivé par défaut ; aucun traceur publicitaire n’est activé sans votre accord.'
                : 'disabled by default; no advertising tracker is enabled without your consent.'}
            </li>
          </ul>

          {/* Panneau de contrôle direct du consentement */}
          <div className="not-prose rounded-2xl border border-neutral-200 bg-[#f4f8fc] p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                  {fr ? 'Statut actuel sur cet appareil' : 'Current status on this device'}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {!hasConsented
                    ? fr
                      ? 'Aucun choix enregistré (essentiels uniquement actifs)'
                      : 'No choice saved yet (essential only active)'
                    : activeOptionalCategories.length === 0
                      ? fr
                        ? 'Essentiels uniquement (tous les traceurs optionnels refusés)'
                        : 'Essential only (all optional trackers rejected)'
                      : fr
                        ? `Essentiels + ${activeOptionalCategories.join(', ')}`
                        : `Essential + ${activeOptionalCategories.join(', ')}`}
                </p>
                {formattedConsentDate && (
                  <p className="mt-0.5 text-xs text-neutral-500">
                    {fr
                      ? `Enregistré le ${formattedConsentDate} (valable 6 mois)`
                      : `Saved on ${formattedConsentDate} (valid for 6 months)`}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {!hasConsented && (
                  <>
                    <button
                      type="button"
                      onClick={rejectAll}
                      className="inline-flex min-h-10 items-center rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 transition hover:border-neutral-400 hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 sm:text-sm"
                    >
                      {fr ? 'Tout refuser' : 'Reject all'}
                    </button>
                    <button
                      type="button"
                      onClick={acceptAll}
                      className="inline-flex min-h-10 items-center rounded-xl bg-accent-400 px-4 py-2 text-xs font-semibold text-ink transition hover:bg-accent-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 sm:text-sm"
                    >
                      {fr ? 'Tout accepter' : 'Accept all'}
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={openSettings}
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 sm:text-sm"
                >
                  <AdjustmentsHorizontalIcon className="h-4 w-4" />
                  {fr ? 'Personnaliser' : 'Customize'}
                </button>
                {hasConsented && activeOptionalCategories.length > 0 && (
                  <button
                    type="button"
                    onClick={rejectAll}
                    className="inline-flex min-h-10 items-center rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 transition hover:border-neutral-400 hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 sm:text-sm"
                  >
                    {fr ? 'Tout refuser' : 'Reject all'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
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
            ? 'Votre vie privée est importante pour nous. Découvrez de façon transparente comment vos données et vos choix de cookies sont protégés.'
            : 'Your privacy matters to us. Learn transparently how your personal data and cookie choices are protected.'
        }
        articles={articles}
      />
    </>
  )
}

export default Privacy

import { memo } from 'react'
import { NavLink } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import { useCookies } from '../../contexts/CookieContext'
import { companyInfo, contactInfo, programmes } from '../../data/siteContent'
import { WhatsAppIcon, FacebookIcon, LinkedInIcon, InstagramIcon } from '../icons/SocialIcons'
import { LanguageFlag } from '../icons/LanguageFlag'
import { useNavigationItems } from '../../data/navigation'
import { OptimizedImage } from '../OptimizedImage'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'
import { BRAND_IMAGE_PATH } from '../../constants/brand'
import { HexField } from '../sections/HexField'
import { buildWhatsAppChatUrl } from '../../utils/whatsapp'
import { NewsletterSubscribe } from './NewsletterSubscribe'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const Footer = memo(function Footer() {
  const { language, setLanguage, t } = useLanguage()
  const { openSettings } = useCookies()
  const navItems = useNavigationItems()
  const lp = useLocalizedPath()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.08 })

  return (
    <footer
      ref={elementRef}
      className="relative isolate overflow-hidden border-t border-white/10 bg-night-bg py-12 text-night-text"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(0,113,252,0.14),transparent_45%),radial-gradient(ellipse_at_85%_70%,rgba(253,192,2,0.08),transparent_40%)]" />
        <HexField density="lite" idPrefix="footer-hex" className="footer-hex-field" />
        {/* Voile au-dessus des hex pour garder le texte lisible */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,20,0.72)_0%,rgba(5,9,20,0.55)_35%,rgba(5,9,20,0.5)_65%,rgba(5,9,20,0.78)_100%)]" />
      </div>
      <div
        className={`relative z-10 mx-auto max-w-7xl px-4 transition-all duration-1000 sm:px-6 lg:px-8 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Colonne 1: À Propos */}
          <div className="lg:col-span-2">
            <NavLink to={lp('/')} className="mb-4 inline-flex items-center gap-3 transition-transform duration-200 hover:scale-105 focus:outline-none rounded-lg">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[22%] bg-black shadow-md ring-1 ring-black/10 transition-all duration-200 hover:scale-105 sm:h-24 sm:w-24">
                <OptimizedImage
                  src={BRAND_IMAGE_PATH}
                  alt={`${companyInfo.name} - ${t('footer.slogan')}`}
                  width={96}
                  height={96}
                  priority="low"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-night-text">
                  {companyInfo.name}
                </p>
                <p className="text-sm font-semibold text-accent-400">
                  {t('footer.slogan')}
                </p>
              </div>
            </NavLink>
            <p className="mb-4 text-sm leading-relaxed text-night-muted">
              {t('footer.description')}
            </p>
            <div className="flex items-center gap-3">
                <button
                  onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
                  className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-night-text shadow-subtle transition-all duration-200 hover:border-brand-400 hover:bg-white/10 hover:text-brand-400 hover:shadow-md focus:outline-none"
                  aria-label={language === 'fr' ? 'Changer de langue vers anglais' : 'Switch language to French'}
                >
                  <LanguageFlag language={language} className="h-3.5 w-[1.15rem]" />
                  <span className="uppercase text-night-text">{language}</span>
                </button>
            </div>
          </div>

          {/* Colonne 2: Navigation Rapide */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-night-text">
              {t('footer.quickLinks')}
            </h3>
            <nav className="flex flex-col items-start gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 rounded ${
                      isActive ? 'font-semibold text-brand-400' : 'text-night-muted hover:text-brand-400'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Colonne 3: Programmes */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-night-text">
              {t('footer.programs')}
            </h3>
            <nav className="space-y-2">
              {programmes.map((programme) => (
                <NavLink
                  key={programme.id}
                  to={lp(`/programmes#${programme.id}`)}
                  className="block text-sm text-night-muted transition-all duration-200 hover:text-brand-400 focus:outline-none rounded"
                >
                  {language === 'fr' ? programme.title : programme.titleEn}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Colonne 4: Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-night-text">
              {t('nav.contact')}
            </h3>
            <div className="space-y-3">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="mt-0.5 text-accent-400">{info.icon}</div>
                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-sm text-night-muted transition-colors duration-200 hover:text-brand-400 focus:outline-none rounded"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-sm text-night-muted">
                      {info.value}
                    </p>
                  )}
                </div>
              ))}
              <p className="text-xs text-night-muted">
                {language === 'fr' ? 'Disponible ' : 'Available '}
                <span className="font-semibold text-accent-400">24/7</span>
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter — bande dédiée, bien visible */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 md:p-7">
          <NewsletterSubscribe />
        </div>

        {/* Réseaux + copyright */}
        <div className="mt-8 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-night-text">
                {t('footer.followUs')}
              </h3>
              <div className="flex gap-3">
                <a
                  href={buildWhatsAppChatUrl(
                    companyInfo.contact.phone,
                    language === 'fr'
                      ? 'Bonjour KOBE Corporation, je souhaite parler d’un projet.'
                      : 'Hello KOBE Corporation, I would like to discuss a project.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-white/20 bg-transparent text-[#25D366] transition-all duration-200 hover:scale-110 hover:border-[#25D366] hover:shadow-lg focus:outline-none"
                  aria-label={language === 'fr' ? 'WhatsApp — discuter' : 'WhatsApp — chat'}
                  title={language === 'fr' ? 'Discuter sur WhatsApp' : 'Chat on WhatsApp'}
                >
                  <WhatsAppIcon className="h-6 w-6" />
                </a>
                <a
                  href={companyInfo.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-white/20 bg-transparent text-[#1877F2] transition-all duration-200 hover:scale-110 hover:border-[#1877F2] hover:shadow-lg focus:outline-none"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="h-6 w-6" />
                </a>
                <a
                  href={companyInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-white/20 bg-transparent text-[#0A66C2] transition-all duration-200 hover:scale-110 hover:border-[#0A66C2] hover:shadow-lg focus:outline-none"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon className="h-6 w-6" />
                </a>
                <a
                  href={companyInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-white/20 bg-transparent text-[#E4405F] transition-all duration-200 hover:scale-110 hover:border-[#E4405F] hover:shadow-lg focus:outline-none"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="h-6 w-6" />
                </a>
              </div>
            </div>
            <div className="text-sm text-night-muted">
              <p className="mb-2 font-medium text-night-text">
                {t('footer.copyright').replace('{year}', String(new Date().getFullYear()))}
              </p>
              <div className="flex flex-wrap gap-4">
                <NavLink
                  to={lp('/privacy')}
                  className="text-night-muted transition-colors duration-200 hover:text-brand-400 focus:outline-none rounded"
                >
                  {t('footer.legal.privacy')}
                </NavLink>
                <NavLink
                  to={lp('/legal')}
                  className="text-night-muted transition-colors duration-200 hover:text-brand-400 focus:outline-none rounded"
                >
                  {t('footer.legal.terms')}
                </NavLink>
                <NavLink
                  to={lp('/terms')}
                  className="text-night-muted transition-colors duration-200 hover:text-brand-400 focus:outline-none rounded"
                >
                  {language === 'fr' ? 'CGU' : 'Terms'}
                </NavLink>
                <button
                  onClick={openSettings}
                  className="text-night-muted transition-colors duration-200 hover:text-brand-400 focus:outline-none rounded"
                  aria-label={language === 'fr' ? 'Gérer les préférences de cookies' : 'Manage cookie preferences'}
                >
                  {t('footer.legal.cookies')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
})

export default Footer

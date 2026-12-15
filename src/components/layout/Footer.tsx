import { memo, useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useCookies } from '../../contexts/CookieContext'
import { companyInfo, contactInfo } from '../../data/siteContent'
import {
  WhatsAppIcon,
  FacebookIcon,
  LinkedInIcon,
  InstagramIcon,
  XIcon,
} from '../icons/SocialIcons'
import { LanguageFlag } from '../icons/LanguageFlag'
import { useNavigationItems } from '../../data/navigation'
import { OptimizedImage } from '../OptimizedImage'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'
import { BRAND_IMAGE_PATH } from '../../constants/brand'
import { buildWhatsAppChatUrl } from '../../utils/whatsapp'
import { NewsletterSubscribe } from './NewsletterSubscribe'
import {
  ensureGsapPlugins,
  gsap,
  ScrollTrigger,
  shouldSimplifyMotion,
} from '../../lib/animation'

const Footer = memo(function Footer() {
  const { language, setLanguage, t } = useLanguage()
  const { openSettings } = useCookies()
  const navItems = useNavigationItems()
  const lp = useLocalizedPath()
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = footerRef.current
    if (!root || shouldSimplifyMotion()) return

    ensureGsapPlugins()

    const ctx = gsap.context(() => {
      const brand = root.querySelectorAll<HTMLElement>('[data-footer-brand] > *')
      if (brand.length) {
        gsap.set(brand, { opacity: 0, y: 28 })
        gsap.to(brand, {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 88%',
            once: true,
          },
        })
      }

      const socials = root.querySelectorAll<HTMLElement>('[data-footer-socials] > a')
      if (socials.length) {
        gsap.set(socials, { opacity: 0, y: 18, scale: 0.92 })
        gsap.to(socials, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root.querySelector('[data-footer-socials]'),
            start: 'top 92%',
            once: true,
          },
        })
      }

      const actions = root.querySelectorAll<HTMLElement>('[data-footer-actions] > *')
      if (actions.length) {
        gsap.set(actions, { opacity: 0, y: 16 })
        gsap.to(actions, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root.querySelector('[data-footer-actions]'),
            start: 'top 92%',
            once: true,
          },
        })
      }

      const columns = root.querySelectorAll<HTMLElement>('[data-footer-grid] > *')
      if (columns.length) {
        gsap.set(columns, { opacity: 0, y: 32 })
        gsap.to(columns, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root.querySelector('[data-footer-grid]'),
            start: 'top 90%',
            once: true,
          },
        })
      }

      const legal = root.querySelectorAll<HTMLElement>('[data-footer-legal] > *')
      if (legal.length) {
        gsap.set(legal, { opacity: 0, y: 14 })
        gsap.to(legal, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root.querySelector('[data-footer-legal]'),
            start: 'top 96%',
            once: true,
          },
        })
      }

      const watermark = root.querySelector<HTMLElement>('[data-footer-watermark]')
      if (watermark) {
        gsap.fromTo(
          watermark,
          { yPercent: -8, opacity: 0.02 },
          {
            yPercent: 6,
            opacity: 0.045,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          },
        )
      }

      const glow = root.querySelector<HTMLElement>('[data-footer-glow]')
      if (glow) {
        gsap.fromTo(
          glow,
          { opacity: 0.55 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top 95%',
              end: 'top 55%',
              scrub: true,
            },
          },
        )
      }

      requestAnimationFrame(() => ScrollTrigger.refresh())
    }, root)

    return () => ctx.revert()
  }, [])

  const socials = [
    {
      href: buildWhatsAppChatUrl(
        companyInfo.contact.phone,
        language === 'fr'
          ? 'Bonjour KOBE Corporation, je souhaite parler d’un projet.'
          : 'Hello KOBE Corporation, I would like to discuss a project.',
      ),
      label: language === 'fr' ? 'WhatsApp — discuter' : 'WhatsApp — chat',
      title: language === 'fr' ? 'Discuter sur WhatsApp' : 'Chat on WhatsApp',
      Icon: WhatsAppIcon,
      color: 'text-[#25D366] hover:border-[#25D366]',
    },
    {
      href: companyInfo.social.facebook,
      label: 'Facebook',
      Icon: FacebookIcon,
      color: 'text-[#1877F2] hover:border-[#1877F2]',
    },
    {
      href: companyInfo.social.linkedin,
      label: 'LinkedIn',
      Icon: LinkedInIcon,
      color: 'text-[#0A66C2] hover:border-[#0A66C2]',
    },
    {
      href: companyInfo.social.instagram,
      label: 'Instagram',
      Icon: InstagramIcon,
      color: 'text-[#E4405F] hover:border-[#E4405F]',
    },
    {
      href: companyInfo.social.x,
      label: 'X',
      title: 'X (Twitter)',
      Icon: XIcon,
      color: 'text-white hover:border-white',
    },
  ]

  return (
    <footer
      ref={footerRef}
      className="relative isolate overflow-hidden border-t border-white/[0.08] bg-black text-[#F3F6FA]"
    >
      {/* Ambiance discrète — noir plein, accents rares */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          data-footer-glow
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(0,113,252,0.12),transparent_42%),radial-gradient(ellipse_at_100%_100%,rgba(253,192,2,0.07),transparent_40%)]"
        />
        <p
          data-footer-watermark
          className="absolute -bottom-8 right-0 select-none font-display text-[clamp(6rem,18vw,14rem)] leading-none tracking-tight text-white/[0.035]"
        >
          KOBE
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        {/* Bandeau marque */}
        <div className="flex flex-col gap-8 border-b border-white/[0.08] pb-12 lg:flex-row lg:items-stretch lg:justify-between">
          <div data-footer-brand className="max-w-xl">
            <NavLink
              to={lp('/')}
              className="group inline-flex items-center gap-4 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-[1.03] sm:h-20 sm:w-20">
                <OptimizedImage
                  src={BRAND_IMAGE_PATH}
                  alt={`${companyInfo.name} - ${t('footer.slogan')}`}
                  width={80}
                  height={80}
                  priority="low"
                  skipDerivedFormats
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {companyInfo.name}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.28em] text-accent-400">
                  Build Your Own Legacy
                </p>
              </div>
            </NavLink>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/55 md:text-base">
              {t('footer.description')}
            </p>
          </div>

          <div className="flex flex-col items-start gap-6 lg:items-end lg:justify-between">
            <div data-footer-socials className="flex gap-3">
              {socials.map(({ href, label, title, Icon, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex h-11 w-11 items-center justify-center rounded-lg border-2 border-white/20 bg-transparent transition-all duration-200 hover:scale-110 hover:shadow-lg focus:outline-none ${color}`}
                  aria-label={label}
                  title={title ?? label}
                >
                  <Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
            <div data-footer-actions className="mt-auto flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 transition-all duration-200 hover:border-accent-400/50 hover:text-accent-400 focus:outline-none"
                aria-label={
                  language === 'fr' ? 'Changer de langue vers anglais' : 'Switch language to French'
                }
              >
                <LanguageFlag language={language} className="h-3.5 w-[1.15rem]" />
                {language}
              </button>
              <NavLink
                to={lp('/contact')}
                className="inline-flex items-center gap-2 rounded-full bg-accent-400 px-5 py-2.5 text-sm font-semibold text-[#171717] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-300"
              >
                {language === 'fr' ? 'Démarrer un projet' : 'Start a project'}
                <ArrowRightIcon className="h-4 w-4" />
              </NavLink>
            </div>
          </div>
        </div>

        {/* Grille liens + contact + newsletter */}
        <div
          data-footer-grid
          className="grid grid-cols-1 gap-12 py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-2">
            <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-white/40">
              {t('footer.quickLinks')}
            </p>
            <nav className="flex flex-col gap-2.5">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 rounded ${
                      isActive ? 'font-semibold text-white' : 'text-white/55 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-3">
            <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-white/40">
              {t('nav.contact')}
            </p>
            <div className="space-y-3.5">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex min-w-0 items-start gap-3">
                  <div className="mt-0.5 shrink-0 text-accent-400">{info.icon}</div>
                  {info.link ? (
                    <a
                      href={info.link}
                      className="min-w-0 break-all text-sm text-white/55 transition-colors duration-200 hover:text-white focus:outline-none rounded"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="min-w-0 break-words text-sm text-white/55">{info.value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-8 md:col-span-2 md:border-t-0 md:pt-0 lg:col-span-7">
            <NewsletterSubscribe compact />
          </div>
        </div>

        {/* Barre légale */}
        <div
          data-footer-legal
          className="flex flex-col gap-4 border-t border-white/[0.08] pt-8 md:flex-row md:items-center md:justify-between"
        >
          <p className="text-sm text-white/40">
            {t('footer.copyright').replace('{year}', String(new Date().getFullYear()))}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <NavLink
              to={lp('/privacy')}
              className="text-white/45 transition-colors duration-200 hover:text-accent-400 focus:outline-none rounded"
            >
              {t('footer.legal.privacy')}
            </NavLink>
            <NavLink
              to={lp('/legal')}
              className="text-white/45 transition-colors duration-200 hover:text-accent-400 focus:outline-none rounded"
            >
              {t('footer.legal.terms')}
            </NavLink>
            <NavLink
              to={lp('/terms')}
              className="text-white/45 transition-colors duration-200 hover:text-accent-400 focus:outline-none rounded"
            >
              {language === 'fr' ? 'CGU' : 'Terms'}
            </NavLink>
            <button
              type="button"
              onClick={openSettings}
              className="text-white/45 transition-colors duration-200 hover:text-accent-400 focus:outline-none rounded"
              aria-label={
                language === 'fr' ? 'Gérer les préférences de cookies' : 'Manage cookie preferences'
              }
            >
              {t('footer.legal.cookies')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
})

export default Footer

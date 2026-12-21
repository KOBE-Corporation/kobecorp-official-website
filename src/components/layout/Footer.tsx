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
import { BRAND_IMAGE_PATH, BRAND_MASCOT_PATH } from '../../constants/brand'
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
    if (!root) return

    const show = () => {
      gsap.set(
        root.querySelectorAll(
          '[data-footer-rule], [data-footer-logo], [data-footer-name], [data-footer-slogan], [data-footer-desc], [data-footer-mascot], [data-footer-socials] > a, [data-footer-actions] > *, [data-footer-divider], [data-footer-col], [data-footer-links] a, [data-footer-contact] > *, [data-footer-news], [data-footer-legal] > *, [data-footer-legal] a, [data-footer-legal] button, [data-footer-watermark], [data-footer-glow]',
        ),
        { opacity: 1, clearProps: 'clipPath,filter' },
      )
    }

    if (shouldSimplifyMotion()) {
      show()
      return
    }

    ensureGsapPlugins()

    const ctx = gsap.context(() => {
      const rule = root.querySelector<HTMLElement>('[data-footer-rule]')
      const logo = root.querySelector<HTMLElement>('[data-footer-logo]')
      const name = root.querySelector<HTMLElement>('[data-footer-name]')
      const slogan = root.querySelector<HTMLElement>('[data-footer-slogan]')
      const desc = root.querySelector<HTMLElement>('[data-footer-desc]')
      const mascot = root.querySelector<HTMLElement>('[data-footer-mascot]')
      const socials = root.querySelectorAll<HTMLElement>('[data-footer-socials] > a')
      const actions = root.querySelectorAll<HTMLElement>('[data-footer-actions] > *')
      const divider = root.querySelector<HTMLElement>('[data-footer-divider]')
      const cols = root.querySelectorAll<HTMLElement>('[data-footer-col]')
      const links = root.querySelectorAll<HTMLElement>('[data-footer-links] a')
      const contacts = root.querySelectorAll<HTMLElement>('[data-footer-contact] > *')
      const news = root.querySelector<HTMLElement>('[data-footer-news]')
      const legalBits = root.querySelectorAll<HTMLElement>(
        '[data-footer-legal] > p, [data-footer-legal] a, [data-footer-legal] button',
      )
      const watermark = root.querySelector<HTMLElement>('[data-footer-watermark]')
      const glow = root.querySelector<HTMLElement>('[data-footer-glow]')

      gsap.set(rule, { scaleX: 0, transformOrigin: 'left center' })
      gsap.set(logo, { opacity: 0, scale: 0.82, clipPath: 'inset(18% 18% 18% 18% round 1rem)' })
      gsap.set([name, slogan, desc], { opacity: 0, y: 18 })
      gsap.set(mascot, { opacity: 0, y: 22, scale: 0.82 })
      gsap.set(socials, { opacity: 0, y: 16, scale: 0.72, rotate: -8 })
      gsap.set(actions, { opacity: 0, y: 14 })
      gsap.set(divider, { scaleX: 0, transformOrigin: 'left center' })
      gsap.set(cols, { opacity: 0, y: 28 })
      gsap.set(links, { opacity: 0, x: -12 })
      gsap.set(contacts, { opacity: 0, y: 12 })
      gsap.set(news, { opacity: 0, y: 24, clipPath: 'inset(12% 0% 0% 0%)' })
      gsap.set(legalBits, { opacity: 0, y: 10 })
      gsap.set(watermark, { opacity: 0, y: 28 })
      gsap.set(glow, { opacity: 0.35 })

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: root,
          start: 'top 86%',
          once: true,
        },
        onComplete: () => {
          show()
          gsap.set([...socials, ...actions, mascot].filter(Boolean), { clearProps: 'transform' })
          if (glow) {
            gsap.to(glow, {
              opacity: 1,
              duration: 3.2,
              yoyo: true,
              repeat: -1,
              ease: 'sine.inOut',
            })
          }
        },
      })

      if (rule) tl.to(rule, { scaleX: 1, duration: 0.7 }, 0)
      if (glow) tl.to(glow, { opacity: 1, duration: 0.8 }, 0)
      if (logo) {
        tl.to(
          logo,
          {
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0% round 1rem)',
            duration: 0.7,
            ease: 'power3.inOut',
          },
          0.08,
        )
      }
      if (name) tl.to(name, { opacity: 1, y: 0, duration: 0.5 }, 0.2)
      if (slogan) tl.to(slogan, { opacity: 1, y: 0, duration: 0.45 }, 0.28)
      if (desc) tl.to(desc, { opacity: 1, y: 0, duration: 0.5 }, 0.36)
      if (mascot) {
        tl.to(
          mascot,
          { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.45)' },
          0.22,
        )
      }
      if (socials.length) {
        tl.to(
          socials,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotate: 0,
            duration: 0.48,
            stagger: 0.06,
            ease: 'back.out(1.7)',
          },
          0.18,
        )
      }
      if (actions.length) tl.to(actions, { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 }, 0.42)
      if (divider) tl.to(divider, { scaleX: 1, duration: 0.65 }, 0.5)
      if (cols.length) tl.to(cols, { opacity: 1, y: 0, duration: 0.55, stagger: 0.1 }, 0.56)
      if (links.length) tl.to(links, { opacity: 1, x: 0, duration: 0.4, stagger: 0.045 }, 0.64)
      if (contacts.length) tl.to(contacts, { opacity: 1, y: 0, duration: 0.4, stagger: 0.07 }, 0.68)
      if (news) {
        tl.to(
          news,
          { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power3.inOut' },
          0.62,
        )
      }
      if (legalBits.length) tl.to(legalBits, { opacity: 1, y: 0, duration: 0.4, stagger: 0.04 }, 0.86)
      if (watermark) tl.to(watermark, { opacity: 1, y: 0, duration: 0.9 }, 0.4)

      if (watermark) {
        gsap.fromTo(
          watermark,
          { yPercent: -6 },
          {
            yPercent: 8,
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

      requestAnimationFrame(() => ScrollTrigger.refresh())
    }, root)

    const safety = window.setTimeout(show, 3200)
    return () => {
      window.clearTimeout(safety)
      ctx.revert()
      show()
    }
  }, [])

  const socials = [
    {
      href: companyInfo.social.whatsappChannel,
      label: language === 'fr' ? 'Canal WhatsApp — annonces' : 'WhatsApp channel — announcements',
      title: language === 'fr'
        ? 'Suivre le canal WhatsApp'
        : 'Follow the WhatsApp channel',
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
      <div
        data-footer-rule
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-accent-400 via-brand-400/70 to-transparent"
        aria-hidden="true"
      />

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

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8 pb-[max(3rem,env(safe-area-inset-bottom))]">
        {/* Bandeau marque */}
        <div className="relative grid grid-cols-1 items-center gap-6 pb-8 sm:gap-8 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-6">
          <div
            data-footer-divider
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-white/[0.08]"
            aria-hidden="true"
          />
          <div data-footer-brand className="max-w-xl lg:justify-self-start">
            <NavLink
              to={lp('/')}
              className="group inline-flex items-center gap-4 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
            >
              <div
                data-footer-logo
                className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-[1.03] sm:h-20 sm:w-20"
              >
                <OptimizedImage
                  src={BRAND_IMAGE_PATH}
                  alt={`${companyInfo.name} - ${t('footer.slogan')}`}
                  width={80}
                  height={80}
                  priority="low"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p
                  data-footer-name
                  className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl"
                >
                  {companyInfo.name}
                </p>
                <p
                  data-footer-slogan
                  className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-accent-400 sm:text-xs sm:tracking-[0.28em]"
                >
                  Build Your Own Legacy
                </p>
              </div>
            </NavLink>
            <p
              data-footer-desc
              className="mt-4 max-w-md text-sm leading-relaxed text-white/55 sm:mt-6 md:text-base"
            >
              {t('footer.description')}
            </p>
          </div>

          <div
            data-footer-mascot
            className="flex justify-center lg:justify-self-center"
          >
            <div className="hero-mascot-float relative">
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.38),rgba(253,192,2,0.12)_48%,transparent_72%)] blur-2xl"
                aria-hidden="true"
              />
              <OptimizedImage
                src={BRAND_MASCOT_PATH}
                alt=""
                width={176}
                height={176}
                priority="low"
                className="relative h-auto w-[7.5rem] object-contain drop-shadow-[0_18px_36px_rgba(0,113,252,0.35)] sm:w-36 lg:w-44"
              />
            </div>
          </div>

          {/* self-stretch : la colonne prend toute la hauteur de la rangée, les actions restent en bas */}
          <div className="flex flex-col items-start gap-6 lg:items-end lg:justify-between lg:justify-self-end lg:self-stretch">
            <div data-footer-socials className="flex flex-wrap gap-2.5 sm:gap-3">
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
            <div data-footer-actions className="mt-auto flex w-full flex-wrap items-center gap-3 sm:w-auto">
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-400 px-5 py-2.5 text-sm font-semibold text-[#171717] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-300 sm:w-auto"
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
          className="grid grid-cols-1 gap-8 py-8 sm:gap-12 sm:py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10"
        >
          <div data-footer-col className="lg:col-span-2">
            <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-white/40">
              {t('footer.quickLinks')}
            </p>
            <nav data-footer-links className="flex flex-col gap-2.5">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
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

          <div data-footer-col className="lg:col-span-3">
            <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-white/40">
              {t('nav.contact')}
            </p>
            <div data-footer-contact className="space-y-3.5">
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

          <div
            data-footer-col
            data-footer-news
            className="border-t border-white/[0.08] pt-8 md:col-span-2 md:border-t-0 md:pt-0 lg:col-span-7"
          >
            <NewsletterSubscribe compact />
          </div>
        </div>

        {/* Barre légale */}
        <div
          data-footer-legal
            className="flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:pt-8 md:flex-row md:items-center md:justify-between"
        >
          <p className="text-sm text-white/40">
            {t('footer.copyright').replace('{year}', String(new Date().getFullYear()))}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <NavLink
              to={lp('/privacy')}
              className="inline-flex min-h-11 items-center text-white/45 transition-colors duration-200 hover:text-accent-400 focus:outline-none rounded"
            >
              {t('footer.legal.privacy')}
            </NavLink>
            <NavLink
              to={lp('/legal')}
              className="inline-flex min-h-11 items-center text-white/45 transition-colors duration-200 hover:text-accent-400 focus:outline-none rounded"
            >
              {t('footer.legal.terms')}
            </NavLink>
            <NavLink
              to={lp('/terms')}
              className="inline-flex min-h-11 items-center text-white/45 transition-colors duration-200 hover:text-accent-400 focus:outline-none rounded"
            >
              {language === 'fr' ? 'CGU' : 'Terms'}
            </NavLink>
            <button
              type="button"
              onClick={openSettings}
              className="inline-flex min-h-11 items-center text-white/45 transition-colors duration-200 hover:text-accent-400 focus:outline-none rounded"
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

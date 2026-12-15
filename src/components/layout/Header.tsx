import { useState, memo, useMemo, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  ArrowRightIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { companyInfo } from '../../data/siteContent'
import { NavigationMenu } from '../navigation/NavigationMenu'
import { MobileNavigationMenu } from '../navigation/MobileNavigationMenu'
import { useNavigationItems } from '../../data/navigation'
import { OptimizedImage } from '../OptimizedImage'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'
import { LanguageFlag } from '../icons/LanguageFlag'
import { BRAND_IMAGE_PATH } from '../../constants/brand'
import { useHeroOverlap } from '../../hooks/useHeroOverlap'
import { useActiveSection } from '../../hooks/useActiveSection'
import { ScrollProgress } from '../ScrollProgress'

const HOME_SECTION_IDS = ['hero', 'mission', 'services', 'programs', 'missions', 'process', 'cta']

const Header = memo(function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const navItems = useNavigationItems()
  const lp = useLocalizedPath()
  const location = useLocation()
  const overHeroHook = useHeroOverlap(64)
  const [overHeroLocal, setOverHeroLocal] = useState(true)

  const isHome =
    /^\/(fr|en)\/?$/.test(location.pathname) || location.pathname === '/'
  const activeSection = useActiveSection(HOME_SECTION_IDS, isHome)

  useEffect(() => {
    if (!isHome) return

    const onScroll = () => {
      const hero = document.getElementById('hero')
      if (!hero) return
      const next = hero.getBoundingClientRect().bottom > 72
      setOverHeroLocal((prev) => (prev === next ? prev : next))
    }

    const raf = requestAnimationFrame(onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [isHome, location.pathname])

  // Local scroll measure is authoritative (hook can lag after HMR / programmatic scroll)
  const overHero = isHome ? overHeroLocal : overHeroHook
  const dark = Boolean(overHero) && !mobileMenuOpen

  const slogan = language === 'fr' ? companyInfo.sloganFr : companyInfo.slogan

  const sectionHint = useMemo(() => {
    if (!isHome || !activeSection || activeSection === 'hero') return null
    const map: Record<string, { fr: string; en: string }> = {
      mission: { fr: 'Mission', en: 'Mission' },
      services: { fr: 'Services', en: 'Services' },
      programs: { fr: 'Écosystème', en: 'Ecosystem' },
      missions: { fr: 'Engagements', en: 'Commitments' },
      process: { fr: 'Processus', en: 'Process' },
      cta: { fr: 'Contact', en: 'Contact' },
    }
    return map[activeSection]?.[language] ?? null
  }, [activeSection, isHome, language])

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'en' : 'fr')
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-400 ease-out ${
        dark
          ? 'border-b border-white/10 bg-night-bg/80 shadow-[0_8px_32px_-18px_rgba(0,0,0,0.65)] backdrop-blur-xl'
          : 'border-b border-neutral-200/90 bg-white/88 shadow-subtle backdrop-blur-md'
      }`}
    >
      <ScrollProgress />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-4 xl:gap-3 xl:px-6 2xl:max-w-[90rem] 2xl:gap-4 2xl:px-8">
        <NavLink
          to={lp('/')}
          className="flex min-w-0 shrink items-center gap-2 rounded-lg transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 xl:max-w-[13.5rem] xl:shrink-0 2xl:max-w-[16rem]"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-transparent p-1 sm:h-12 sm:w-12">
            <OptimizedImage
              src={BRAND_IMAGE_PATH}
              alt={`${companyInfo.name} - ${slogan}`}
              width={48}
              height={48}
              priority="high"
              className="h-full w-full rounded-lg object-contain"
            />
          </div>
          <div className="min-w-0">
            <p
              className={`truncate font-display text-sm font-semibold sm:text-base xl:text-base 2xl:text-lg ${
                dark ? 'text-night-text' : 'text-ink'
              }`}
            >
              {companyInfo.name}
            </p>
            <p
              className={`truncate text-[10px] font-semibold sm:text-xs ${
                dark ? 'text-accent-400' : 'text-brand-500'
              }`}
              title={slogan}
            >
              {sectionHint ? (
                <span className="inline-flex items-center gap-1.5">
                  <span className="hidden sm:inline opacity-70">{slogan}</span>
                  <span className="hidden h-1 w-1 rounded-full bg-current opacity-40 sm:inline" />
                  <span className={dark ? 'text-brand-400' : 'text-brand-600'}>{sectionHint}</span>
                </span>
              ) : (
                slogan
              )}
            </p>
          </div>
        </NavLink>

        <div className="hidden min-w-0 flex-1 justify-center overflow-hidden xl:flex">
          <NavigationMenu
            items={navItems}
            className="flex-nowrap justify-center"
            tone={dark ? 'dark' : 'light'}
            activeSectionId={isHome ? activeSection : null}
          />
        </div>

        <div className="hidden shrink-0 items-center gap-1.5 xl:flex 2xl:gap-2">
          <button
            onClick={toggleLanguage}
            className={`group flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold shadow-subtle transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30 2xl:px-3 ${
              dark
                ? 'border-white/15 bg-white/5 text-night-text hover:border-brand-400/50 hover:bg-white/10'
                : 'border-neutral-200 bg-white text-neutral-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600'
            }`}
            aria-label={language === 'fr' ? 'Switch to English' : 'Passer en français'}
          >
            <LanguageFlag language={language} className="h-3.5 w-[1.15rem]" />
            <span className="uppercase">{language}</span>
          </button>

          <a
            href="https://ben-djibril.kobecorporation.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-premium inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-500 px-3 py-2 text-xs font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-400 hover:shadow-[0_12px_28px_-10px_rgba(0,113,252,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50 2xl:gap-2 2xl:px-5 2xl:py-2.5 2xl:text-sm"
            aria-label={language === 'fr' ? 'Discuter avec Ben Djibril' : 'Chat with Ben Djibril'}
          >
            <span className="2xl:hidden">CEO</span>
            <span className="hidden 2xl:inline">{t('nav.chatWithBen')}</span>
            <ArrowRightIcon className="hidden h-4 w-4 text-white 2xl:block" />
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <button
            onClick={toggleLanguage}
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-2 text-xs font-semibold shadow-subtle transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30 ${
              dark
                ? 'border-white/15 bg-white/5 text-night-text'
                : 'border-neutral-200 bg-white text-neutral-700'
            }`}
            aria-label={language === 'fr' ? 'Switch to English' : 'Passer en français'}
          >
            <LanguageFlag language={language} className="h-3.5 w-[1.15rem]" />
            <span className="uppercase">{language}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`inline-flex items-center justify-center rounded-full border p-2 shadow-subtle transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30 ${
              dark
                ? 'border-white/15 bg-white/5 text-night-text'
                : 'border-neutral-200 bg-white text-neutral-700'
            }`}
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="h-5 w-5" />
            ) : (
              <Bars3Icon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <div
        className={`border-t xl:hidden transition-all duration-200 ease-in-out overflow-hidden ${
          dark ? 'border-white/10 bg-night-bg/95' : 'border-neutral-200 bg-white'
        } ${
          mobileMenuOpen
            ? 'max-h-screen opacity-100'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
        style={{ zIndex: 40 }}
      >
        <div className="mx-auto max-w-7xl px-4 py-4">
          <MobileNavigationMenu items={navItems} onClose={() => setMobileMenuOpen(false)} />
          <a
            href="https://ben-djibril.kobecorporation.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-brand-400 focus:outline-none"
            onClick={() => setMobileMenuOpen(false)}
            aria-label={language === 'fr' ? 'Discuter avec Ben Djibril' : 'Chat with Ben Djibril'}
          >
            {t('nav.chatWithBen')}
            <ArrowRightIcon className="h-4 w-4 text-white" />
          </a>
        </div>
      </div>
    </header>
  )
})

export default Header

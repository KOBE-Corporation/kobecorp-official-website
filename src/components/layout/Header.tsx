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

const HOME_SECTION_IDS = [
  'hero',
  'mission',
  'stack',
  'services',
  'impact',
  'programs',
  'missions',
  'principles',
  'process',
  'voices',
  'cta',
]

const Header = memo(function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const navItems = useNavigationItems()
  const lp = useLocalizedPath()
  const location = useLocation()
  const overHero = useHeroOverlap(64)

  const isHome =
    /^\/(fr|en)\/?$/.test(location.pathname) || location.pathname === '/'
  const activeSection = useActiveSection(HOME_SECTION_IDS, isHome)

  /** Sur Hero + Mission (bande nuit) : nav transparente. Ensuite : barre blanche. */
  const onNightBand = isHome && overHero
  const heroGlass = onNightBand && !mobileMenuOpen

  useEffect(() => {
    if (!onNightBand) setMobileMenuOpen(false)
  }, [onNightBand])

  const slogan = language === 'fr' ? companyInfo.sloganFr : companyInfo.slogan
  /** FR : garder le mot « héritage » entier avant l’ellipse dans le header étroit */
  const headerSlogan =
    language === 'fr' ? 'Nous bâtissons votre héritage…' : slogan

  const sectionHint = useMemo(() => {
    if (!isHome || !activeSection || activeSection === 'hero') return null
    const map: Record<string, { fr: string; en: string }> = {
      mission: { fr: 'Mission', en: 'Mission' },
      stack: { fr: 'Stack', en: 'Stack' },
      services: { fr: 'Services', en: 'Services' },
      impact: { fr: 'Impact', en: 'Impact' },
      programs: { fr: 'Écosystème', en: 'Ecosystem' },
      missions: { fr: 'Engagements', en: 'Commitments' },
      principles: { fr: 'Ingénierie', en: 'Engineering' },
      process: { fr: 'Processus', en: 'Process' },
      voices: { fr: 'Témoignages', en: 'Testimonials' },
      cta: { fr: 'Contact', en: 'Contact' },
    }
    return map[activeSection]?.[language] ?? null
  }, [activeSection, isHome, language])

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'en' : 'fr')
  }

  return (
    <header
      className={`z-50 overflow-visible transition-[transform,opacity,background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'
      } ${
        heroGlass
          ? 'border-b border-transparent bg-transparent shadow-none backdrop-blur-0'
          : 'border-b border-neutral-200/90 bg-white/[0.98] shadow-subtle backdrop-blur-md'
      }`}
    >
      {!heroGlass && <ScrollProgress />}
      <div className="relative z-10 mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-4 xl:gap-3 xl:px-6 2xl:max-w-[90rem] 2xl:gap-4 2xl:px-8">
        <NavLink
          to={lp('/')}
          className="flex min-w-0 shrink items-center gap-2 rounded-lg transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 xl:max-w-[18rem] xl:shrink-0 2xl:max-w-[21rem]"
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
                heroGlass ? 'text-white' : 'text-ink'
              }`}
            >
              {companyInfo.name}
            </p>
            <p
              className={`truncate text-[10px] font-semibold sm:text-xs ${
                heroGlass ? 'text-accent-400' : 'text-brand-500'
              }`}
              title={slogan}
            >
              {sectionHint ? (
                <span className="inline-flex items-center gap-1.5">
                  <span className="hidden sm:inline opacity-70">{headerSlogan}</span>
                  <span className="hidden h-1 w-1 rounded-full bg-current opacity-40 sm:inline" />
                  <span className={heroGlass ? 'text-white/90' : 'text-brand-600'}>{sectionHint}</span>
                </span>
              ) : (
                headerSlogan
              )}
            </p>
          </div>
        </NavLink>

        {/* overflow-visible : les menus sections ne doivent pas être coupés */}
        <div className="relative z-20 hidden min-w-0 flex-1 justify-center overflow-visible xl:flex">
          <NavigationMenu
            items={navItems}
            className="flex-nowrap justify-center"
            tone={heroGlass ? 'dark' : 'light'}
            activeSectionId={isHome ? activeSection : null}
          />
        </div>

        <div className="hidden shrink-0 items-center gap-1.5 xl:flex 2xl:gap-2">
          <button
            onClick={toggleLanguage}
            className={`group flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 2xl:px-3 ${
              heroGlass
                ? 'border-white/25 bg-white/10 text-white hover:border-accent-400/50 hover:bg-white/15 focus-visible:ring-accent-400/40'
                : 'border-neutral-200 bg-white text-neutral-700 shadow-subtle hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600 focus-visible:ring-brand-500/30'
            }`}
            aria-label={language === 'fr' ? 'Switch to English' : 'Passer en français'}
          >
            <LanguageFlag language={language} className="h-3.5 w-[1.15rem]" />
            <span className="uppercase">{language}</span>
          </button>

          <NavLink
            to={lp('/contact')}
            className={`btn-premium inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 2xl:gap-2 2xl:px-5 2xl:py-2.5 2xl:text-sm ${
              heroGlass
                ? 'border border-accent-400/80 bg-transparent text-white shadow-[0_0_24px_-8px_rgba(253,192,2,0.55)] hover:border-accent-400 hover:bg-accent-400/10 focus-visible:ring-accent-400/40'
                : 'bg-brand-500 text-white shadow-md hover:bg-brand-400 hover:shadow-[0_12px_28px_-10px_rgba(0,113,252,0.65)] focus-visible:ring-brand-400/50'
            }`}
            aria-label={t('nav.startProject')}
          >
            <span>{language === 'fr' ? 'Commencer' : 'Get started'}</span>
            <ArrowRightIcon className={`h-4 w-4 ${heroGlass ? 'text-accent-400' : 'text-white'}`} />
          </NavLink>
        </div>

        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <button
            onClick={toggleLanguage}
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-2 text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 ${
              heroGlass
                ? 'border-white/25 bg-white/10 text-white focus-visible:ring-accent-400/40'
                : 'border-neutral-200 bg-white text-neutral-700 shadow-subtle focus-visible:ring-brand-500/30'
            }`}
            aria-label={language === 'fr' ? 'Switch to English' : 'Passer en français'}
          >
            <LanguageFlag language={language} className="h-3.5 w-[1.15rem]" />
            <span className="uppercase">{language}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`inline-flex items-center justify-center rounded-full border p-2 transition-all duration-200 focus:outline-none focus-visible:ring-2 ${
              heroGlass
                ? 'border-white/25 bg-white/10 text-white focus-visible:ring-accent-400/40'
                : 'border-neutral-200 bg-white text-neutral-700 shadow-subtle focus-visible:ring-brand-500/30'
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
        className={`overflow-hidden border-t border-neutral-200 bg-white transition-all duration-200 ease-in-out xl:hidden ${
          mobileMenuOpen
            ? 'max-h-screen opacity-100'
            : 'pointer-events-none max-h-0 opacity-0'
        }`}
        style={{ zIndex: 40 }}
      >
        <div className="mx-auto max-w-7xl px-4 py-4">
          <MobileNavigationMenu items={navItems} onClose={() => setMobileMenuOpen(false)} />
          <NavLink
            to={lp('/contact')}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-brand-400 focus:outline-none"
            onClick={() => setMobileMenuOpen(false)}
            aria-label={t('nav.startProject')}
          >
            {language === 'fr' ? 'Commencer' : 'Get started'}
            <ArrowRightIcon className="h-4 w-4 text-white" />
          </NavLink>
        </div>
      </div>
    </header>
  )
})

export default Header

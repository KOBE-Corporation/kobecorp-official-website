import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import type { NavItem } from '../../data/navigation'
import { HEADER_SCROLL_OFFSET } from '../../constants/layout'

interface NavigationMenuProps {
  items: NavItem[]
  className?: string
  /** Mode sombre (sur Hero) ou clair */
  tone?: 'light' | 'dark'
  /** Section visible sur la page d’accueil */
  activeSectionId?: string | null
}

export function NavigationMenu({
  items,
  className = '',
  tone = 'light',
  activeSectionId = null,
}: NavigationMenuProps) {
  const { t } = useLanguage()
  const location = useLocation()
  const navigate = useNavigate()
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

  // Note: Le scroll vers les sections est géré par ScrollToTop
  // On ne gère plus le scroll ici pour éviter les conflits

  // Fermer le dropdown en cliquant en dehors (après le cycle du clic d’ouverture)
  useEffect(() => {
    if (!openDropdown) return

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      const clickedInside = Object.values(dropdownRefs.current).some((el) =>
        el?.contains(target),
      )
      if (!clickedInside) setOpenDropdown(null)
    }

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenDropdown(null)
    }

    const timer = window.setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleKey)
    }, 0)

    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [openDropdown])

  const handleNavClick = (e: React.MouseEvent, path: string, anchor?: string) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Fermer le dropdown
    setOpenDropdown(null)
    
    if (anchor) {
      // Si on est déjà sur la page, scroll vers la section
      if (location.pathname === path) {
        setTimeout(() => {
          const element = document.getElementById(anchor)
          if (element) {
            const headerOffset = HEADER_SCROLL_OFFSET
              const elementPosition = element.getBoundingClientRect().top
              const offsetPosition = elementPosition + window.pageYOffset - headerOffset

            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth',
            })
            // Mettre à jour l'URL avec le hash
            window.history.replaceState(null, '', `${path}#${anchor}`)
          }
        }, 100)
      } else {
        // Sinon, naviguer avec le hash - le useEffect gérera le scroll
        navigate(`${path}#${anchor}`)
      }
    } else {
      // Si pas d'ancre, naviguer vers la page
      navigate(path)
    }
  }

  const handleMainNavClick = (e: React.MouseEvent, item: NavItem) => {
    e.preventDefault()
    e.stopPropagation()
    setOpenDropdown(null)
    navigate(item.path)
  }

  const handleToggleSections = (e: React.MouseEvent, item: NavItem) => {
    e.preventDefault()
    e.stopPropagation()
    setOpenDropdown(openDropdown === item.path ? null : item.path)
  }

  // Détecter si c'est un layout vertical (footer)
  const isVertical = className.includes('flex-col')
  const isDark = tone === 'dark'

  const idleText = isDark
    ? 'text-white/75 hover:bg-white/10 hover:text-white'
    : 'text-neutral-700 hover:bg-neutral-50 hover:text-brand-500'
  const activeText = isDark ? 'text-white font-semibold' : 'text-brand-500 font-semibold'
  const chevronIdle = isDark
    ? 'text-white/55 hover:bg-white/10 hover:text-white'
    : 'text-neutral-500 hover:bg-neutral-50 hover:text-brand-500'
  const underline = isDark ? 'bg-accent-400' : 'bg-brand-500'
  const dropdownPanel = isDark
    ? 'border-white/15 bg-[#0A1628]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] backdrop-blur-xl'
    : 'border-neutral-100 bg-white shadow-[0_20px_50px_-24px_rgba(15,23,42,0.35)]'
  const dropdownItemIdle = isDark
    ? 'text-white/70 hover:bg-white/10 hover:text-white focus-visible:bg-white/10'
    : 'text-neutral-600 hover:bg-neutral-50 hover:text-brand-600 focus-visible:bg-brand-50'
  const dropdownItemActive = isDark
    ? 'bg-brand-500/20 font-semibold text-accent-400'
    : 'bg-brand-50/80 font-semibold text-brand-600'

  const sectionMatchesItem = (item: NavItem) => {
    if (!activeSectionId || !item.sections) return false
    return item.sections.some((s) => s.anchor === activeSectionId)
  }

  return (
    <nav className={`flex items-center gap-1 ${className}`}>
      {items.map((item) => {
        const hasSections = item.sections && item.sections.length > 0
        const isOpen = openDropdown === item.path

        if (hasSections) {
          const isActive = location.pathname === item.path || sectionMatchesItem(item)
          return (
            <div
              key={item.path}
              ref={(el) => {
                dropdownRefs.current[item.path] = el
              }}
              className={`relative ${isVertical ? 'w-full' : ''}`}
            >
              <div className={`relative ${isVertical ? 'w-full' : 'inline-flex'} items-center`}>
                <button
                  onClick={(e) => handleMainNavClick(e, item)}
                  className={`relative ${isVertical ? 'flex-1 justify-start' : 'inline-flex'} flex items-center gap-0.5 ${isVertical ? 'rounded-lg px-3 py-2' : 'rounded-full px-2 py-1.5 whitespace-nowrap 2xl:gap-1 2xl:px-3 2xl:py-2'} text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 ${
                    isActive ? activeText : idleText
                  }`}
                  aria-label={item.label}
                >
                  {isActive && !isVertical && (
                    <span className={`absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full ${underline}`} />
                  )}
                  {isActive && isVertical && (
                    <span className={`absolute bottom-0 left-3 h-0.5 w-8 rounded-full ${underline}`} />
                  )}
                  {item.label}
                </button>
                <button
                  onClick={(e) => handleToggleSections(e, item)}
                  className={`rounded-full p-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 ${chevronIdle}`}
                  aria-label={`${item.label} - ${t('nav.showSections') || 'Show sections'}`}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                >
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {isOpen && (
                <div
                  className={`${isVertical ? 'relative mt-1 w-full' : 'absolute left-0 top-full z-[80] mt-2'} ${isVertical ? 'min-w-full' : 'min-w-[220px]'} overflow-hidden rounded-xl border animate-fadeInUp ${dropdownPanel}`}
                  role="menu"
                >
                  {isDark && (
                    <div
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(0,113,252,0.18),transparent_55%),radial-gradient(ellipse_at_100%_100%,rgba(253,192,2,0.08),transparent_50%)]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="relative py-2">
                    {item.sections?.map((section, index) => {
                      const currentHash = window.location.hash.replace('#', '')
                      const isSectionActive =
                        location.pathname === item.path &&
                        (currentHash === section.anchor || activeSectionId === section.anchor)

                      return (
                        <button
                          key={section.anchor}
                          type="button"
                          role="menuitem"
                          onClick={(e) => handleNavClick(e, item.path, section.anchor)}
                          className={`block w-full px-4 py-2.5 text-left text-sm transition-colors duration-200 focus:outline-none ${
                            isSectionActive ? dropdownItemActive : dropdownItemIdle
                          }`}
                          style={{
                            animation: `fadeInUp 0.28s ease-out ${index * 0.04}s both`,
                          }}
                          aria-label={`${item.label} - ${section.label}`}
                        >
                          {section.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )
        }

        const isActive = location.pathname === item.path
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`relative ${isVertical ? 'w-full text-left rounded-lg px-3 py-2' : 'rounded-full px-2 py-1.5 whitespace-nowrap 2xl:px-3 2xl:py-2'} text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-0 focus:border-0 ${
              isActive ? activeText : idleText
            }`}
            aria-label={item.label}
          >
            {item.label}
            {isActive && !isVertical && (
              <span className={`absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full ${underline}`} />
            )}
            {isActive && isVertical && (
              <span className={`absolute bottom-0 left-3 h-0.5 w-8 rounded-full ${underline}`} />
            )}
          </button>
        )
      })}
    </nav>
  )
}

import { useState, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import type { NavItem } from '../../data/navigation'
import { scrollToSection, scrollToTop } from '../../utils/scrollToSection'

const MENU_COLLAPSE_MS = 220

interface MobileNavigationMenuProps {
  items: NavItem[]
  onClose: () => void
  activeSectionId?: string | null
}

export function MobileNavigationMenu({ items, onClose, activeSectionId = null }: MobileNavigationMenuProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const [openItems, setOpenItems] = useState<string[]>([])
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

  const toggleItem = (path: string) => {
    setOpenItems((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]
    )
  }

  const goToPage = (path: string) => {
    onClose()
    if (location.pathname === path) {
      window.setTimeout(() => scrollToTop(), MENU_COLLAPSE_MS)
      return
    }
    navigate(path)
  }

  const handleNavClick = (path: string, anchor?: string) => {
    // Fermer le menu immédiatement pour une meilleure UX
    onClose()
    
    if (anchor) {
      if (location.pathname === path) {
        // Attendre la fermeture du menu : sa hauteur décale le contenu sous un header sticky
        window.setTimeout(() => scrollToSection(anchor), MENU_COLLAPSE_MS)
      } else {
        // Sinon, naviguer puis scroll après chargement
        navigate(`${path}#${anchor}`)
        // Le ScrollToTop et NavigationContext géreront le scroll
      }
    } else {
      // Si pas d'ancre, naviguer vers la page
      navigate(path)
    }
  }

  return (
    <nav className="space-y-1">
      {items.map((item) => {
        const hasSections = item.sections && item.sections.length > 0
        const isOpen = openItems.includes(item.path)
        const isActive = location.pathname === item.path

        return (
          <div key={item.path}>
            {hasSections ? (
              <>
                <div className="flex w-full items-center gap-1">
                  <button
                    onClick={() => goToPage(item.path)}
                    className={`relative flex flex-1 items-center rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 ${
                      isActive
                        ? 'text-brand-500 font-semibold'
                        : 'bg-transparent text-neutral-700 hover:bg-neutral-50 hover:text-brand-500'
                    }`}
                    aria-label={item.label}
                  >
                    {isActive && (
                      <span className="absolute bottom-0 left-4 h-0.5 w-8 rounded-full bg-brand-500" />
                    )}
                    <span>{item.label}</span>
                  </button>
                  <button
                    onClick={() => toggleItem(item.path)}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-brand-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
                    aria-label={`${item.label} - ${isOpen ? 'Close' : 'Open'} sections`}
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
                <div
                  ref={(el) => {
                    sectionRefs.current[item.path] = el
                  }}
                  className={`ml-4 overflow-hidden border-l-2 border-neutral-200 pl-4 transition-all duration-200 ease-in-out ${
                    isOpen ? 'max-h-[500px] opacity-100 mt-1' : 'max-h-0 opacity-0 mt-0'
                  }`}
                  style={{
                    willChange: 'max-height, opacity',
                  }}
                >
                  <div className="space-y-1">
                    {item.sections?.map((section, index) => {
                      const isSectionActive =
                        isActive &&
                        (activeSectionId
                          ? activeSectionId === section.anchor
                          : window.location.hash.replace('#', '') === section.anchor)
                      
                      return (
                        <button
                          key={section.anchor}
                          onClick={() => handleNavClick(item.path, section.anchor)}
                          className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors duration-150 focus:outline-none focus:ring-0 focus:border-0 ${
                            isSectionActive
                              ? 'text-brand-500 font-semibold'
                              : 'text-neutral-600 hover:bg-neutral-50 hover:text-brand-500'
                          }`}
                          style={{
                            animation: isOpen ? `slideInLeft 0.2s ease-out ${index * 0.03}s both` : 'none',
                            willChange: isOpen ? 'transform, opacity' : 'auto',
                          }}
                          aria-label={`${item.label} - ${section.label}`}
                        >
                          {section.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </>
            ) : (
              <button
                onClick={() => goToPage(item.path)}
                className={`relative block w-full rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-0 focus:border-0 ${
                  isActive
                    ? 'text-brand-500 font-semibold'
                    : 'bg-transparent text-neutral-700 hover:bg-neutral-50 hover:text-brand-500'
                }`}
                aria-label={item.label}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-4 h-0.5 w-8 rounded-full bg-brand-500" />
                )}
              </button>
            )}
          </div>
        )
      })}
    </nav>
  )
}

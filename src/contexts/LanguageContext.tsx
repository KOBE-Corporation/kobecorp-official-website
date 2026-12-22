import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { Language } from '../utils/i18n'
import { getTranslation } from '../utils/i18n'
import {
  getLocaleFromPath,
  getPreferredLocale,
  isSupportedLocale,
  switchLocaleInPath,
} from '../utils/locale'
import { canUsePreferenceStorage, LANGUAGE_STORAGE_KEY } from '../utils/cookieStorage'
import { useCookies } from './CookieContext'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (path: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

function persistLanguage(lang: Language) {
  if (!canUsePreferenceStorage()) return
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang)
  } catch {
    // ignore
  }
}

function getInitialLanguage(): Language {
  if (typeof window !== 'undefined') {
    const fromUrl = getLocaleFromPath(window.location.pathname)
    if (fromUrl) return fromUrl
  }
  return getPreferredLocale()
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { hasConsented, preferences } = useCookies()
  const [fallbackLanguage, setFallbackLanguage] = useState<Language>(getInitialLanguage)

  const fromUrl = getLocaleFromPath(location.pathname)
  const language: Language = fromUrl ?? fallbackLanguage

  // Synchronise <html lang="..."> et persiste uniquement si la catégorie « Préférences » est acceptée
  useEffect(() => {
    document.documentElement.lang = language
    if (hasConsented && preferences.preferences) {
      persistLanguage(language)
    }
  }, [language, hasConsented, preferences.preferences])

  const setLanguage = (lang: Language) => {
    if (!isSupportedLocale(lang) || lang === language) return

    setFallbackLanguage(lang)
    persistLanguage(lang)
    document.documentElement.lang = lang

    const currentLocale = getLocaleFromPath(location.pathname)
    if (currentLocale) {
      navigate(
        switchLocaleInPath(location.pathname, lang, location.search, location.hash),
        { replace: false },
      )
    }
  }

  const t = (path: string) => getTranslation(language, path)

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

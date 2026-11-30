import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export type CookiePreferences = {
  necessary: boolean
  preferences: boolean
  analytics: boolean
  marketing: boolean
}

interface CookieContextType {
  preferences: CookiePreferences
  hasConsented: boolean
  showBanner: boolean
  settingsMode: boolean
  acceptAll: () => void
  rejectAll: () => void
  savePreferences: (prefs: CookiePreferences) => void
  openSettings: () => void
  closeSettings: () => void
}

const CookieContext = createContext<CookieContextType | undefined>(undefined)

const COOKIE_CONSENT_KEY = 'kobe-cookie-consent'
const COOKIE_PREFERENCES_KEY = 'kobe-cookie-preferences'

export const defaultCookiePreferences: CookiePreferences = {
  necessary: true,
  preferences: false,
  analytics: false,
  marketing: false,
}

function readStoredPreferences(): CookiePreferences | null {
  try {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY)
    const savedPrefs = localStorage.getItem(COOKIE_PREFERENCES_KEY)
    if (consent !== 'true' || !savedPrefs) return null
    const prefs = JSON.parse(savedPrefs) as CookiePreferences
    return { ...defaultCookiePreferences, ...prefs, necessary: true }
  } catch {
    return null
  }
}

export function CookieProvider({ children }: { children: ReactNode }) {
  const [hasConsented, setHasConsented] = useState(false)
  const [showBanner, setShowBanner] = useState(false)
  const [settingsMode, setSettingsMode] = useState(false)
  const [preferences, setPreferences] = useState<CookiePreferences>(defaultCookiePreferences)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const stored = readStoredPreferences()
    if (stored) {
      setPreferences(stored)
      setHasConsented(true)
      setShowBanner(false)
    } else {
      setShowBanner(true)
    }
    setReady(true)
  }, [])

  const savePreferences = useCallback((prefs: CookiePreferences) => {
    const finalPrefs = { ...prefs, necessary: true }
    setPreferences(finalPrefs)
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, 'true')
      localStorage.setItem(COOKIE_PREFERENCES_KEY, JSON.stringify(finalPrefs))
    } catch {
      // stockage indisponible (mode privé strict, etc.)
    }
    setHasConsented(true)
    setShowBanner(false)
    setSettingsMode(false)
  }, [])

  const acceptAll = useCallback(() => {
    savePreferences({
      necessary: true,
      preferences: true,
      analytics: true,
      marketing: true,
    })
  }, [savePreferences])

  const rejectAll = useCallback(() => {
    savePreferences(defaultCookiePreferences)
  }, [savePreferences])

  const openSettings = useCallback(() => {
    setSettingsMode(true)
    setShowBanner(true)
  }, [])

  const closeSettings = useCallback(() => {
    if (!hasConsented) {
      // Première visite : fermer = essentiels seulement (choix explicite)
      savePreferences(defaultCookiePreferences)
      return
    }
    setShowBanner(false)
    setSettingsMode(false)
  }, [hasConsented, savePreferences])

  if (!ready) {
    return <>{children}</>
  }

  return (
    <CookieContext.Provider
      value={{
        preferences,
        hasConsented,
        showBanner,
        settingsMode,
        acceptAll,
        rejectAll,
        savePreferences,
        openSettings,
        closeSettings,
      }}
    >
      {children}
    </CookieContext.Provider>
  )
}

export function useCookies() {
  const context = useContext(CookieContext)
  if (context === undefined) {
    throw new Error('useCookies must be used within a CookieProvider')
  }
  return context
}

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { onBootSplashDone } from '../utils/bootSplash'
import {
  CONSENT_STORAGE_KEY,
  defaultCookiePreferences,
  isAutomatedOrPrerenderEnvironment,
  readStoredConsent,
  writeStoredConsent,
} from '../utils/cookieStorage'
import type { CookiePreferences } from '../utils/cookieStorage'

export type { CookiePreferences }
// eslint-disable-next-line react-refresh/only-export-components
export { defaultCookiePreferences }

interface CookieContextType {
  preferences: CookiePreferences
  hasConsented: boolean
  consentUpdatedAt: string | null
  showBanner: boolean
  settingsMode: boolean
  acceptAll: () => void
  rejectAll: () => void
  savePreferences: (prefs: CookiePreferences) => void
  allowCategory: (key: Exclude<keyof CookiePreferences, 'necessary'>) => void
  openSettings: () => void
  closeSettings: () => void
}

const CookieContext = createContext<CookieContextType | undefined>(undefined)

function getInitialConsentSnapshot() {
  const record = readStoredConsent()
  if (record) {
    return {
      preferences: record.preferences,
      hasConsented: true,
      consentUpdatedAt: record.updatedAt,
    }
  }
  return {
    preferences: defaultCookiePreferences,
    hasConsented: false,
    consentUpdatedAt: null as string | null,
  }
}

export function CookieProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(getInitialConsentSnapshot)
  const [hasConsented, setHasConsented] = useState(initial.hasConsented)
  const [consentUpdatedAt, setConsentUpdatedAt] = useState<string | null>(initial.consentUpdatedAt)
  const [preferences, setPreferences] = useState<CookiePreferences>(initial.preferences)
  // Toujours false au montage initial : évite tout flash pendant le boot-splash ou le prerender statique
  const [showBanner, setShowBanner] = useState(false)
  const [settingsMode, setSettingsMode] = useState(false)

  // Affichage différé uniquement si aucun consentement valide n'existe et après la sortie du boot-splash
  useEffect(() => {
    if (hasConsented || isAutomatedOrPrerenderEnvironment()) {
      return
    }

    let timer: number | undefined
    const unsubscribe = onBootSplashDone(() => {
      timer = window.setTimeout(() => {
        // Re-vérifier au cas où un autre onglet ou une action a déjà enregistré un choix
        const latest = readStoredConsent()
        if (latest) {
          setPreferences(latest.preferences)
          setHasConsented(true)
          setConsentUpdatedAt(latest.updatedAt)
          return
        }
        setShowBanner(true)
      }, 450)
    })

    return () => {
      unsubscribe()
      if (timer !== undefined) {
        window.clearTimeout(timer)
      }
    }
  }, [hasConsented])

  // Synchronisation temps réel entre plusieurs onglets ouverts
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== CONSENT_STORAGE_KEY) return
      const latest = readStoredConsent()
      if (latest) {
        setPreferences(latest.preferences)
        setHasConsented(true)
        setConsentUpdatedAt(latest.updatedAt)
        setShowBanner(false)
        setSettingsMode(false)
      } else {
        setPreferences(defaultCookiePreferences)
        setHasConsented(false)
        setConsentUpdatedAt(null)
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const savePreferences = useCallback((prefs: CookiePreferences) => {
    const record = writeStoredConsent(prefs)
    setPreferences(record.preferences)
    setHasConsented(true)
    setConsentUpdatedAt(record.updatedAt)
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

  const allowCategory = useCallback(
    (key: Exclude<keyof CookiePreferences, 'necessary'>) => {
      const current = readStoredConsent()?.preferences ?? preferences
      savePreferences({
        ...current,
        necessary: true,
        [key]: true,
      })
    },
    [preferences, savePreferences],
  )

  const openSettings = useCallback(() => {
    setSettingsMode(true)
    setShowBanner(true)
  }, [])

  const closeSettings = useCallback(() => {
    if (!hasConsented) {
      // Première visite : fermer équivaut à « Continuer sans accepter » (essentiels uniquement)
      savePreferences(defaultCookiePreferences)
      return
    }
    setShowBanner(false)
    setSettingsMode(false)
  }, [hasConsented, savePreferences])

  return (
    <CookieContext.Provider
      value={{
        preferences,
        hasConsented,
        consentUpdatedAt,
        showBanner,
        settingsMode,
        acceptAll,
        rejectAll,
        savePreferences,
        allowCategory,
        openSettings,
        closeSettings,
      }}
    >
      {children}
    </CookieContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCookies() {
  const context = useContext(CookieContext)
  if (context === undefined) {
    throw new Error('useCookies must be used within a CookieProvider')
  }
  return context
}

import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useCookies } from '../contexts/CookieContext'
import type { CookiePreferences } from '../contexts/CookieContext'
import { enforceConsentCleanup, getBrowserPrivacySignals } from '../utils/cookieStorage'
import { getLocaleFromPath } from '../utils/locale'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    [key: `ga-disable-${string}`]: boolean | undefined
  }
}

const GA_SCRIPT_ID = 'kobe-ga4-script'
const VALID_GA4_ID_PATTERN = /^G-[A-Z0-9]{4,20}$/i

const SENSITIVE_QUERY_KEYS = new Set([
  'email',
  'e-mail',
  'mail',
  'phone',
  'tel',
  'mobile',
  'name',
  'nom',
  'prenom',
  'firstname',
  'lastname',
  'token',
  'access_token',
  'id_token',
  'code',
  'key',
  'secret',
  'password',
  'pwd',
  'message',
])

function getValidMeasurementId(): string | undefined {
  const raw = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()
  if (!raw || !VALID_GA4_ID_PATTERN.test(raw)) return undefined
  return raw
}

function buildSanitizedPagePath(pathname: string, search: string): string {
  if (!search) return pathname
  try {
    const params = new URLSearchParams(search)
    for (const key of Array.from(params.keys())) {
      if (SENSITIVE_QUERY_KEYS.has(key.toLowerCase())) {
        params.delete(key)
      }
    }
    const clean = params.toString()
    return clean ? `${pathname}?${clean}` : pathname
  } catch {
    return pathname
  }
}

function ensureGtagWithDefaultConsent() {
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args)
    }
    // Google Consent Mode v2 : tout refusé par défaut avant décision explicite
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      functionality_storage: 'denied',
      personalization_storage: 'denied',
      security_storage: 'granted',
      wait_for_update: 500,
    })
  }
}

function buildConsentPayload(prefs: CookiePreferences) {
  const { gpc } = getBrowserPrivacySignals()
  const allowAds = Boolean(prefs.marketing && !gpc)
  return {
    analytics_storage: prefs.analytics ? 'granted' : 'denied',
    ad_storage: prefs.marketing ? 'granted' : 'denied',
    ad_user_data: allowAds ? 'granted' : 'denied',
    ad_personalization: allowAds ? 'granted' : 'denied',
    functionality_storage: prefs.preferences ? 'granted' : 'denied',
    personalization_storage: prefs.preferences ? 'granted' : 'denied',
    security_storage: 'granted',
  } as const
}

function loadGoogleAnalytics(measurementId: string, prefs: CookiePreferences) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return

  window[`ga-disable-${measurementId}`] = false
  ensureGtagWithDefaultConsent()
  window.gtag?.('consent', 'update', buildConsentPayload(prefs))

  if (document.getElementById(GA_SCRIPT_ID)) return

  const { gpc } = getBrowserPrivacySignals()
  const allowSignals = Boolean(prefs.marketing && !gpc)
  const cookieFlags =
    window.location.protocol === 'https:' ? 'SameSite=Lax;Secure' : 'SameSite=Lax'

  window.gtag?.('js', new Date())
  window.gtag?.('config', measurementId, {
    anonymize_ip: true,
    send_page_view: false,
    allow_google_signals: allowSignals,
    allow_ad_personalization_signals: allowSignals,
    cookie_flags: cookieFlags,
  })

  const script = document.createElement('script')
  script.id = GA_SCRIPT_ID
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  script.referrerPolicy = 'strict-origin-when-cross-origin'
  document.head.appendChild(script)
}

function disableAndPurgeGoogleAnalytics(measurementId: string | undefined, prefs: CookiePreferences) {
  if (typeof window === 'undefined') return

  if (measurementId) {
    window[`ga-disable-${measurementId}`] = true
  }

  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', buildConsentPayload(prefs))
  }

  if (typeof document !== 'undefined') {
    const existingScript = document.getElementById(GA_SCRIPT_ID)
    if (existingScript) {
      existingScript.remove()
    }
  }

  enforceConsentCleanup(prefs)
}

/**
 * Gère le chargement et la révocation des traceurs d'audience (GA4 + Consent Mode v2) :
 * - Aucun script externe chargé sans consentement explicite `analytics === true`
 * - Révocation immédiate (`ga-disable-*` + retrait du script + purge des cookies `_ga*`) si refusé
 * - Filtrage des paramètres d'URL pouvant contenir des données personnelles
 */
export function AnalyticsConsent() {
  const { preferences, hasConsented } = useCookies()
  const location = useLocation()
  const measurementId = getValidMeasurementId()
  const loadedRef = useRef(false)
  const lastTrackedPathRef = useRef<string | null>(null)

  useEffect(() => {
    if (!hasConsented || !preferences.analytics || !measurementId) {
      if (loadedRef.current || (typeof document !== 'undefined' && document.getElementById(GA_SCRIPT_ID))) {
        disableAndPurgeGoogleAnalytics(measurementId, preferences)
        loadedRef.current = false
        lastTrackedPathRef.current = null
      } else if (hasConsented) {
        enforceConsentCleanup(preferences)
      }
      return
    }

    loadGoogleAnalytics(measurementId, preferences)
    loadedRef.current = true
  }, [
    hasConsented,
    preferences,
    preferences.analytics,
    preferences.marketing,
    preferences.preferences,
    measurementId,
  ])

  useEffect(() => {
    if (!hasConsented || !preferences.analytics || !measurementId) return
    if (!loadedRef.current && !document.getElementById(GA_SCRIPT_ID)) return
    if (typeof window.gtag !== 'function') return

    // Ignorer les routes transitoires de redirection sans préfixe de langue (ex. `/` → `/en`)
    if (!getLocaleFromPath(location.pathname)) return

    const sanitizedPath = buildSanitizedPagePath(location.pathname, location.search)
    if (lastTrackedPathRef.current === sanitizedPath) return
    lastTrackedPathRef.current = sanitizedPath

    window.gtag('event', 'page_view', {
      page_path: sanitizedPath,
      page_title: document.title,
    })
  }, [location.pathname, location.search, hasConsented, preferences.analytics, measurementId])

  return null
}

export default AnalyticsConsent

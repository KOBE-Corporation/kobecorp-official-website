import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useCookies } from '../contexts/CookieContext'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const GA_SCRIPT_ID = 'kobe-ga4-script'

function getMeasurementId(): string | undefined {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()
  return id || undefined
}

function ensureGtagStub() {
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args)
    }
  }
}

function loadGoogleAnalytics(measurementId: string) {
  if (typeof document === 'undefined') return
  if (document.getElementById(GA_SCRIPT_ID)) return

  ensureGtagStub()
  window.gtag?.('js', new Date())
  window.gtag?.('config', measurementId, {
    anonymize_ip: true,
    send_page_view: false,
  })

  const script = document.createElement('script')
  script.id = GA_SCRIPT_ID
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  document.head.appendChild(script)
}

/**
 * Charge GA4 uniquement si :
 * - consentement cookies donné avec analytics = true
 * - VITE_GA_MEASUREMENT_ID renseigné
 */
export function AnalyticsConsent() {
  const { preferences, hasConsented } = useCookies()
  const location = useLocation()
  const measurementId = getMeasurementId()
  const loadedRef = useRef(false)

  useEffect(() => {
    if (!hasConsented || !preferences.analytics || !measurementId) {
      return
    }
    loadGoogleAnalytics(measurementId)
    loadedRef.current = true
  }, [hasConsented, preferences.analytics, measurementId])

  useEffect(() => {
    if (!hasConsented || !preferences.analytics || !measurementId) return
    if (!loadedRef.current && !document.getElementById(GA_SCRIPT_ID)) return
    if (typeof window.gtag !== 'function') return

    window.gtag('event', 'page_view', {
      page_path: location.pathname + location.search + location.hash,
      page_title: document.title,
    })
  }, [location, hasConsented, preferences.analytics, measurementId])

  return null
}

export default AnalyticsConsent

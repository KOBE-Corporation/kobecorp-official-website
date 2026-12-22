export type CookiePreferences = {
  necessary: boolean
  preferences: boolean
  analytics: boolean
  marketing: boolean
}

export type StoredConsentRecord = {
  version: number
  updatedAt: string
  expiresAt: number
  preferences: CookiePreferences
}

declare global {
  interface Navigator {
    globalPrivacyControl?: boolean
  }
  interface Window {
    __KOBE_PRERENDER__?: boolean
  }
}

/** Version du schéma de consentement : incrémenter si les finalités changent. */
export const CONSENT_SCHEMA_VERSION = 2

/** Validité du consentement : 180 jours (~6 mois, recommandation CNIL / RGPD). */
export const CONSENT_TTL_MS = 180 * 24 * 60 * 60 * 1000
const CONSENT_TTL_SECONDS = Math.floor(CONSENT_TTL_MS / 1000)

export const CONSENT_STORAGE_KEY = 'kobe-cookie-consent-v2'
export const CONSENT_COOKIE_NAME = 'kobe_consent'
export const LANGUAGE_STORAGE_KEY = 'kobe-language'

const LEGACY_STORAGE_KEYS = ['kobe-cookie-consent', 'kobe-cookie-preferences'] as const

/** Préfixes de cookies analytiques connus à purger en cas de refus / retrait. */
const ANALYTICS_COOKIE_PREFIXES = ['_ga', '_gid', '_gat', '_hj', '_clck', '_clsk', 'plausible']

/** Préfixes de cookies marketing / publicitaires connus à purger en cas de refus / retrait. */
const MARKETING_COOKIE_PREFIXES = ['_gcl', '_fbp', '_fbc', '_uet', '_ttp', 'IDE', 'test_cookie']

export const defaultCookiePreferences: CookiePreferences = {
  necessary: true,
  preferences: false,
  analytics: false,
  marketing: false,
}

export function sanitizePreferences(input: unknown): CookiePreferences | null {
  if (!input || typeof input !== 'object') return null
  const raw = input as Record<string, unknown>
  if (
    typeof raw.preferences !== 'boolean' ||
    typeof raw.analytics !== 'boolean' ||
    typeof raw.marketing !== 'boolean'
  ) {
    return null
  }
  return {
    necessary: true,
    preferences: raw.preferences,
    analytics: raw.analytics,
    marketing: raw.marketing,
  }
}

function parseConsentRecord(rawJson: string | null): StoredConsentRecord | null {
  if (!rawJson) return null
  try {
    const parsed = JSON.parse(rawJson) as Record<string, unknown>
    if (!parsed || typeof parsed !== 'object') return null
    if (parsed.version !== CONSENT_SCHEMA_VERSION) return null
    if (typeof parsed.updatedAt !== 'string' || Number.isNaN(Date.parse(parsed.updatedAt))) {
      return null
    }
    if (typeof parsed.expiresAt !== 'number' || !Number.isFinite(parsed.expiresAt)) {
      return null
    }
    if (Date.now() >= parsed.expiresAt) {
      return null
    }
    const preferences = sanitizePreferences(parsed.preferences)
    if (!preferences) return null

    return {
      version: CONSENT_SCHEMA_VERSION,
      updatedAt: parsed.updatedAt,
      expiresAt: parsed.expiresAt,
      preferences,
    }
  } catch {
    return null
  }
}

function getSharedRootDomain(hostname: string): string | null {
  const lower = hostname.toLowerCase()
  if (lower === 'kobecorporation.com' || lower.endsWith('.kobecorporation.com')) {
    return '.kobecorporation.com'
  }
  return null
}

function readFirstPartyCookie(name: string): string | null {
  if (typeof document === 'undefined') return null
  const prefix = `${name}=`
  const parts = document.cookie ? document.cookie.split('; ') : []
  for (const part of parts) {
    if (part.startsWith(prefix)) {
      try {
        return decodeURIComponent(part.slice(prefix.length))
      } catch {
        return null
      }
    }
  }
  return null
}

function writeFirstPartyCookie(name: string, value: string, maxAgeSeconds: number) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return
  const encoded = encodeURIComponent(value)
  const secureFlag = window.location.protocol === 'https:' ? '; Secure' : ''
  const sharedDomain = getSharedRootDomain(window.location.hostname)
  const domainFlag = sharedDomain ? `; Domain=${sharedDomain}` : ''
  document.cookie = `${name}=${encoded}; Max-Age=${maxAgeSeconds}; Path=/; SameSite=Lax${domainFlag}${secureFlag}`
}

function deleteCookieEverywhere(name: string) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return
  const hostname = window.location.hostname
  const domains = new Set<string>(['', hostname, `.${hostname}`])
  const shared = getSharedRootDomain(hostname)
  if (shared) domains.add(shared)

  const paths = new Set<string>(['/', window.location.pathname || '/'])
  const secureVariants = window.location.protocol === 'https:' ? ['', '; Secure'] : ['']

  for (const domain of domains) {
    const domainAttr = domain ? `; Domain=${domain}` : ''
    for (const path of paths) {
      for (const secureAttr of secureVariants) {
        document.cookie = `${name}=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=${path}; SameSite=Lax${domainAttr}${secureAttr}`
      }
    }
  }
}

function purgeCookiesByPrefixes(prefixes: readonly string[]) {
  if (typeof document === 'undefined' || !document.cookie) return
  const entries = document.cookie.split('; ')
  for (const entry of entries) {
    const eqIndex = entry.indexOf('=')
    const cookieName = (eqIndex === -1 ? entry : entry.slice(0, eqIndex)).trim()
    if (!cookieName) continue
    const matches = prefixes.some(
      (prefix) => cookieName === prefix || cookieName.startsWith(`${prefix}_`) || cookieName.startsWith(prefix),
    )
    if (matches) {
      deleteCookieEverywhere(cookieName)
    }
  }
}

function removeLegacyStorageKeys() {
  if (typeof window === 'undefined') return
  for (const key of LEGACY_STORAGE_KEYS) {
    try {
      localStorage.removeItem(key)
    } catch {
      // ignore
    }
  }
}

/**
 * Applique immédiatement le nettoyage des données locales et cookies tiers
 * selon les préférences de l'utilisateur.
 */
export function enforceConsentCleanup(prefs: CookiePreferences) {
  if (typeof window === 'undefined') return
  removeLegacyStorageKeys()

  if (!prefs.preferences) {
    try {
      localStorage.removeItem(LANGUAGE_STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  if (!prefs.analytics) {
    purgeCookiesByPrefixes(ANALYTICS_COOKIE_PREFIXES)
  }

  if (!prefs.marketing) {
    purgeCookiesByPrefixes(MARKETING_COOKIE_PREFIXES)
  }
}

/**
 * Lit l'enregistrement de consentement valide (localStorage puis fallback cookie 1st-party).
 * Purge automatiquement tout enregistrement expiré ou corrompu.
 */
export function readStoredConsent(): StoredConsentRecord | null {
  if (typeof window === 'undefined') return null

  let rawLocal: string | null = null
  try {
    rawLocal = localStorage.getItem(CONSENT_STORAGE_KEY)
  } catch {
    rawLocal = null
  }

  const fromLocal = parseConsentRecord(rawLocal)
  const rawCookie = readFirstPartyCookie(CONSENT_COOKIE_NAME)
  const fromCookie = parseConsentRecord(rawCookie)

  // Le cookie est partagé entre les sous-domaines KOBE : un choix plus récent fait sur un autre site l'emporte.
  const cookieIsNewer =
    fromLocal && fromCookie && Date.parse(fromCookie.updatedAt) > Date.parse(fromLocal.updatedAt)

  if (fromLocal && !cookieIsNewer) {
    removeLegacyStorageKeys()
    return fromLocal
  }

  if (rawLocal !== null && !fromLocal) {
    try {
      localStorage.removeItem(CONSENT_STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  if (fromCookie) {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(fromCookie))
    } catch {
      // ignore
    }
    removeLegacyStorageKeys()
    return fromCookie
  }

  if (rawCookie !== null) {
    deleteCookieEverywhere(CONSENT_COOKIE_NAME)
  }

  // Si aucun consentement valide n'est actif, s'assurer qu'aucune préférence non autorisée ne traîne
  enforceConsentCleanup(defaultCookiePreferences)
  return null
}

/**
 * Enregistre le consentement utilisateur (durée 180 jours) et nettoie les catégories refusées.
 */
export function writeStoredConsent(prefs: CookiePreferences): StoredConsentRecord {
  const now = Date.now()
  const cleanPrefs: CookiePreferences = {
    necessary: true,
    preferences: Boolean(prefs.preferences),
    analytics: Boolean(prefs.analytics),
    marketing: Boolean(prefs.marketing),
  }

  const record: StoredConsentRecord = {
    version: CONSENT_SCHEMA_VERSION,
    updatedAt: new Date(now).toISOString(),
    expiresAt: now + CONSENT_TTL_MS,
    preferences: cleanPrefs,
  }

  const serialized = JSON.stringify(record)

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, serialized)
    } catch {
      // stockage local indisponible (mode navigation privée strict)
    }
    writeFirstPartyCookie(CONSENT_COOKIE_NAME, serialized, CONSENT_TTL_SECONDS)
    enforceConsentCleanup(cleanPrefs)
  }

  return record
}

/** Indique si la catégorie « Préférences » est explicitement autorisée et valide. */
export function canUsePreferenceStorage(): boolean {
  const record = readStoredConsent()
  return Boolean(record?.preferences.preferences)
}

/** Détecte les signaux de confidentialité du navigateur (Global Privacy Control / Do Not Track). */
export function getBrowserPrivacySignals(): { gpc: boolean; dnt: boolean } {
  if (typeof navigator === 'undefined') {
    return { gpc: false, dnt: false }
  }
  const gpc = navigator.globalPrivacyControl === true
  const dnt = navigator.doNotTrack === '1' || navigator.doNotTrack === 'yes'
  return { gpc, dnt }
}

/**
 * Détermine si l'environnement courant ne doit PAS afficher automatiquement la bannière
 * (rendu statique de build `prerender.mjs`, robots d'indexation SEO).
 */
export function isAutomatedOrPrerenderEnvironment(): boolean {
  if (typeof window === 'undefined') return true
  if (window.__KOBE_PRERENDER__ === true) return true
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : ''
  return /googlebot|bingbot|yandexbot|duckduckbot|baiduspider|slurp|facebookexternalhit|twitterbot|linkedinbot|applebot|semrushbot|ahrefsbot|chrome-lighthouse|pagespeed/i.test(
    ua,
  )
}

import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import { BeeLoader } from '../components/BeeLoader'
import { useLanguage } from '../contexts/LanguageContext'
import { hideBootSplash } from '../utils/bootSplash'
import { getPreferredLocale, isSupportedLocale } from '../utils/locale'

export function LocaleGuard({ children }: { children: ReactNode }) {
  const { lang } = useParams<{ lang: string }>()
  const location = useLocation()

  if (!isSupportedLocale(lang)) {
    const preferred = getPreferredLocale()
    const rest = location.pathname.replace(/^\/[^/]+/, '') || ''
    return <Navigate to={`/${preferred}${rest}${location.search}${location.hash}`} replace />
  }

  return <>{children}</>
}

export function RootRedirect() {
  return <Navigate to={`/${getPreferredLocale()}`} replace />
}

export function HomeLangRedirect() {
  const { lang } = useParams<{ lang: string }>()
  return <Navigate to={`/${lang || getPreferredLocale()}`} replace />
}

/** Monté uniquement quand le contenu suspendu est prêt (frère de <Routes> dans le même Suspense). */
export function BootSplashDismiss() {
  useEffect(() => {
    hideBootSplash()
  }, [])
  return null
}

export function RouteSuspenseFallback() {
  const { language } = useLanguage()
  return (
    <div className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center bg-gradient-to-b from-white/55 via-white/35 to-white/55 backdrop-blur-[1px]">
      <div className="rounded-3xl border border-white/70 bg-white/85 px-6 py-5 shadow-soft">
        <BeeLoader size="sm" label={language === 'fr' ? 'Chargement…' : 'Loading…'} />
      </div>
    </div>
  )
}

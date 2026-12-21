import { Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import type { ReactNode } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/ScrollToTop'
import CookieConsent from './components/CookieConsent'
import AnalyticsConsent from './components/AnalyticsConsent'
import { PageLoader } from './components/PageLoader'
import { BeeLoader } from './components/BeeLoader'
import { BackToTop } from './components/navigation/BackToTop'
import { LoaderPreviewFab } from './components/dev/LoaderPreviewFab'
import { useNavigation } from './contexts/NavigationContext'
import { useLanguage } from './contexts/LanguageContext'
import { hideBootSplash } from './utils/bootSplash'
import { getPreferredLocale, isSupportedLocale, localizePath } from './utils/locale'
import { LOCALIZED_PAGE_SEGMENTS } from './config/localizedRoutes'
import type { LocalizedPageSegment } from './config/localizedRoutes'

const Home = lazy(() => import('./pages/Home'))
const Services = lazy(() => import('./pages/Services'))
const Programmes = lazy(() => import('./pages/Programmes'))
const About = lazy(() => import('./pages/About'))
const Portfolio = lazy(() => import('./pages/Portfolio'))
const Contact = lazy(() => import('./pages/Contact'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Legal = lazy(() => import('./pages/Legal'))
const Terms = lazy(() => import('./pages/Terms'))
const NotFound = lazy(() => import('./pages/NotFound'))

const pageElements: Record<LocalizedPageSegment, ReactNode> = {
  services: <Services />,
  programmes: <Programmes />,
  about: <About />,
  portfolio: <Portfolio />,
  contact: <Contact />,
  privacy: <Privacy />,
  legal: <Legal />,
  terms: <Terms />,
}

function LocaleGuard({ children }: { children: ReactNode }) {
  const { lang } = useParams<{ lang: string }>()
  const location = useLocation()

  if (!isSupportedLocale(lang)) {
    const preferred = getPreferredLocale()
    const rest = location.pathname.replace(/^\/[^/]+/, '') || ''
    return <Navigate to={`/${preferred}${rest}${location.search}${location.hash}`} replace />
  }

  return <>{children}</>
}

function RootRedirect() {
  return <Navigate to={`/${getPreferredLocale()}`} replace />
}

function LegacyRedirect({ path }: { path: string }) {
  const location = useLocation()
  return (
    <Navigate
      to={`${localizePath(path, getPreferredLocale())}${location.search}${location.hash}`}
      replace
    />
  )
}

function HomeLangRedirect() {
  const { lang } = useParams<{ lang: string }>()
  return <Navigate to={`/${lang || getPreferredLocale()}`} replace />
}

const localizedPages: Array<{ path: LocalizedPageSegment; element: ReactNode }> =
  LOCALIZED_PAGE_SEGMENTS.map((path) => ({
    path,
    element: pageElements[path],
  }))

const legacyPaths = [
  '/home',
  ...LOCALIZED_PAGE_SEGMENTS.map((segment) => `/${segment}`),
]

/** Monté uniquement quand le contenu suspendu est prêt (frère de <Routes> dans le même Suspense). */
function BootSplashDismiss() {
  useEffect(() => {
    hideBootSplash()
  }, [])
  return null
}

function AppContent() {
  const { isNavigating } = useNavigation()
  const { language } = useLanguage()

  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string }
      deviceMemory?: number
    }

    const cpuCores = nav.hardwareConcurrency ?? 8
    const ramGb = nav.deviceMemory ?? 8
    const saveData = nav.connection?.saveData === true
    const networkType = nav.connection?.effectiveType ?? ''
    const slowNetwork = networkType.includes('2g')
    const isLowPerfDevice = cpuCores <= 4 || ramGb <= 4 || saveData || slowNetwork

    document.documentElement.classList.toggle('low-perf-mode', isLowPerfDevice)

    return () => {
      document.documentElement.classList.remove('low-perf-mode')
    }
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <PageLoader isLoading={isNavigating} />
      <ScrollToTop />
      <Header />
      <main
        className={`flex-1 bg-gradient-to-br from-transparent via-brand-50/20 to-transparent transition-opacity duration-300 ${
          isNavigating ? 'opacity-[0.985]' : 'opacity-100'
        }`}
      >
        <Suspense
          fallback={
            <div className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center bg-gradient-to-b from-white/55 via-white/35 to-white/55 backdrop-blur-[1px]">
              <div className="rounded-3xl border border-white/70 bg-white/85 px-6 py-5 shadow-soft">
                <BeeLoader size="sm" label={language === 'fr' ? 'Chargement…' : 'Loading…'} />
              </div>
            </div>
          }
        >
          <BootSplashDismiss />
          <Routes>
            <Route path="/" element={<RootRedirect />} />

            <Route
              path="/:lang"
              element={
                <LocaleGuard>
                  <Home />
                </LocaleGuard>
              }
            />

            {localizedPages.map((route) => (
              <Route
                key={route.path}
                path={`/:lang/${route.path}`}
                element={<LocaleGuard>{route.element}</LocaleGuard>}
              />
            ))}

            <Route
              path="/:lang/home"
              element={
                <LocaleGuard>
                  <HomeLangRedirect />
                </LocaleGuard>
              }
            />

            {legacyPaths.map((path) => (
              <Route
                key={path}
                path={path}
                element={<LegacyRedirect path={path === '/home' ? '/' : path} />}
              />
            ))}

            <Route
              path="/:lang/*"
              element={
                <LocaleGuard>
                  <NotFound />
                </LocaleGuard>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <CookieConsent />
      <AnalyticsConsent />
      {import.meta.env.DEV && <LoaderPreviewFab />}
    </div>
  )
}

function App() {
  return <AppContent />
}

export default App

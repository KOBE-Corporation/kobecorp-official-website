import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import ScrollToTop from '../../components/ScrollToTop'
import CookieConsent from '../../components/CookieConsent'
import AnalyticsConsent from '../../components/AnalyticsConsent'
import { BackToTop } from '../../components/navigation/BackToTop'
import {
  BootSplashDismiss,
  HomeLangRedirect,
  LocaleGuard,
  RootRedirect,
  RouteSuspenseFallback,
} from '../../routing/localeRoutes'
import type { TenantConfig } from '../types'
import { ProgramHeader } from './ProgramHeader'
import { ProgramFooter } from './ProgramFooter'

const ProgramHome = lazy(() => import('./ProgramHome'))
const Privacy = lazy(() => import('../../pages/Privacy'))
const Legal = lazy(() => import('../../pages/Legal'))
const Terms = lazy(() => import('../../pages/Terms'))

/** Gabarit commun des sites de programmes (freelance, students, opensource, community). */
function ProgramSiteApp({ tenant }: { tenant: TenantConfig }) {
  return (
    <div className="min-h-screen bg-white">
      <ScrollToTop />
      <ProgramHeader tenant={tenant} />
      <main className="flex-1">
        <Suspense fallback={<RouteSuspenseFallback />}>
          <BootSplashDismiss />
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route
              path="/:lang"
              element={
                <LocaleGuard>
                  <ProgramHome tenant={tenant} />
                </LocaleGuard>
              }
            />
            <Route
              path="/:lang/home"
              element={
                <LocaleGuard>
                  <HomeLangRedirect />
                </LocaleGuard>
              }
            />
            <Route path="/:lang/privacy" element={<LocaleGuard><Privacy /></LocaleGuard>} />
            <Route path="/:lang/legal" element={<LocaleGuard><Legal /></LocaleGuard>} />
            <Route path="/:lang/terms" element={<LocaleGuard><Terms /></LocaleGuard>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <ProgramFooter tenant={tenant} />
      <BackToTop />
      <CookieConsent />
      <AnalyticsConsent />
    </div>
  )
}

export default ProgramSiteApp

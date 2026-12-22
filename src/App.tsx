import { lazy, Suspense } from 'react'
import KobeApp from './tenants/kobe/KobeApp'
import { currentTenant } from './tenants/resolveTenant'

const ProgramSiteApp = lazy(() => import('./tenants/program/ProgramSiteApp'))

function App() {
  if (currentTenant.id === 'kobe') return <KobeApp />
  return (
    <Suspense fallback={null}>
      <ProgramSiteApp tenant={currentTenant} />
    </Suspense>
  )
}

export default App

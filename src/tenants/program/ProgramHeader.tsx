import { NavLink } from 'react-router-dom'
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { OptimizedImage } from '../../components/OptimizedImage'
import { LanguageFlag } from '../../components/icons/LanguageFlag'
import { BRAND_FAVICON_PATH } from '../../constants/brand'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'
import { getTenantUrl } from '../resolveTenant'
import type { TenantConfig } from '../types'

export function ProgramHeader({ tenant }: { tenant: TenantConfig }) {
  const { language, setLanguage } = useLanguage()
  const lp = useLocalizedPath()
  const fr = language === 'fr'

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/90 bg-white/[0.98] pt-[env(safe-area-inset-top)] shadow-subtle backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <NavLink
          to={lp('/')}
          className="flex min-w-0 items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center p-1">
            <OptimizedImage
              src={BRAND_FAVICON_PATH}
              alt="KOBE Corporation"
              width={48}
              height={48}
              priority="high"
              className="h-full w-full rounded-lg object-contain"
            />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-sm font-semibold text-ink sm:text-base">
              {tenant.name[language]}
            </span>
            <span className="block truncate text-[10px] font-semibold text-brand-500 sm:text-xs">
              {fr ? 'Un programme KOBE Corporation' : 'A KOBE Corporation program'}
            </span>
          </span>
        </NavLink>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setLanguage(fr ? 'en' : 'fr')}
            className="flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-neutral-700 shadow-subtle transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
            aria-label={fr ? 'Switch to English' : 'Passer en français'}
          >
            <LanguageFlag language={language} className="h-3.5 w-[1.15rem]" />
            <span className="uppercase">{language}</span>
          </button>
          <a
            href={getTenantUrl('kobe', `/${language}`)}
            className="hidden items-center gap-1.5 rounded-full bg-brand-500 px-4 py-2 text-xs font-semibold text-white shadow-md transition-colors hover:bg-brand-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50 sm:inline-flex"
          >
            kobecorporation.com
            <ArrowTopRightOnSquareIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  )
}

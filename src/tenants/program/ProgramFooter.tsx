import { NavLink } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import { companyInfo } from '../../data/siteContent'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'
import { getTenantUrl } from '../resolveTenant'
import type { TenantConfig } from '../types'

const LINK = 'transition-colors hover:text-white focus:outline-none focus-visible:text-white'

export function ProgramFooter({ tenant }: { tenant: TenantConfig }) {
  const { language } = useLanguage()
  const lp = useLocalizedPath()
  const fr = language === 'fr'

  return (
    <footer className="bg-night-bg text-sm text-white/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-base text-white">{tenant.name[language]}</p>
          <p className="mt-1">
            {fr ? 'Un programme de ' : 'A program by '}
            <a href={getTenantUrl('kobe', `/${language}`)} className={`text-accent-400 ${LINK}`}>
              {companyInfo.name}
            </a>
            {' · '}
            <a href={`mailto:${companyInfo.contact.email}`} className={LINK}>
              {companyInfo.contact.email}
            </a>
          </p>
        </div>
        <nav aria-label={fr ? 'Liens légaux' : 'Legal links'} className="flex flex-wrap gap-x-5 gap-y-2">
          <NavLink to={lp('/privacy')} className={LINK}>
            {fr ? 'Confidentialité' : 'Privacy'}
          </NavLink>
          <NavLink to={lp('/legal')} className={LINK}>
            {fr ? 'Mentions légales' : 'Legal notice'}
          </NavLink>
          <NavLink to={lp('/terms')} className={LINK}>
            {fr ? 'Conditions' : 'Terms'}
          </NavLink>
        </nav>
      </div>
      <div className="border-t border-white/[0.08] py-4 text-center text-xs text-white/40">
        © {new Date().getFullYear()} {companyInfo.name}
      </div>
    </footer>
  )
}

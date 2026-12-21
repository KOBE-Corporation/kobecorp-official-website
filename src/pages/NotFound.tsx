import { NavLink } from 'react-router-dom'
import { ArrowRightIcon, HomeIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../contexts/LanguageContext'
import SEO from '../components/SEO'
import { Button } from '../components/ui/Button'
import { PageScrollPolish } from '../components/motion/PageScrollPolish'
import { BRAND_MASCOT_404_PATH } from '../constants/brand'
import { useLocalizedPath } from '../hooks/useLocalizedPath'
import { INTRO_PRIMARY_BUTTON, INTRO_SECONDARY_BUTTON, PageIntro } from '../components/sections/page/PageIntro'
import { CardGlow, LIGHT_CARD } from '../components/sections/page/PageSection'
import { Accent } from '../components/sections/page/SectionHeading'

function NotFound() {
  const { language, t } = useLanguage()
  const fr = language === 'fr'
  const localize = useLocalizedPath()

  const shortcuts = [
    { to: '/services', label: t('nav.services') },
    { to: '/programmes', label: t('nav.programs') },
    { to: '/about', label: t('nav.about') },
    { to: '/portfolio', label: t('nav.portfolio') },
  ]

  return (
    <>
      <SEO
        title={fr ? 'Page introuvable - 404' : 'Page not found - 404'}
        description={
          fr
            ? "La page que vous recherchez n'existe pas ou n'est plus disponible."
            : 'The page you are looking for does not exist or is no longer available.'
        }
        noindex={true}
      />
      <PageScrollPolish skipIds={[]} bandSelectors={[]} />

      <PageIntro
        eyebrow={fr ? 'Erreur 404' : 'Error 404'}
        title={
          fr ? (
            <>
              Page <Accent>introuvable</Accent>
            </>
          ) : (
            <>
              Page <Accent>not found</Accent>
            </>
          )
        }
        lead={
          fr
            ? "La page que vous recherchez n'existe pas ou n'est plus disponible. Retournez vers l'accueil pour explorer les services de KOBE Corporation."
            : 'The page you are looking for does not exist or is no longer available. Return home to explore KOBE Corporation services.'
        }
        mascotSrc={BRAND_MASCOT_404_PATH}
        actions={
          <>
            <Button
              to="/"
              variant="primary"
              size="md"
              className={INTRO_PRIMARY_BUTTON}
              icon={<HomeIcon className="h-4 w-4" />}
              iconPosition="left"
            >
              {fr ? "Revenir à l'accueil" : 'Back to home'}
            </Button>
            <NavLink to={localize('/contact')} className={INTRO_SECONDARY_BUTTON}>
              {t('nav.contact')}
              <ArrowRightIcon className="h-4 w-4 text-brand-500 transition-transform duration-300 group-hover:translate-x-0.5" />
            </NavLink>
          </>
        }
      >
        <ul data-stagger className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {shortcuts.map((shortcut) => (
            <li key={shortcut.to} className="flex">
              <NavLink
                to={localize(shortcut.to)}
                className={`${LIGHT_CARD} flex w-full items-center justify-between gap-3 p-5 font-display text-lg text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40`}
              >
                <CardGlow />
                <span className="relative">{shortcut.label}</span>
                <ArrowRightIcon className="relative h-5 w-5 text-brand-500 transition-transform duration-300 group-hover:translate-x-1" />
              </NavLink>
            </li>
          ))}
        </ul>
      </PageIntro>
    </>
  )
}

export default NotFound

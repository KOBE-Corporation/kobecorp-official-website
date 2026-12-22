import { useState, type FormEvent } from 'react'
import { NavLink } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'
import { sendNewsletterEmail } from '../../utils/contactEmail'

export function NewsletterSubscribe({ compact = false }: { compact?: boolean }) {
  const { language } = useLanguage()
  const localize = useLocalizedPath()
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorKind, setErrorKind] = useState<'generic' | 'not_configured' | 'consent'>('generic')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'loading') return

    if (!consent) {
      setErrorKind('consent')
      setStatus('error')
      return
    }

    setStatus('loading')
    setErrorKind('generic')

    const result = await sendNewsletterEmail(email, honeypot)

    if (result.ok || result.reason === 'honeypot') {
      setStatus('success')
      setEmail('')
      setConsent(false)
      setHoneypot('')
      return
    }

    setErrorKind(result.reason === 'not_configured' ? 'not_configured' : 'generic')
    setStatus('error')
  }

  return (
    <div className="w-full">
      <h3
        className={`mb-2 font-display font-semibold tracking-tight text-night-text ${
          compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
        }`}
      >
        {language === 'fr' ? 'Abonnez-vous à la newsletter' : 'Subscribe to the newsletter'}
      </h3>
      <p className={`leading-relaxed text-night-muted ${compact ? 'mb-3 text-xs' : 'mb-4 text-sm'}`}>
        {language === 'fr'
          ? 'Recevez les actus KOBE : projets, écosystème et nouveautés — sans spam.'
          : 'Get KOBE updates: projects, ecosystem and news — no spam.'}
      </p>

      {status === 'success' ? (
        <p className="text-sm font-medium text-accent-400" role="status">
          {language === 'fr' ? 'Inscription enregistrée. Merci !' : "You're subscribed. Thank you!"}
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="relative space-y-3">
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor="footer-newsletter-company">Company</label>
            <input
              id="footer-newsletter-company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className={`flex gap-2 ${compact ? 'flex-col' : 'flex-col sm:flex-row sm:items-stretch'}`}>
            <label htmlFor="footer-newsletter-email" className="sr-only">
              Email
            </label>
            <input
              id="footer-newsletter-email"
              type="email"
              name="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (status === 'error') setStatus('idle')
              }}
              placeholder={language === 'fr' ? 'votre@email.com' : 'you@email.com'}
              className={`min-w-0 flex-1 rounded-xl border border-white/15 bg-white/5 text-base text-night-text placeholder:text-night-muted/70 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 sm:text-sm ${
                compact ? 'px-3 py-3 sm:py-2.5' : 'px-4 py-3'
              }`}
            />
            <button
              type="submit"
              disabled={status === 'loading' || !consent}
              className={`shrink-0 rounded-xl bg-brand-500 text-sm font-semibold text-white transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50 ${
                compact ? 'w-full px-4 py-3 sm:w-auto sm:py-2.5' : 'px-5 py-3'
              }`}
            >
              {status === 'loading'
                ? language === 'fr'
                  ? 'Envoi…'
                  : 'Sending…'
                : language === 'fr'
                  ? "S'abonner"
                  : 'Subscribe'}
            </button>
          </div>

          <div className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              id="footer-newsletter-consent"
              name="newsletterConsent"
              required
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked)
                if (status === 'error') setStatus('idle')
              }}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-white/25 bg-white/5 text-brand-500 focus:ring-2 focus:ring-brand-500/30"
            />
            <label
              htmlFor="footer-newsletter-consent"
              className="cursor-pointer text-xs leading-relaxed text-night-muted"
            >
              {language === 'fr'
                ? 'J’accepte de m’abonner à la newsletter KOBE conformément à la '
                : 'I agree to subscribe to the KOBE newsletter in accordance with the '}
              <NavLink
                to={localize('/privacy')}
                onClick={(e) => e.stopPropagation()}
                className="font-semibold text-accent-400 underline-offset-4 hover:underline"
              >
                {language === 'fr' ? 'Politique de confidentialité' : 'Privacy Policy'}
              </NavLink>
              {' *'}
            </label>
          </div>
        </form>
      )}

      {status === 'error' && (
        <p className="mt-2 text-xs text-red-300" role="alert">
          {errorKind === 'consent'
            ? language === 'fr'
              ? 'Cochez la case pour confirmer votre abonnement.'
              : 'Please check the box to confirm your subscription.'
            : errorKind === 'not_configured'
              ? language === 'fr'
                ? 'Inscription bientôt disponible. Contactez-nous par email en attendant.'
                : 'Subscription coming soon. Please email us in the meantime.'
              : language === 'fr'
                ? "Impossible de s'inscrire pour le moment. Réessayez plus tard."
                : 'Could not subscribe right now. Please try again later.'}
        </p>
      )}
    </div>
  )
}

export default NewsletterSubscribe

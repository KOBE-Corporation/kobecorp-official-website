import { useEffect, useState } from 'react'
import { ArrowUpIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { scrollToTop } from '../../utils/scrollToSection'

const RADIUS = 21
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/** Bouton « retour en haut » avec anneau de progression de lecture. */
export function BackToTop() {
  const { language } = useLanguage()
  const progress = useScrollProgress()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 1.1)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const label = language === 'fr' ? 'Revenir en haut de la page' : 'Back to top'

  return (
    <button
      type="button"
      onClick={() => scrollToTop()}
      aria-label={label}
      title={label}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`group fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-[90] flex h-12 w-12 items-center justify-center rounded-full bg-[#0A1628]/90 text-white shadow-[0_14px_34px_-12px_rgba(0,113,252,0.7)] ring-1 ring-white/15 backdrop-blur-md transition-[opacity,transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-brand-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 sm:right-6 ${
        visible ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-4 scale-90 opacity-0'
      }`}
    >
      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="url(#back-to-top-gradient)"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
        <defs>
          <linearGradient id="back-to-top-gradient" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1fc3fb" />
            <stop offset="1" stopColor="#fdc002" />
          </linearGradient>
        </defs>
      </svg>
      <ArrowUpIcon className="relative h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  )
}

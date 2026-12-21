import { useEffect, useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { BeeLoader } from './BeeLoader'

interface PageLoaderProps {
  isLoading: boolean
  onComplete?: () => void
}

export function PageLoader({ isLoading, onComplete }: PageLoaderProps) {
  const { language } = useLanguage()
  const [isVisible, setIsVisible] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    if (isLoading) {
      // Petit délai pour éviter les flashes sur navigations très rapides
      const showTimer = setTimeout(() => {
        setShouldRender(true)
        requestAnimationFrame(() => {
          setIsVisible(true)
        })
      }, 80)
      return () => clearTimeout(showTimer)
    } else {
      setIsVisible(false)
      // Masquer légèrement après le fade-out pour une sortie douce
      const timer = setTimeout(() => {
        setShouldRender(false)
        onComplete?.()
      }, 180)
      return () => clearTimeout(timer)
    }
  }, [isLoading, onComplete])

  if (!shouldRender) return null

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-b from-white/55 via-white/35 to-white/55 backdrop-blur-[1px] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        willChange: 'opacity',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
      }}
      aria-hidden={!isLoading}
    >
      <div className="rounded-3xl border border-white/70 bg-white/85 px-6 py-5 shadow-soft">
        <BeeLoader size="sm" label={language === 'fr' ? 'Chargement de la page' : 'Loading page'} />
      </div>
    </div>
  )
}

import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { HeroBackground } from './HeroBackground'
import { OptimizedImage } from '../OptimizedImage'
import { BRAND_MASCOT_PATH } from '../../constants/brand'

function SloganReveal({ text, visible }: { text: string; visible: boolean }) {
  const words = text.trim().split(/\s+/)
  return (
    <span className="inline">
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className={`hero-slogan-word inline-block ${visible ? 'is-visible' : ''}`}
          style={{ transitionDelay: `${180 + i * 90}ms` }}
        >
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  )
}

function HeroHome() {
  const { language, t } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 })

  return (
    <HeroBackground ref={elementRef} variant="default" tone="dark" fillViewport>
      <div className="grid w-full items-center gap-6 md:gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
        <div className="text-center lg:text-left">
          <div
            className={`mb-3 flex justify-center transition-all duration-700 ease-out sm:mb-4 lg:justify-start ${
              isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-6 opacity-0 scale-95'
            }`}
            style={{ transitionDelay: '80ms' }}
          >
            <Badge
              variant="accent"
              className="border border-accent-400/30 bg-accent-400/10 px-3 py-1.5 text-[11px] text-accent-300 shadow-none hover:shadow-none sm:text-xs"
            >
              {language === 'fr' ? 'KOBE Corporation · depuis 2025' : 'KOBE Corporation · since 2025'}
            </Badge>
          </div>

          <h1
            className={`mb-3 font-display text-[1.85rem] leading-[1.12] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(5,9,20,0.65)] sm:mb-4 sm:text-4xl md:text-5xl lg:text-[2.85rem] xl:text-[3.25rem]`}
          >
            <SloganReveal text={t('home.hero.title')} visible={isVisible} />
          </h1>

          <p
            className={`mx-auto mb-2 max-w-xl text-sm leading-relaxed text-white/80 transition-all duration-800 ease-out sm:mb-3 sm:text-base md:text-lg lg:mx-0 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
            style={{ transitionDelay: '480ms' }}
          >
            {t('home.hero.subtitle')}
          </p>

          <p
            className={`mx-auto mb-5 max-w-xl text-xs leading-relaxed text-white/65 transition-all duration-800 ease-out sm:mb-6 sm:text-sm md:text-base lg:mx-0 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
            style={{ transitionDelay: '560ms' }}
          >
            {t('home.hero.description')}
          </p>

          <div
            className={`flex flex-wrap justify-center gap-3 transition-all duration-800 ease-out sm:gap-4 lg:justify-start ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
            style={{ transitionDelay: '640ms' }}
          >
            <Button
              to="/services"
              variant="primary"
              size="md"
              className="btn-premium sm:!px-8 sm:!py-4 sm:!text-base"
              icon={<ArrowRightIcon className="h-4 w-4 sm:h-5 sm:w-5" />}
              iconPosition="right"
            >
              {t('home.hero.cta1')}
            </Button>
            <Button
              to="/contact"
              variant="secondary"
              size="md"
              className="hero-cta-secondary !border-white/20 !bg-white/10 hover:!border-brand-400/50 hover:!bg-white/15 sm:!px-8 sm:!py-4 sm:!text-base"
            >
              {t('home.hero.cta2')}
            </Button>
          </div>
        </div>

        <div
          className={`flex justify-center transition-all duration-800 ease-out lg:justify-end ${
            isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
          }`}
          style={{ transitionDelay: '280ms' }}
        >
          <div className="hero-mascot-float relative">
            <div
              className="pointer-events-none absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.28),transparent_70%)] blur-2xl"
              aria-hidden="true"
            />
            <OptimizedImage
              src={BRAND_MASCOT_PATH}
              alt={
                language === 'fr'
                  ? 'Mascotte abeille Kobee — KOBE Corporation'
                  : 'Kobee bee mascot — KOBE Corporation'
              }
              width={420}
              height={450}
              priority="high"
              className="relative h-auto w-[min(100%,200px)] object-contain drop-shadow-[0_20px_40px_rgba(0,113,252,0.28)] sm:w-[260px] md:w-[300px] lg:w-[360px] xl:w-[400px]"
            />
          </div>
        </div>
      </div>
    </HeroBackground>
  )
}

export default HeroHome

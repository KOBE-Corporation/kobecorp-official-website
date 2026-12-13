import { forwardRef, type ReactNode } from 'react'
import { HexField } from './HexField'
import { useParallax } from '../../hooks/useParallax'

interface HeroBackgroundProps {
  children: ReactNode
  className?: string
  /** default = home ; compact = pages internes */
  variant?: 'default' | 'compact'
  /** dark = moments de marque ; light = lecture (hybride) */
  tone?: 'light' | 'dark'
  /** Remplit le premier viewport sous le header sticky (h-16). */
  fillViewport?: boolean
}

export const HeroBackground = forwardRef<HTMLElement, HeroBackgroundProps>(
  function HeroBackground(
    {
      children,
      className = '',
      variant = 'default',
      tone = 'light',
      fillViewport = false,
    },
    ref,
  ) {
    const isDark = tone === 'dark'
    const isViewportHero = fillViewport && isDark && variant === 'default'
    const parallaxY = useParallax(isViewportHero ? 0.08 : 0)

    const sizeClasses = isViewportHero
      ? 'flex min-h-[calc(100svh-4rem)] items-center py-6 md:py-8 lg:py-10'
      : variant === 'compact'
        ? 'pt-4 pb-6 md:pt-6 md:pb-8 lg:pt-8 lg:pb-10 min-h-[380px] lg:min-h-[420px] mb-16 md:mb-20'
        : isDark
          ? 'pt-10 pb-12 md:pt-14 md:pb-16 lg:pt-16 lg:pb-20 min-h-[560px] lg:min-h-[640px]'
          : 'pt-4 pb-8 md:pt-6 md:pb-12 lg:pt-8 lg:pb-16 min-h-[600px] lg:min-h-[700px] xl:min-h-[800px]'

    return (
      <section
        ref={ref}
        id="hero"
        className={`relative ${sizeClasses} ${className}`}
        style={{ isolation: 'isolate' }}
      >
        <div
          className="absolute inset-y-0 left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden"
          style={{ zIndex: 0 }}
          aria-hidden="true"
        >
          {isDark ? (
            <>
              <div className="absolute inset-0 bg-night-bg" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_25%,rgba(0,113,252,0.18),transparent_42%),radial-gradient(ellipse_at_78%_38%,rgba(253,192,2,0.14),transparent_40%),radial-gradient(ellipse_at_88%_78%,rgba(31,195,251,0.10),transparent_38%)]" />
              {/* Hex sous le voile — parallaxe légère, zone texte préservée */}
              <div
                className="absolute inset-0 will-change-transform"
                style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
              >
                <HexField density="full" idPrefix="hero-hex" className="hero-hex-field" />
              </div>
              {/* Scrim lisibilité — au-dessus des hexagones */}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,9,20,0.92)_0%,rgba(5,9,20,0.78)_38%,rgba(5,9,20,0.35)_58%,transparent_78%)] max-md:bg-[linear-gradient(180deg,rgba(5,9,20,0.88)_0%,rgba(5,9,20,0.72)_42%,rgba(5,9,20,0.45)_70%,rgba(5,9,20,0.25)_100%)]" />
              <div className="absolute inset-y-0 left-0 hidden w-[52%] bg-[linear-gradient(90deg,rgba(5,9,20,0.55)_0%,transparent_100%)] md:block" />
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,113,252,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,113,252,0.12)_1px,transparent_1px)] bg-[size:40px_40px]" />
              <div
                className="absolute top-20 right-16 h-28 w-28 rounded-2xl border-2 border-brand-300/70 animate-float-shape md:right-20 md:h-32 md:w-32"
                style={{ animationDelay: '0s' }}
              />
              <div
                className="absolute bottom-24 left-12 h-20 w-20 rounded-full border-2 border-brand-300/65 animate-float-gentle md:bottom-32 md:left-16 md:h-24 md:w-24"
                style={{ animationDelay: '1s' }}
              />
            </>
          )}
        </div>

        <div
          className={`relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${
            isViewportHero ? 'flex flex-1 items-center' : ''
          }`}
        >
          {children}
        </div>
      </section>
    )
  },
)

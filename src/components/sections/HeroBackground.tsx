import { forwardRef, useEffect, useRef, type ReactNode } from 'react'
import { HexField } from './HexField'
import { useParallax } from '../../hooks/useParallax'
import { ensureGsapPlugins, gsap, shouldSimplifyMotion } from '../../lib/animation'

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
    const parallaxY = useParallax(isViewportHero ? 0.1 : 0)
    const bgLayerRef = useRef<HTMLDivElement>(null)
    const contentFadeRef = useRef<HTMLDivElement>(null)

    // Transition scroll Hero → suite (scrub) — sans bloquer le scroll
    useEffect(() => {
      if (!isViewportHero) return
      if (shouldSimplifyMotion()) return

      ensureGsapPlugins()
      const bg = bgLayerRef.current
      const content = contentFadeRef.current
      if (!bg) return

      const ctx = gsap.context(() => {
        gsap.to(bg, {
          y: -48,
          opacity: 0.55,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.55,
          },
        })

        if (content) {
          gsap.to(content, {
            y: -28,
            opacity: 0.35,
            ease: 'none',
            scrollTrigger: {
              trigger: '#hero',
              start: '35% top',
              end: 'bottom top',
              scrub: 0.45,
            },
          })
        }
      })

      return () => ctx.revert()
    }, [isViewportHero])

    const sizeClasses = isViewportHero
      ? 'flex min-h-[calc(100svh-4rem)] items-start py-8 sm:items-center sm:py-8 md:py-8 lg:py-10'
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
            <div ref={bgLayerRef} className="hero-bg-scroll-layer absolute inset-0 will-change-transform">
              <div className="absolute inset-0 bg-night-bg" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_25%,rgba(0,113,252,0.2),transparent_44%),radial-gradient(ellipse_at_78%_34%,rgba(253,192,2,0.12),transparent_42%),radial-gradient(ellipse_at_90%_78%,rgba(31,195,251,0.12),transparent_40%),radial-gradient(ellipse_at_50%_100%,rgba(2,45,143,0.35),transparent_55%)]" />
              <div
                className="absolute inset-0 will-change-transform"
                style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
              >
                <HexField
                  density="full"
                  idPrefix="hero-hex"
                  className="hero-hex-field"
                  interactive={isViewportHero}
                />
              </div>
              {/* Scrim lisibilité — centre / gauche respirent */}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,9,20,0.94)_0%,rgba(5,9,20,0.82)_34%,rgba(5,9,20,0.38)_56%,transparent_76%)] max-md:bg-[linear-gradient(180deg,rgba(5,9,20,0.9)_0%,rgba(5,9,20,0.74)_40%,rgba(5,9,20,0.42)_72%,rgba(5,9,20,0.22)_100%)]" />
              <div className="absolute inset-y-0 left-0 hidden w-[48%] bg-[linear-gradient(90deg,rgba(5,9,20,0.5)_0%,transparent_100%)] md:block" />
              {/* Fondue bas → section suivante */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent via-white/40 to-white md:h-32" />
            </div>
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
          ref={contentFadeRef}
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

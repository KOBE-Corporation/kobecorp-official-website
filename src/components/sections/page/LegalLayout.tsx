import type { ReactNode } from 'react'
import { useActiveSection } from '../../../hooks/useActiveSection'
import { useLanguage } from '../../../contexts/LanguageContext'
import { scrollToSection } from '../../../utils/scrollToSection'
import { PageScrollPolish } from '../../motion/PageScrollPolish'
import { OptimizedImage } from '../../OptimizedImage'

export type LegalArticle = {
  id: string
  title: string
  icon?: ReactNode
  content: ReactNode
}

type LegalLayoutProps = {
  eyebrow: string
  title: ReactNode
  intro: string
  articles: LegalArticle[]
}

/** Pages légales : ouverture sobre, sommaire collant (grands écrans) et articles numérotés. */
export function LegalLayout({ eyebrow, title, intro, articles }: LegalLayoutProps) {
  const { language } = useLanguage()
  const activeId = useActiveSection(articles.map((article) => article.id))

  return (
    <>
      <PageScrollPolish skipIds={[]} bandSelectors={[]} />

      <section id="hero" className="relative isolate overflow-hidden bg-[#f4f8fc] pb-12 pt-10 md:pb-20 md:pt-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <OptimizedImage
            src="/assets/brand/missions/missions-section-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div data-home-header className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-brand-600">
            <span className="h-px w-8 bg-accent-400" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="mt-4 text-balance font-display text-[1.85rem] font-semibold leading-[1.12] tracking-tight text-ink sm:text-4xl md:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">{intro}</p>
        </div>
      </section>

      <section id="content" className="relative bg-white py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14 lg:px-8">
          <nav aria-label={language === 'fr' ? 'Sommaire' : 'Contents'} className="hidden lg:block">
            <div className="sticky top-28">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-neutral-500">
                {language === 'fr' ? 'Sommaire' : 'Contents'}
              </p>
              <ol className="relative mt-4 space-y-1 border-l border-brand-100">
                {articles.map((article, index) => {
                  const isActive = article.id === activeId
                  return (
                    <li key={article.id}>
                      <a
                        href={`#${article.id}`}
                        onClick={(event) => {
                          if (scrollToSection(article.id)) event.preventDefault()
                        }}
                        aria-current={isActive ? 'true' : undefined}
                        className={`-ml-px flex gap-2 border-l-2 py-1.5 pl-4 text-sm transition-colors duration-200 ${
                          isActive
                            ? 'border-accent-400 font-semibold text-brand-700'
                            : 'border-transparent text-neutral-500 hover:border-brand-200 hover:text-ink'
                        }`}
                      >
                        <span className="tabular-nums text-neutral-400">{index + 1}.</span>
                        {article.title}
                      </a>
                    </li>
                  )
                })}
              </ol>
            </div>
          </nav>

          <div data-stagger className="space-y-5">
            {articles.map((article, index) => (
              <article
                key={article.id}
                id={article.id}
                className="scroll-mt-28 rounded-[1.5rem] border border-brand-100/90 bg-white p-6 shadow-[0_14px_36px_-28px_rgba(0,113,252,0.35)] sm:p-8"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-200 bg-brand-50 font-display text-sm text-brand-600 [&_svg]:h-5 [&_svg]:w-5">
                    {article.icon ?? String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="font-display text-xl text-ink md:text-2xl">
                    <span className="text-brand-500">{index + 1}.</span> {article.title}
                  </h2>
                </div>
                <div className="legal-prose mt-5 space-y-3 text-[0.95rem] leading-relaxed text-neutral-600">{article.content}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import SEO from '../components/SEO'
import { getSEOData } from '../data/seoData'
import { getContactFaqs, type FAQEntry } from '../data/contactFaqs'
import { companyInfo, contactInfo } from '../data/siteContent'
import { ArrowDownIcon, ChevronDownIcon, EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline'
import { WhatsAppIcon, FacebookIcon, LinkedInIcon, InstagramIcon, XIcon } from '../components/icons/SocialIcons'
import { PageScrollPolish } from '../components/motion/PageScrollPolish'
import { SectionRail } from '../components/navigation/SectionRail'
import { BRAND_MASCOT_CONTACT_PATH } from '../constants/brand'
import { scrollToSection } from '../utils/scrollToSection'
import { buildWhatsAppChatUrl } from '../utils/whatsapp'
import { INTRO_PRIMARY_BUTTON, INTRO_SECONDARY_BUTTON, PageIntro } from '../components/sections/page/PageIntro'
import { CardGlow, IconChip, LIGHT_CARD, PageSection } from '../components/sections/page/PageSection'
import { NightDecor } from '../components/sections/page/NightDecor'
import { Accent, SectionHeading } from '../components/sections/page/SectionHeading'
import { ProjectBriefForm } from '../components/contact/ProjectBriefForm'

const RAIL_SECTIONS = [
  ['hero', 'contact'],
  ['form', 'form'],
  ['faq', 'faq'],
] as const

function FAQItem({ faq, index, isOpen, onToggle }: { faq: FAQEntry; index: number; isOpen: boolean; onToggle: () => void }) {
  const panelId = `faq-panel-${index}`
  return (
    <li
      className={`overflow-hidden rounded-2xl border transition-[border-color,box-shadow,background-color] duration-300 ${
        isOpen
          ? 'border-brand-200 bg-white shadow-[0_20px_44px_-28px_rgba(0,113,252,0.45)]'
          : 'border-brand-100/80 bg-white/80 hover:border-brand-200 hover:bg-white'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full items-start gap-4 p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500/40 md:p-6"
      >
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-xs transition-colors duration-300 ${
            isOpen ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-600 ring-1 ring-brand-100'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className={`flex-1 pt-1 font-semibold leading-snug ${isOpen ? 'text-brand-700' : 'text-ink'}`}>{faq.question}</span>
        <ChevronDownIcon
          className={`mt-1 h-5 w-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-600' : 'text-neutral-400'}`}
        />
      </button>
      <div
        id={panelId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-6 pl-[4.25rem] text-sm leading-relaxed text-neutral-600 md:px-6 md:pl-[4.5rem]">{faq.answer}</p>
        </div>
      </div>
    </li>
  )
}

function FAQAccordion({ faqs }: { faqs: FAQEntry[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  return (
    <ul data-stagger className="space-y-3">
      {faqs.map((faq, index) => (
        <FAQItem
          key={faq.question}
          faq={faq}
          index={index}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </ul>
  )
}

function Contact() {
  const { language, t } = useLanguage()
  const fr = language === 'fr'
  const seo = getSEOData('/contact', language)
  const faqs = getContactFaqs(language)
  const railSections = RAIL_SECTIONS.map(([id, key]) => ({ id, label: t(`nav.sections.${key}`) }))
  const whatsappUrl = buildWhatsAppChatUrl(
    companyInfo.contact.phone,
    fr ? 'Bonjour KOBE Corporation, je souhaite parler d’un projet.' : 'Hello KOBE Corporation, I would like to discuss a project.',
  )
  const contactStructuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: fr ? 'Contact KOBE Corporation' : 'KOBE Corporation Contact',
      url: `https://www.kobecorporation.com/${language}/contact`,
      description: seo.description,
      inLanguage: language,
      about: {
        '@type': 'Organization',
        name: companyInfo.name,
        url: 'https://www.kobecorporation.com',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ]

  const nextSteps = fr
    ? [
        { title: 'Nous étudions votre demande', text: 'Votre brief est lu attentivement pour préparer une réponse adaptée.' },
        { title: 'Nous vous recontactons', text: 'Par le canal de votre choix, sous 24 h en règle générale.' },
        { title: 'Consultation gratuite', text: 'Un premier échange pour cadrer votre besoin, puis un devis personnalisé gratuit.' },
      ]
    : [
        { title: 'We review your request', text: 'Your brief is read carefully to prepare a tailored answer.' },
        { title: 'We get back to you', text: 'Through the channel you prefer, usually within 24 hours.' },
        { title: 'Free consultation', text: 'A first call to scope your need, then a free personalized quote.' },
      ]

  const directChannels = [
    { href: whatsappUrl, label: 'WhatsApp', value: companyInfo.contact.phone, Icon: WhatsAppIcon, external: true },
    { href: `mailto:${companyInfo.contact.email}`, label: 'Email', value: companyInfo.contact.email, Icon: EnvelopeIcon, external: false },
    { href: `tel:${companyInfo.contact.phone.replace(/[^\d+]/g, '')}`, label: fr ? 'Téléphone' : 'Phone', value: companyInfo.contact.phone, Icon: PhoneIcon, external: false },
  ]

  const socials = [
    { href: companyInfo.social.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: companyInfo.social.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
    { href: companyInfo.social.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: companyInfo.social.x, label: 'X (Twitter)', Icon: XIcon },
  ]

  return (
    <>
      <SEO title={seo.title} description={seo.description} keywords={seo.keywords} structuredData={contactStructuredData} />
      <PageScrollPolish skipIds={[]} bandSelectors={[]} />
      <SectionRail sections={railSections} />

      <PageIntro
        eyebrow={fr ? 'Démarrer un projet' : 'Start a project'}
        title={
          fr ? (
            <>
              Parlons de votre <Accent>projet</Accent>
            </>
          ) : (
            <>
              Let’s talk about your <Accent>project</Accent>
            </>
          )
        }
        lead={
          fr
            ? 'Décrivez votre besoin en quelques minutes : nous revenons vers vous sous 24 h en règle générale, avec une première consultation gratuite.'
            : 'Describe your need in a few minutes: we usually get back to you within 24 hours, with a free first consultation.'
        }
        mascotSrc={BRAND_MASCOT_CONTACT_PATH}
        actions={
          <>
            <a
              href="#form"
              onClick={(event) => {
                if (scrollToSection('form')) event.preventDefault()
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold ${INTRO_PRIMARY_BUTTON}`}
            >
              {fr ? 'Démarrer mon projet' : 'Start my project'}
              <ArrowDownIcon className="h-4 w-4" />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={INTRO_SECONDARY_BUTTON}>
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              {fr ? 'Discuter sur WhatsApp' : 'Chat on WhatsApp'}
            </a>
          </>
        }
      >
        <ul data-stagger className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          {contactInfo.map((info) => {
            const label = fr ? info.label : info.labelEn
            const content = (
              <>
                <CardGlow />
                <IconChip>{info.icon}</IconChip>
                <div className="relative min-w-0">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-neutral-500">{label}</p>
                  <p className="mt-1 break-words text-sm font-semibold text-ink">{info.value}</p>
                </div>
              </>
            )
            return (
              <li key={info.label} className="flex">
                {info.link ? (
                  <a
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : undefined}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={`${label} : ${info.value}`}
                    className={`${LIGHT_CARD} flex w-full items-center gap-4 p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40`}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={`${LIGHT_CARD} flex w-full items-center gap-4 p-5`}>{content}</div>
                )}
              </li>
            )
          })}
        </ul>
      </PageIntro>

      <PageSection id="form" tone="white">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div
            data-home-panel
            className="relative overflow-hidden rounded-[1.75rem] border border-brand-100/90 bg-white p-5 shadow-[0_20px_50px_-28px_rgba(0,113,252,0.35)] sm:p-8 md:p-10 lg:col-span-8"
          >
            <SectionHeading
              align="left"
              eyebrow={fr ? 'Votre brief' : 'Your brief'}
              title={
                fr ? (
                  <>
                    Décrivez votre <Accent>projet</Accent>
                  </>
                ) : (
                  <>
                    Describe your <Accent>project</Accent>
                  </>
                )
              }
              description={
                fr
                  ? 'Plus votre demande est précise, plus notre première réponse sera utile. Seuls les champs marqués * sont obligatoires.'
                  : 'The more precise your request, the more useful our first answer. Only fields marked * are required.'
              }
            />
            <div className="mt-8">
              <ProjectBriefForm />
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div
              data-home-panel
              className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] p-6 text-white shadow-[0_40px_90px_-40px_rgba(0,60,180,0.7)] sm:p-8 lg:sticky lg:top-28"
            >
              <NightDecor />
              <div className="relative">
                <p className="inline-flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-accent-400">
                  <span className="h-px w-7 bg-accent-400" aria-hidden="true" />
                  {fr ? 'Et ensuite ?' : 'What happens next?'}
                </p>

                <ol className="relative mt-6 space-y-6">
                  <span className="absolute bottom-3 left-[0.9375rem] top-3 w-px bg-white/15" aria-hidden="true" />
                  {nextSteps.map((step, index) => (
                    <li key={step.title} className="relative flex gap-4">
                      <span className="relative z-10 flex h-[1.875rem] w-[1.875rem] shrink-0 items-center justify-center rounded-full bg-[#0A1426] font-display text-[0.65rem] text-accent-400 ring-1 ring-accent-400/50">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p className="font-semibold text-white">{step.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-white/65">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 border-t border-white/[0.08] pt-6">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-white/45">
                    {fr ? 'Vous préférez en direct ?' : 'Prefer to talk directly?'}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {directChannels.map(({ href, label, value, Icon, external }) => (
                      <li key={label}>
                        <a
                          href={href}
                          target={external ? '_blank' : undefined}
                          rel={external ? 'noopener noreferrer' : undefined}
                          className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 transition-colors duration-300 hover:border-accent-400/40 hover:bg-white/[0.08]"
                        >
                          <Icon className="h-5 w-5 shrink-0 text-accent-400" />
                          <span className="min-w-0">
                            <span className="block text-xs text-white/50">{label}</span>
                            <span className="block truncate text-sm font-semibold text-white">{value}</span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label={fr ? 'Réseaux sociaux' : 'Social networks'}>
                  {socials.map(({ href, label, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition-colors duration-300 hover:border-accent-400/50 hover:text-accent-400"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </PageSection>

      <PageSection id="faq" tone="paper">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                align="left"
                eyebrow="FAQ"
                title={
                  fr ? (
                    <>
                      Questions <Accent>fréquentes</Accent>
                    </>
                  ) : (
                    <>
                      Frequently asked <Accent>questions</Accent>
                    </>
                  )
                }
                description={
                  fr ? 'Une autre question ? Écrivez-nous via le formulaire ou WhatsApp.' : 'Another question? Write to us via the form or WhatsApp.'
                }
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </PageSection>
    </>
  )
}

export default Contact

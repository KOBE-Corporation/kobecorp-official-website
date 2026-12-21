import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import SEO from '../components/SEO'
import { getSEOData } from '../data/seoData'
import { getContactFaqs, type FAQEntry } from '../data/contactFaqs'
import { companyInfo, contactInfo } from '../data/siteContent'
import {
  ArrowDownIcon,
  ArrowTopRightOnSquareIcon,
  PaperClipIcon,
  CheckCircleIcon,
  XCircleIcon,
  RocketLaunchIcon,
  ChevronDownIcon,
  ClockIcon,
} from '@heroicons/react/24/outline'
import { WhatsAppIcon, FacebookIcon, LinkedInIcon, InstagramIcon, XIcon } from '../components/icons/SocialIcons'
import { Button } from '../components/ui/Button'
import { PageScrollPolish } from '../components/motion/PageScrollPolish'
import { SectionRail } from '../components/navigation/SectionRail'
import { BRAND_MASCOT_CONTACT_PATH } from '../constants/brand'
import { scrollToSection } from '../utils/scrollToSection'
import { sendContactEmail } from '../utils/contactEmail'
import { buildWhatsAppChatUrl } from '../utils/whatsapp'
import { INTRO_PRIMARY_BUTTON, INTRO_SECONDARY_BUTTON, PageIntro } from '../components/sections/page/PageIntro'
import { CardGlow, IconChip, LIGHT_CARD, PageSection } from '../components/sections/page/PageSection'
import { NightDecor } from '../components/sections/page/NightDecor'
import { Accent, SectionHeading } from '../components/sections/page/SectionHeading'

const RAIL_SECTIONS = [
  ['hero', 'contact'],
  ['form', 'form'],
  ['faq', 'faq'],
] as const

const FIELD_CLASS =
  'w-full rounded-2xl border border-neutral-200 bg-[#f8fafd] px-4 py-3 text-sm text-ink transition-[border-color,background-color,box-shadow] duration-300 placeholder:text-neutral-400 hover:border-neutral-300 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/10'

const LABEL_CLASS =
  'mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500 transition-colors duration-300 group-focus-within/field:text-brand-600'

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

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    budget: '',
    message: '',
    attachment: null as File | null,
    consent: false,
    /** Honeypot anti-spam — laisser vide */
    website: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitErrorKind, setSubmitErrorKind] = useState<'generic' | 'not_configured'>('generic')

  const projectTypes = [
    { value: 'web', label: 'Développement Web', labelEn: 'Web Development' },
    { value: 'mobile', label: 'Développement Mobile', labelEn: 'Mobile Development' },
    { value: 'hosting', label: 'Hébergement', labelEn: 'Hosting' },
    { value: 'training', label: 'Formation', labelEn: 'Training' },
    { value: 'consulting', label: 'Consultation', labelEn: 'Consulting' },
    { value: 'other', label: 'Autre', labelEn: 'Other' },
  ]

  const budgetRanges = [
    { value: '<500k', label: '< 500 000 FCFA', labelEn: '< 500,000 FCFA' },
    { value: '500k-1m', label: '500 000 - 1 000 000 FCFA', labelEn: '500,000 - 1,000,000 FCFA' },
    { value: '1m-5m', label: '1 000 000 - 5 000 000 FCFA', labelEn: '1,000,000 - 5,000,000 FCFA' },
    { value: '5m-10m', label: '5 000 000 - 10 000 000 FCFA', labelEn: '5,000,000 - 10,000,000 FCFA' },
    { value: '>10m', label: '> 10 000 000 FCFA', labelEn: '> 10,000,000 FCFA' },
    { value: 'discuss', label: 'À discuter', labelEn: 'To discuss' },
  ]

  const socials = [
    { href: whatsappUrl, label: fr ? 'WhatsApp — discuter' : 'WhatsApp — chat', Icon: WhatsAppIcon, tone: 'hover:bg-[#25D366]' },
    { href: companyInfo.social.facebook, label: 'Facebook', Icon: FacebookIcon, tone: 'hover:bg-[#1877F2]' },
    { href: companyInfo.social.linkedin, label: 'LinkedIn', Icon: LinkedInIcon, tone: 'hover:bg-[#0A66C2]' },
    { href: companyInfo.social.instagram, label: 'Instagram', Icon: InstagramIcon, tone: 'hover:bg-[#E4405F]' },
    { href: companyInfo.social.x, label: 'X (Twitter)', Icon: XIcon, tone: 'hover:bg-white hover:!text-ink' },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setFormData((prev) => ({ ...prev, [name]: checked }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, attachment: e.target.files![0] }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    setSubmitStatus('idle')
    setSubmitErrorKind('generic')

    const result = await sendContactEmail({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      projectType: formData.projectType,
      budget: formData.budget,
      message: formData.message,
      attachmentName: formData.attachment?.name,
      website: formData.website,
    })

    setIsSubmitting(false)

    if (result.ok || result.reason === 'honeypot') {
      // Honeypot : succès silencieux (ne pas aider les bots)
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        projectType: '',
        budget: '',
        message: '',
        attachment: null,
        consent: false,
        website: '',
      })
      return
    }

    setSubmitErrorKind(result.reason === 'not_configured' ? 'not_configured' : 'generic')
    setSubmitStatus('error')
  }

  return (
    <>
      <SEO title={seo.title} description={seo.description} keywords={seo.keywords} structuredData={contactStructuredData} />
      <PageScrollPolish skipIds={[]} bandSelectors={[]} />
      <SectionRail sections={railSections} />

      <PageIntro
        eyebrow={fr ? 'Contactez-nous' : 'Contact us'}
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
            ? 'Parlons de votre projet : nous répondons rapidement et vous accompagnons de l’idée à la mise en ligne.'
            : 'Let’s talk about your project: we respond quickly and support you from idea to launch.'
        }
        description={
          fr
            ? 'Discutons de votre projet, explorons vos besoins et découvrons ensemble comment nous pouvons vous accompagner vers le succès.'
            : 'Let’s discuss your project, explore your needs and discover together how we can support you towards success.'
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
              {fr ? 'Écrire un message' : 'Write a message'}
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
            className="relative overflow-hidden rounded-[1.75rem] border border-brand-100/90 bg-white p-6 shadow-[0_20px_50px_-28px_rgba(0,113,252,0.35)] sm:p-8 md:p-10 lg:col-span-8"
          >
            <SectionHeading
              align="left"
              eyebrow={fr ? 'Formulaire' : 'Form'}
              title={
                fr ? (
                  <>
                    Envoyez-nous un <Accent>message</Accent>
                  </>
                ) : (
                  <>
                    Send us a <Accent>message</Accent>
                  </>
                )
              }
            />

            {submitStatus === 'success' && (
              <div role="status" className="mt-6 flex items-center gap-3 rounded-2xl bg-green-50 p-4 text-sm text-green-800 ring-1 ring-green-200">
                <CheckCircleIcon className="h-5 w-5 flex-shrink-0 text-green-600" />
                <div>
                  <p className="font-semibold">{fr ? 'Message envoyé avec succès !' : 'Message sent successfully!'}</p>
                  <p className="text-xs text-green-700">{fr ? 'Nous vous répondrons sous 24h.' : 'We will respond within 24h.'}</p>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div role="alert" className="mt-6 flex items-center gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-900 ring-1 ring-red-200">
                <XCircleIcon className="h-5 w-5 flex-shrink-0 text-red-600" />
                <div>
                  <p className="font-semibold">
                    {submitErrorKind === 'not_configured'
                      ? fr
                        ? 'Envoi non configuré pour le moment'
                        : 'Sending is not configured yet'
                      : fr
                        ? 'Envoi impossible'
                        : 'Could not send message'}
                  </p>
                  <p className="text-xs text-red-800">
                    {fr
                      ? 'Réessayez plus tard, ou contactez-nous par email / WhatsApp.'
                      : 'Please try again later, or reach us by email / WhatsApp.'}
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="relative mt-8 space-y-5">
              {/* Honeypot anti-spam — invisible pour les humains */}
              <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="group/field">
                  <label htmlFor="name" className={LABEL_CLASS}>
                    {fr ? 'Nom complet' : 'Full name'} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={FIELD_CLASS}
                    placeholder={fr ? 'Votre nom' : 'Your name'}
                  />
                </div>
                <div className="group/field">
                  <label htmlFor="email" className={LABEL_CLASS}>
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={FIELD_CLASS}
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="group/field">
                  <label htmlFor="phone" className={LABEL_CLASS}>
                    {fr ? 'Téléphone' : 'Phone'}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className={FIELD_CLASS}
                    placeholder="+237 XXX XXX XXX"
                  />
                </div>
                <div className="group/field">
                  <label htmlFor="company" className={LABEL_CLASS}>
                    {fr ? 'Entreprise' : 'Company'}
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    autoComplete="organization"
                    value={formData.company}
                    onChange={handleChange}
                    className={FIELD_CLASS}
                    placeholder={fr ? 'Nom de votre entreprise' : 'Company name'}
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="group/field">
                  <label htmlFor="projectType" className={LABEL_CLASS}>
                    {fr ? 'Type de projet' : 'Project type'}
                  </label>
                  <select id="projectType" name="projectType" value={formData.projectType} onChange={handleChange} className={FIELD_CLASS}>
                    <option value="">{fr ? 'Sélectionner...' : 'Select...'}</option>
                    {projectTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {fr ? type.label : type.labelEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="group/field">
                  <label htmlFor="budget" className={LABEL_CLASS}>
                    {fr ? 'Budget estimé' : 'Estimated budget'}
                  </label>
                  <select id="budget" name="budget" value={formData.budget} onChange={handleChange} className={FIELD_CLASS}>
                    <option value="">{fr ? 'Sélectionner...' : 'Select...'}</option>
                    {budgetRanges.map((range) => (
                      <option key={range.value} value={range.value}>
                        {fr ? range.label : range.labelEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="group/field">
                <label htmlFor="message" className={LABEL_CLASS}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className={`${FIELD_CLASS} resize-none`}
                  placeholder={fr ? 'Décrivez votre projet...' : 'Describe your project...'}
                />
              </div>

              <div className="group/field">
                <label htmlFor="attachment" className={`${LABEL_CLASS} flex items-center gap-2`}>
                  <PaperClipIcon className="h-4 w-4" />
                  {fr ? 'Pièce jointe (optionnel)' : 'Attachment (optional)'}
                </label>
                <input
                  type="file"
                  id="attachment"
                  name="attachment"
                  onChange={handleFileChange}
                  className={`${FIELD_CLASS} file:mr-4 file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-brand-600 hover:file:bg-brand-100`}
                />
                {formData.attachment && (
                  <p className="mt-2 text-xs text-neutral-600">
                    {fr ? 'Fichier sélectionné :' : 'Selected file:'} {formData.attachment.name}
                  </p>
                )}
                <p className="mt-2 text-xs text-neutral-500">
                  {fr
                    ? 'Le nom du fichier est transmis avec le message ; pour envoyer le fichier, utilisez email ou WhatsApp.'
                    : 'The file name is sent with the message; to send the file itself, use email or WhatsApp.'}
                </p>
              </div>

              <label
                htmlFor="consent"
                className="flex cursor-pointer items-start gap-3 rounded-2xl border border-neutral-200 bg-[#f8fafd] p-4 transition-colors duration-300 hover:border-brand-200"
              >
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  required
                  checked={formData.consent}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 rounded border-neutral-300 text-brand-500 focus:ring-2 focus:ring-brand-500/20"
                />
                <span className="text-sm leading-relaxed text-neutral-600">
                  {fr ? "J'accepte que mes données soient utilisées pour me recontacter *" : 'I agree that my data be used to contact me back *'}
                </span>
              </label>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full justify-center !rounded-2xl !border-0 !bg-accent-400 !text-ink shadow-[0_14px_36px_-12px_rgba(253,192,2,0.6)] hover:!bg-accent-300 disabled:opacity-70"
                disabled={isSubmitting}
                icon={!isSubmitting ? <RocketLaunchIcon className="h-4 w-4" /> : undefined}
                iconPosition="right"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" />
                    {fr ? 'Envoi en cours...' : 'Sending...'}
                  </>
                ) : fr ? (
                  'Envoyer le message'
                ) : (
                  'Send message'
                )}
              </Button>
            </form>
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
                  {fr ? 'Suivez-nous' : 'Follow us'}
                </p>
                <p className="mt-4 font-display text-2xl leading-snug">
                  {fr ? 'Restez au fil de nos actualités.' : 'Keep up with our news.'}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {socials.map(({ href, label, Icon, tone }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:shadow-lg ${tone}`}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    </li>
                  ))}
                </ul>

                <a
                  href={companyInfo.social.whatsappChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-400 transition-colors hover:text-accent-300"
                >
                  {fr ? 'Suivre le canal WhatsApp (annonces)' : 'Follow the WhatsApp channel (announcements)'}
                  <ArrowTopRightOnSquareIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <div className="mt-8 flex items-start gap-3 border-t border-white/[0.08] pt-6">
                  <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
                  <p className="text-sm leading-relaxed text-white/70">
                    {fr
                      ? 'Réponse sous 24 h en règle générale, avec un suivi prioritaire selon l’urgence de votre demande.'
                      : 'Response within 24 hours as a rule, with priority follow-up based on the urgency of your request.'}
                  </p>
                </div>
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

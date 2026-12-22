import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent, ReactNode } from 'react'
import { NavLink, useSearchParams } from 'react-router-dom'
import {
  ArrowPathIcon,
  CheckCircleIcon,
  EnvelopeIcon,
  ExclamationTriangleIcon,
  LinkIcon,
  RocketLaunchIcon,
} from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useCookies } from '../../contexts/CookieContext'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'
import { companyInfo } from '../../data/siteContent'
import {
  BUDGET_RANGES,
  CONTACT_PREFERENCES,
  PROJECT_STAGES,
  PROJECT_TYPES,
  TIMELINES,
  getMessageHint,
  isProjectType,
  optionLabel,
  type LocalizedOption,
} from '../../data/contactFormOptions'
import { sendContactEmail } from '../../utils/contactEmail'
import { buildWhatsAppChatUrl } from '../../utils/whatsapp'
import { scrollToSection } from '../../utils/scrollToSection'
import { WhatsAppIcon } from '../icons/SocialIcons'

const DRAFT_KEY = 'kobe-contact-draft'
const MESSAGE_MIN = 20
const MESSAGE_MAX = 5000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^\+?[\d\s().-]{8,20}$/

const FIELD_CLASS =
  'w-full rounded-2xl border bg-[#f8fafd] px-4 py-3 text-base text-ink transition-[border-color,background-color,box-shadow] duration-300 placeholder:text-neutral-400 hover:border-neutral-300 focus:bg-white focus:outline-none focus:ring-4 sm:text-sm'
const FIELD_OK = 'border-neutral-200 focus:border-brand-500 focus:ring-brand-500/10'
const FIELD_ERROR = 'border-red-300 bg-red-50/40 focus:border-red-400 focus:ring-red-500/10'

const LABEL_CLASS = 'mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500'

type FormState = {
  projectType: string
  projectStage: string
  budget: string
  timeline: string
  message: string
  docsLink: string
  name: string
  email: string
  phone: string
  company: string
  contactPreference: string
  consent: boolean
  website: string
}

type DraftFields = Omit<FormState, 'consent' | 'website'>
type ErrorKey = 'projectType' | 'message' | 'docsLink' | 'name' | 'email' | 'phone' | 'consent'
type Errors = Partial<Record<ErrorKey, string>>

const EMPTY_FORM: FormState = {
  projectType: '',
  projectStage: '',
  budget: '',
  timeline: '',
  message: '',
  docsLink: '',
  name: '',
  email: '',
  phone: '',
  company: '',
  contactPreference: 'email',
  consent: false,
  website: '',
}

/** Ordre de focus en cas d'erreur : suit l'ordre visuel du formulaire */
const ERROR_ORDER: ErrorKey[] = ['projectType', 'message', 'docsLink', 'name', 'email', 'phone', 'consent']

function readDraft(): Partial<DraftFields> {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const draft: Partial<DraftFields> = {}
    for (const key of Object.keys(EMPTY_FORM) as (keyof DraftFields)[]) {
      if (typeof parsed[key] === 'string') draft[key] = (parsed[key] as string).slice(0, MESSAGE_MAX)
    }
    return draft
  } catch {
    return {}
  }
}

function clearDraft() {
  try {
    sessionStorage.removeItem(DRAFT_KEY)
  } catch {
    // ignore
  }
}

function needsPhone(form: FormState) {
  return form.contactPreference === 'whatsapp' || form.contactPreference === 'phone'
}

function validate(form: FormState, fr: boolean): Errors {
  const errors: Errors = {}
  if (!form.projectType) {
    errors.projectType = fr ? 'Choisissez le type de projet.' : 'Choose a project type.'
  }
  if (form.message.trim().length < MESSAGE_MIN) {
    errors.message = fr
      ? `Décrivez votre besoin en quelques phrases (${MESSAGE_MIN} caractères minimum).`
      : `Describe your need in a few sentences (at least ${MESSAGE_MIN} characters).`
  }
  if (form.docsLink.trim() && !/^https?:\/\/\S+\.\S+/i.test(form.docsLink.trim())) {
    errors.docsLink = fr ? 'Le lien doit commencer par https://' : 'The link must start with https://'
  }
  if (form.name.trim().length < 2) {
    errors.name = fr ? 'Indiquez votre nom.' : 'Enter your name.'
  }
  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = fr ? 'Adresse email invalide.' : 'Invalid email address.'
  }
  if (needsPhone(form) && !PHONE_PATTERN.test(form.phone.trim())) {
    errors.phone = fr
      ? 'Indiquez un numéro valide avec l’indicatif (ex. +237…) pour être recontacté ainsi.'
      : 'Enter a valid number with country code (e.g. +237…) to be contacted this way.'
  } else if (form.phone.trim() && !PHONE_PATTERN.test(form.phone.trim())) {
    errors.phone = fr ? 'Numéro de téléphone invalide.' : 'Invalid phone number.'
  }
  if (!form.consent) {
    errors.consent = fr
      ? 'Votre accord est nécessaire pour que nous puissions vous répondre.'
      : 'Your consent is required so we can reply.'
  }
  return errors
}

function buildBriefText(form: FormState, fr: boolean): string {
  const lines = [
    fr ? 'Bonjour KOBE Corporation, voici ma demande de projet :' : 'Hello KOBE Corporation, here is my project request:',
    '',
    `${fr ? 'Type' : 'Type'} : ${optionLabel(PROJECT_TYPES, form.projectType, fr) || '—'}`,
    `${fr ? 'Stade' : 'Stage'} : ${optionLabel(PROJECT_STAGES, form.projectStage, fr) || '—'}`,
    `Budget : ${optionLabel(BUDGET_RANGES, form.budget, fr) || '—'}`,
    `${fr ? 'Délai' : 'Timeline'} : ${optionLabel(TIMELINES, form.timeline, fr) || '—'}`,
    form.company.trim() ? `${fr ? 'Entreprise' : 'Company'} : ${form.company.trim()}` : '',
    form.docsLink.trim() ? `${fr ? 'Documents' : 'Documents'} : ${form.docsLink.trim()}` : '',
    '',
    form.message.trim().slice(0, 1500),
    '',
    `— ${form.name.trim()}${form.email.trim() ? ` (${form.email.trim()})` : ''}`,
  ]
  return lines.filter((line, i, all) => line !== '' || all[i - 1] !== '').join('\n')
}

function ChipGroup({
  name,
  legend,
  options,
  value,
  onChange,
  fr,
  error,
  optional,
  columns = 'sm:grid-cols-3',
}: {
  name: keyof FormState
  legend: string
  options: readonly LocalizedOption[]
  value: string
  onChange: (name: keyof FormState, value: string) => void
  fr: boolean
  error?: string
  optional?: boolean
  columns?: string
}) {
  const errorId = `${name}-error`
  return (
    <fieldset aria-describedby={error ? errorId : undefined} aria-invalid={error ? true : undefined}>
      <legend className={LABEL_CLASS}>
        {legend}
        {optional ? (
          <span className="ml-1.5 normal-case tracking-normal text-neutral-400">({fr ? 'optionnel' : 'optional'})</span>
        ) : (
          ' *'
        )}
      </legend>
      <div className={`grid grid-cols-2 gap-2 ${columns}`}>
        {options.map((option) => {
          const id = `${name}-${option.value}`
          return (
            <label key={option.value} htmlFor={id} className="relative flex cursor-pointer">
              <input
                type="radio"
                id={id}
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(name, option.value)}
                className="peer sr-only"
              />
              <span
                className={`flex min-h-11 w-full items-center rounded-xl border px-3.5 py-2.5 text-sm font-medium leading-snug transition-[border-color,background-color,color,box-shadow] duration-200 peer-checked:border-brand-500 peer-checked:bg-brand-50 peer-checked:text-brand-700 peer-checked:shadow-[0_0_0_1px_rgba(0,113,252,0.45)] peer-focus-visible:ring-4 peer-focus-visible:ring-brand-500/20 ${
                  error
                    ? 'border-red-300 bg-red-50/40 text-neutral-700'
                    : 'border-neutral-200 bg-[#f8fafd] text-neutral-700 hover:border-brand-200 hover:bg-white'
                }`}
              >
                {fr ? option.fr : option.en}
              </span>
            </label>
          )
        })}
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </fieldset>
  )
}

function StepBlock({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="space-y-5 border-t border-neutral-100 pt-7 first:border-t-0 first:pt-0">
      <h3 className="flex items-center gap-3 font-display text-lg text-ink">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 font-display text-xs text-white">
          {n}
        </span>
        {title}
      </h3>
      {children}
    </section>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-2 text-xs font-medium text-red-600">
      {message}
    </p>
  )
}

export function ProjectBriefForm() {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const localize = useLocalizedPath()
  const { preferences } = useCookies()
  const [searchParams] = useSearchParams()

  const [form, setForm] = useState<FormState>(() => {
    const fromUrl = searchParams.get('type')
    const draft = readDraft()
    return {
      ...EMPTY_FORM,
      ...draft,
      ...(isProjectType(fromUrl) ? { projectType: fromUrl } : {}),
    }
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'failed'>('idle')

  useEffect(() => {
    if (status === 'success') return
    const draft: Partial<DraftFields> = {}
    for (const key of Object.keys(EMPTY_FORM) as (keyof FormState)[]) {
      const value = form[key]
      if (typeof value === 'string' && key !== 'website') draft[key as keyof DraftFields] = value
    }
    const hasContent = Object.entries(draft).some(([key, value]) => key !== 'contactPreference' && value.trim() !== '')
    try {
      if (hasContent) sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
      else sessionStorage.removeItem(DRAFT_KEY)
    } catch {
      // stockage indisponible : le formulaire fonctionne sans brouillon
    }
  }, [form, status])

  const update = (name: keyof FormState, value: string | boolean) => {
    const next = { ...form, [name]: value }
    setForm(next)
    if (submitted) setErrors(validate(next, fr))
    if (status === 'failed') setStatus('idle')
  }

  const handleInput = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') update(name as keyof FormState, (e.target as HTMLInputElement).checked)
    else update(name as keyof FormState, value)
  }

  const focusFirstError = (found: Errors) => {
    const first = ERROR_ORDER.find((key) => found[key])
    if (!first) return
    const target =
      first === 'projectType'
        ? document.getElementById(`projectType-${PROJECT_TYPES[0].value}`)
        : document.getElementById(first)
    target?.focus({ preventScroll: true })
    target?.closest('fieldset, div')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return

    setSubmitted(true)
    const found = validate(form, fr)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      focusFirstError(found)
      return
    }

    setStatus('sending')
    const result = await sendContactEmail({
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: form.company,
      projectType: optionLabel(PROJECT_TYPES, form.projectType, true),
      projectStage: optionLabel(PROJECT_STAGES, form.projectStage, true),
      budget: optionLabel(BUDGET_RANGES, form.budget, true),
      timeline: optionLabel(TIMELINES, form.timeline, true),
      contactPreference: optionLabel(CONTACT_PREFERENCES, form.contactPreference, true),
      docsLink: form.docsLink,
      language: language.toUpperCase(),
      message: form.message,
      website: form.website,
    })

    if (result.ok || result.reason === 'honeypot') {
      if (result.ok && preferences.analytics && typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', {
          project_type: form.projectType,
          budget_range: form.budget || 'unspecified',
          timeline: form.timeline || 'unspecified',
        })
      }
      clearDraft()
      setStatus('success')
      requestAnimationFrame(() => scrollToSection('form'))
      return
    }

    // Les données restent dans le formulaire : le visiteur peut basculer sur WhatsApp ou email sans rien retaper
    setStatus('failed')
  }

  const resetForm = () => {
    setForm({ ...EMPTY_FORM })
    setErrors({})
    setSubmitted(false)
    setStatus('idle')
  }

  const briefText = buildBriefText(form, fr)
  const whatsappBriefUrl = buildWhatsAppChatUrl(companyInfo.contact.phone, briefText)
  const mailtoUrl = `mailto:${companyInfo.contact.email}?subject=${encodeURIComponent(
    `${fr ? 'Demande de projet' : 'Project request'} — ${optionLabel(PROJECT_TYPES, form.projectType, fr) || 'KOBE'}`,
  )}&body=${encodeURIComponent(briefText)}`

  const requiredDone = [
    Boolean(form.projectType),
    form.message.trim().length >= MESSAGE_MIN,
    form.name.trim().length >= 2,
    EMAIL_PATTERN.test(form.email.trim()),
    !needsPhone(form) || PHONE_PATTERN.test(form.phone.trim()),
    form.consent,
  ]
  const progress = Math.round((requiredDone.filter(Boolean).length / requiredDone.length) * 100)
  const messageLength = form.message.trim().length

  if (status === 'success') {
    const prefLabel =
      form.contactPreference === 'whatsapp'
        ? 'WhatsApp'
        : form.contactPreference === 'phone'
          ? fr
            ? 'téléphone'
            : 'phone'
          : 'email'
    return (
      <div role="status" className="py-4 text-center sm:py-8">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600 ring-8 ring-green-50/60">
          <CheckCircleIcon className="h-9 w-9" />
        </span>
        <h3 className="mt-6 font-display text-2xl text-ink sm:text-3xl">
          {fr ? `Merci ${form.name.trim().split(' ')[0]}, votre demande est bien partie !` : `Thanks ${form.name.trim().split(' ')[0]}, your request is on its way!`}
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-base">
          {fr
            ? `Nous étudions votre projet et revenons vers vous par ${prefLabel}, sous 24 h en règle générale. La première consultation est gratuite.`
            : `We are reviewing your project and will get back to you by ${prefLabel}, usually within 24 hours. The first consultation is free.`}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappBriefUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-95"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {fr ? 'Accélérer sur WhatsApp' : 'Speed things up on WhatsApp'}
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-neutral-200 px-6 py-3 text-sm font-semibold text-neutral-700 transition hover:border-brand-300 hover:text-brand-600"
          >
            <ArrowPathIcon className="h-4 w-4" />
            {fr ? 'Envoyer une autre demande' : 'Send another request'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8 flex items-center gap-4" aria-hidden="true">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-400 transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="font-display text-xs tabular-nums text-neutral-500">{progress}%</span>
      </div>

      {status === 'failed' && (
        <div role="alert" className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <ExclamationTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div className="min-w-0">
              <p className="font-semibold text-amber-900">
                {fr ? 'L’envoi automatique n’a pas abouti.' : 'Automatic sending did not go through.'}
              </p>
              <p className="mt-1 text-sm text-amber-800">
                {fr
                  ? 'Rien n’est perdu : envoyez la même demande en un clic, déjà rédigée.'
                  : 'Nothing is lost: send the same request in one click, already written.'}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={whatsappBriefUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-95"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {fr ? 'Envoyer via WhatsApp' : 'Send via WhatsApp'}
                </a>
                <a
                  href={mailtoUrl}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-amber-300 bg-white px-5 py-2.5 text-sm font-semibold text-amber-900 transition hover:border-amber-400"
                >
                  <EnvelopeIcon className="h-4 w-4" />
                  {fr ? 'Envoyer par email' : 'Send by email'}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="relative space-y-7">
        <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleInput} />
        </div>

        <StepBlock n="01" title={fr ? 'Votre projet' : 'Your project'}>
          <ChipGroup
            name="projectType"
            legend={fr ? 'De quoi avez-vous besoin ?' : 'What do you need?'}
            options={PROJECT_TYPES}
            value={form.projectType}
            onChange={update}
            fr={fr}
            error={errors.projectType}
            columns="sm:grid-cols-3 lg:grid-cols-4"
          />
          <ChipGroup
            name="projectStage"
            legend={fr ? 'Où en êtes-vous ?' : 'Where are you at?'}
            options={PROJECT_STAGES}
            value={form.projectStage}
            onChange={update}
            fr={fr}
            optional
          />
          <div className="grid gap-7 lg:grid-cols-2">
            <ChipGroup
              name="budget"
              legend={fr ? 'Budget estimé' : 'Estimated budget'}
              options={BUDGET_RANGES}
              value={form.budget}
              onChange={update}
              fr={fr}
              optional
              columns="sm:grid-cols-2"
            />
            <ChipGroup
              name="timeline"
              legend={fr ? 'Délai souhaité' : 'Desired timeline'}
              options={TIMELINES}
              value={form.timeline}
              onChange={update}
              fr={fr}
              optional
              columns="sm:grid-cols-2"
            />
          </div>
        </StepBlock>

        <StepBlock n="02" title={fr ? 'Décrivez votre besoin' : 'Describe your need'}>
          <div>
            <label htmlFor="message" className={LABEL_CLASS}>
              {fr ? 'Votre message' : 'Your message'} *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              maxLength={MESSAGE_MAX}
              value={form.message}
              onChange={handleInput}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby="message-help message-error"
              className={`${FIELD_CLASS} ${errors.message ? FIELD_ERROR : FIELD_OK} resize-y`}
              placeholder={getMessageHint(form.projectType, fr)}
            />
            <div id="message-help" className="mt-2 flex items-center justify-between gap-3 text-xs text-neutral-500">
              <span>
                {fr
                  ? 'Objectifs, public visé, fonctionnalités clés, exemples de sites que vous aimez…'
                  : 'Goals, audience, key features, examples of sites you like…'}
              </span>
              <span className={`shrink-0 tabular-nums ${messageLength >= MESSAGE_MIN ? 'text-green-600' : ''}`}>
                {messageLength < MESSAGE_MIN ? `${messageLength}/${MESSAGE_MIN}` : '✓'}
              </span>
            </div>
            <FieldError id="message-error" message={errors.message} />
          </div>

          <div>
            <label htmlFor="docsLink" className={`${LABEL_CLASS} flex items-center gap-2`}>
              <LinkIcon className="h-4 w-4" />
              {fr ? 'Lien vers vos documents' : 'Link to your documents'}
              <span className="normal-case tracking-normal text-neutral-400">({fr ? 'optionnel' : 'optional'})</span>
            </label>
            <input
              type="url"
              id="docsLink"
              name="docsLink"
              inputMode="url"
              value={form.docsLink}
              onChange={handleInput}
              aria-invalid={errors.docsLink ? true : undefined}
              aria-describedby="docsLink-help docsLink-error"
              className={`${FIELD_CLASS} ${errors.docsLink ? FIELD_ERROR : FIELD_OK}`}
              placeholder="https://drive.google.com/…"
            />
            <p id="docsLink-help" className="mt-2 text-xs text-neutral-500">
              {fr
                ? 'Cahier des charges, maquettes, logo… via Google Drive, Dropbox, Figma, etc. Vous pouvez aussi nous les envoyer ensuite par email ou WhatsApp.'
                : 'Specs, mockups, logo… via Google Drive, Dropbox, Figma, etc. You can also send them later by email or WhatsApp.'}
            </p>
            <FieldError id="docsLink-error" message={errors.docsLink} />
          </div>
        </StepBlock>

        <StepBlock n="03" title={fr ? 'Vos coordonnées' : 'Your details'}>
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="name" className={LABEL_CLASS}>
                {fr ? 'Nom complet' : 'Full name'} *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                autoComplete="name"
                value={form.name}
                onChange={handleInput}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby="name-error"
                className={`${FIELD_CLASS} ${errors.name ? FIELD_ERROR : FIELD_OK}`}
                placeholder={fr ? 'Votre nom' : 'Your name'}
              />
              <FieldError id="name-error" message={errors.name} />
            </div>
            <div>
              <label htmlFor="email" className={LABEL_CLASS}>
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                inputMode="email"
                value={form.email}
                onChange={handleInput}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby="email-error"
                className={`${FIELD_CLASS} ${errors.email ? FIELD_ERROR : FIELD_OK}`}
                placeholder={fr ? 'vous@entreprise.com' : 'you@company.com'}
              />
              <FieldError id="email-error" message={errors.email} />
            </div>
          </div>

          <ChipGroup
            name="contactPreference"
            legend={fr ? 'Comment préférez-vous être recontacté ?' : 'How would you like us to reach you?'}
            options={CONTACT_PREFERENCES}
            value={form.contactPreference}
            onChange={update}
            fr={fr}
            optional
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="phone" className={LABEL_CLASS}>
                {fr ? 'Téléphone / WhatsApp' : 'Phone / WhatsApp'}
                {needsPhone(form) ? (
                  ' *'
                ) : (
                  <span className="ml-1.5 normal-case tracking-normal text-neutral-400">({fr ? 'optionnel' : 'optional'})</span>
                )}
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required={needsPhone(form)}
                autoComplete="tel"
                inputMode="tel"
                value={form.phone}
                onChange={handleInput}
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby="phone-error"
                className={`${FIELD_CLASS} ${errors.phone ? FIELD_ERROR : FIELD_OK}`}
                placeholder="+237 6XX XXX XXX"
              />
              <FieldError id="phone-error" message={errors.phone} />
            </div>
            <div>
              <label htmlFor="company" className={LABEL_CLASS}>
                {fr ? 'Entreprise' : 'Company'}
                <span className="ml-1.5 normal-case tracking-normal text-neutral-400">({fr ? 'optionnel' : 'optional'})</span>
              </label>
              <input
                type="text"
                id="company"
                name="company"
                autoComplete="organization"
                value={form.company}
                onChange={handleInput}
                className={`${FIELD_CLASS} ${FIELD_OK}`}
                placeholder={fr ? 'Nom de votre entreprise' : 'Company name'}
              />
            </div>
          </div>
        </StepBlock>

        <div className="space-y-4 border-t border-neutral-100 pt-7">
          <div>
            <label
              htmlFor="consent"
              className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors duration-300 ${
                errors.consent ? 'border-red-300 bg-red-50/40' : 'border-neutral-200 bg-[#f8fafd] hover:border-brand-200'
              }`}
            >
              <input
                type="checkbox"
                id="consent"
                name="consent"
                required
                checked={form.consent}
                onChange={handleInput}
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby="consent-error"
                className="mt-0.5 h-5 w-5 shrink-0 rounded border-neutral-300 text-brand-500 focus:ring-2 focus:ring-brand-500/20"
              />
              <span className="text-sm leading-relaxed text-neutral-600">
                {fr
                  ? "J'accepte que mes données soient utilisées uniquement pour répondre à ma demande, conformément à la "
                  : 'I agree that my data will be used solely to respond to my request, in accordance with the '}
                <NavLink
                  to={localize('/privacy')}
                  onClick={(e) => e.stopPropagation()}
                  className="font-semibold text-brand-600 underline-offset-4 hover:underline"
                >
                  {fr ? 'Politique de confidentialité' : 'Privacy Policy'}
                </NavLink>
                {' *'}
              </span>
            </label>
            <FieldError id="consent-error" message={errors.consent} />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-accent-400 px-6 py-4 text-base font-semibold text-ink shadow-[0_14px_36px_-12px_rgba(253,192,2,0.6)] transition hover:bg-accent-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-accent-400/40 disabled:cursor-wait disabled:opacity-70"
          >
            {status === 'sending' ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" aria-hidden="true" />
                {fr ? 'Envoi en cours…' : 'Sending…'}
              </>
            ) : (
              <>
                {fr ? 'Envoyer ma demande de projet' : 'Send my project request'}
                <RocketLaunchIcon className="h-5 w-5" />
              </>
            )}
          </button>

          <p className="text-center text-xs leading-relaxed text-neutral-500">
            {fr
              ? 'Première consultation gratuite · Devis personnalisé gratuit · Réponse sous 24 h en règle générale'
              : 'Free first consultation · Free personalized quote · Usually answered within 24 hours'}
          </p>
        </div>
      </form>
    </div>
  )
}

import emailjs from '@emailjs/browser'

/** Les champs de qualification sont attendus sous forme de libellés lisibles (pas de codes). */
export type ContactFormPayload = {
  name: string
  email: string
  phone: string
  company: string
  projectType: string
  projectStage?: string
  budget: string
  timeline?: string
  contactPreference?: string
  docsLink?: string
  language?: string
  message: string
  /** Honeypot — doit rester vide */
  website?: string
}

export type ContactSendResult =
  | { ok: true }
  | { ok: false; reason: 'not_configured' | 'honeypot' | 'send_failed' }

const BASIC_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function sanitizeField(value: string, maxLength: number): string {
  // Retire les caractères de contrôle invisibles (sauf sauts de ligne / tabulations)
  let cleaned = ''
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i)
    if (code >= 32 || code === 9 || code === 10 || code === 13) {
      cleaned += value[i]
    }
  }
  return cleaned.trim().slice(0, maxLength)
}

function getEmailJsBase() {
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
  if (!publicKey || !serviceId) return null
  return { publicKey, serviceId }
}

function getEmailJsConfig() {
  const base = getEmailJsBase()
  const templateId = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID?.trim()
  if (!base || !templateId) return null
  return { ...base, templateId }
}

function getNewsletterConfig() {
  const base = getEmailJsBase()
  const templateId = import.meta.env.VITE_EMAILJS_NEWSLETTER_TEMPLATE_ID?.trim()
  if (!base || !templateId) return null
  return { ...base, templateId }
}

export function isContactEmailConfigured(): boolean {
  return getEmailJsConfig() !== null
}

export function isNewsletterConfigured(): boolean {
  return getNewsletterConfig() !== null
}

/**
 * Envoie le message via EmailJS.
 * Template attendu (params) :
 * subject, from_name, from_email, phone, company, project_type, project_stage, budget,
 * timeline, contact_preference, docs_link, language, message, reply_to
 * `message` contient aussi un récapitulatif complet : un template n'utilisant que {{message}} reçoit tout.
 */
export async function sendContactEmail(
  payload: ContactFormPayload
): Promise<ContactSendResult> {
  if (payload.website?.trim()) {
    return { ok: false, reason: 'honeypot' }
  }

  const config = getEmailJsConfig()
  if (!config) {
    return { ok: false, reason: 'not_configured' }
  }

  const cleanName = sanitizeField(payload.name, 120)
  const cleanEmail = sanitizeField(payload.email, 254)
  const cleanMessage = sanitizeField(payload.message, 5000)

  if (!cleanName || !BASIC_EMAIL_PATTERN.test(cleanEmail) || !cleanMessage) {
    return { ok: false, reason: 'send_failed' }
  }

  const fields = {
    phone: sanitizeField(payload.phone, 40) || '—',
    company: sanitizeField(payload.company, 120) || '—',
    project_type: sanitizeField(payload.projectType, 80) || '—',
    project_stage: sanitizeField(payload.projectStage ?? '', 80) || '—',
    budget: sanitizeField(payload.budget, 60) || '—',
    timeline: sanitizeField(payload.timeline ?? '', 60) || '—',
    contact_preference: sanitizeField(payload.contactPreference ?? '', 40) || '—',
    docs_link: sanitizeField(payload.docsLink ?? '', 500) || '—',
    language: sanitizeField(payload.language ?? '', 10) || '—',
  }

  const summary = [
    'NOUVELLE DEMANDE DE PROJET',
    `Type : ${fields.project_type}`,
    `Stade : ${fields.project_stage}`,
    `Budget : ${fields.budget}`,
    `Délai : ${fields.timeline}`,
    `Contact préféré : ${fields.contact_preference}`,
    `Nom : ${cleanName}`,
    `Email : ${cleanEmail}`,
    `Téléphone : ${fields.phone}`,
    `Entreprise : ${fields.company}`,
    `Documents : ${fields.docs_link}`,
    `Langue du site : ${fields.language}`,
    '',
    '— Message —',
    cleanMessage,
  ].join('\n')

  try {
    await emailjs.send(
      config.serviceId,
      config.templateId,
      {
        subject: `Nouveau projet — ${fields.project_type} — ${cleanName}`,
        from_name: cleanName,
        from_email: cleanEmail,
        ...fields,
        message: summary,
        reply_to: cleanEmail,
      },
      { publicKey: config.publicKey }
    )
    return { ok: true }
  } catch {
    return { ok: false, reason: 'send_failed' }
  }
}

/**
 * Inscription newsletter via EmailJS.
 * Template attendu (params) : user_email, email, reply_to
 */
export async function sendNewsletterEmail(
  email: string,
  honeypot?: string
): Promise<ContactSendResult> {
  if (honeypot?.trim()) {
    return { ok: false, reason: 'honeypot' }
  }

  const config = getNewsletterConfig()
  if (!config) {
    return { ok: false, reason: 'not_configured' }
  }

  const trimmed = sanitizeField(email, 254)
  if (!trimmed || !BASIC_EMAIL_PATTERN.test(trimmed)) {
    return { ok: false, reason: 'send_failed' }
  }

  try {
    await emailjs.send(
      config.serviceId,
      config.templateId,
      {
        user_email: trimmed,
        email: trimmed,
        reply_to: trimmed,
      },
      { publicKey: config.publicKey }
    )
    return { ok: true }
  } catch {
    return { ok: false, reason: 'send_failed' }
  }
}

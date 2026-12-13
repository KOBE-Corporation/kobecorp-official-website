import emailjs from '@emailjs/browser'

export type ContactFormPayload = {
  name: string
  email: string
  phone: string
  company: string
  projectType: string
  budget: string
  message: string
  attachmentName?: string
  /** Honeypot — doit rester vide */
  website?: string
}

export type ContactSendResult =
  | { ok: true }
  | { ok: false; reason: 'not_configured' | 'honeypot' | 'send_failed' }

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
 * from_name, from_email, phone, company, project_type, budget, message, reply_to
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

  const messageParts = [payload.message.trim()]
  if (payload.attachmentName) {
    messageParts.push(`\n\n[Pièce jointe mentionnée : ${payload.attachmentName}]`)
  }

  try {
    await emailjs.send(
      config.serviceId,
      config.templateId,
      {
        from_name: payload.name.trim(),
        from_email: payload.email.trim(),
        phone: payload.phone.trim() || '—',
        company: payload.company.trim() || '—',
        project_type: payload.projectType.trim() || '—',
        budget: payload.budget.trim() || '—',
        message: messageParts.join(''),
        reply_to: payload.email.trim(),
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

  const trimmed = email.trim()
  if (!trimmed) {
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

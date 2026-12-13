/** Normalise un téléphone vers le format wa.me (chiffres uniquement, avec indicatif). */
export function toWhatsAppDigits(phone: string): string {
  return phone.replace(/\D/g, '')
}

/** Lien chat WhatsApp 1:1 (pas un canal). */
export function buildWhatsAppChatUrl(phone: string, message?: string): string {
  const digits = toWhatsAppDigits(phone)
  const base = `https://wa.me/${digits}`
  if (!message?.trim()) return base
  return `${base}?text=${encodeURIComponent(message.trim())}`
}

export type LocalizedOption<V extends string = string> = { value: V; fr: string; en: string }

export const PROJECT_TYPES = [
  { value: 'web', fr: 'Site ou application web', en: 'Website or web app' },
  { value: 'mobile', fr: 'Application mobile', en: 'Mobile app' },
  { value: 'saas', fr: 'Forfait SaaS (Pro, Good Deal, Ultra)', en: 'SaaS plan (Pro, Good Deal, Ultra)' },
  { value: 'hosting', fr: 'Hébergement & infrastructure', en: 'Hosting & infrastructure' },
  { value: 'consulting', fr: 'Consultation & audit', en: 'Consulting & audit' },
  { value: 'training', fr: 'Formation & bootcamp', en: 'Training & bootcamp' },
  { value: 'other', fr: 'Autre besoin', en: 'Something else' },
] as const satisfies readonly LocalizedOption[]

export type ProjectType = (typeof PROJECT_TYPES)[number]['value']

export const PROJECT_STAGES = [
  { value: 'idea', fr: "J'ai une idée", en: 'Just an idea' },
  { value: 'specs', fr: 'Cahier des charges prêt', en: 'Specs ready' },
  { value: 'existing', fr: 'Projet existant à améliorer', en: 'Existing project to improve' },
] as const satisfies readonly LocalizedOption[]

export const BUDGET_RANGES = [
  { value: '<500k', fr: '< 500 000 FCFA', en: '< 500,000 FCFA' },
  { value: '500k-1m', fr: '500 000 – 1 M FCFA', en: '500,000 – 1M FCFA' },
  { value: '1m-5m', fr: '1 – 5 M FCFA', en: '1 – 5M FCFA' },
  { value: '5m-10m', fr: '5 – 10 M FCFA', en: '5 – 10M FCFA' },
  { value: '>10m', fr: '> 10 M FCFA', en: '> 10M FCFA' },
  { value: 'unknown', fr: 'Je ne sais pas encore', en: 'Not sure yet' },
] as const satisfies readonly LocalizedOption[]

export const TIMELINES = [
  { value: 'asap', fr: 'Dès que possible', en: 'As soon as possible' },
  { value: '1-3m', fr: 'Dans 1 à 3 mois', en: 'Within 1–3 months' },
  { value: '3m+', fr: 'Dans plus de 3 mois', en: 'In 3+ months' },
  { value: 'flexible', fr: 'Flexible', en: 'Flexible' },
] as const satisfies readonly LocalizedOption[]

export const CONTACT_PREFERENCES = [
  { value: 'email', fr: 'Email', en: 'Email' },
  { value: 'whatsapp', fr: 'WhatsApp', en: 'WhatsApp' },
  { value: 'phone', fr: 'Appel téléphonique', en: 'Phone call' },
] as const satisfies readonly LocalizedOption[]

export type ContactPreference = (typeof CONTACT_PREFERENCES)[number]['value']

const MESSAGE_HINTS: Record<ProjectType | 'default', { fr: string; en: string }> = {
  web: {
    fr: 'Ex. : site vitrine pour mon restaurant avec réservation en ligne, en français et en anglais…',
    en: 'E.g. a showcase website for my restaurant with online booking, in French and English…',
  },
  mobile: {
    fr: 'Ex. : application Android / iOS de livraison avec paiement Mobile Money…',
    en: 'E.g. an Android / iOS delivery app with Mobile Money payments…',
  },
  saas: {
    fr: 'Ex. : forfait qui vous intéresse, nombre d’utilisateurs, modules dont vous avez besoin…',
    en: 'E.g. the plan you are interested in, number of users, modules you need…',
  },
  hosting: {
    fr: 'Ex. : site ou application à héberger, trafic estimé, nom de domaine, emails professionnels…',
    en: 'E.g. the site or app to host, expected traffic, domain name, professional emails…',
  },
  consulting: {
    fr: 'Ex. : audit de sécurité de notre application, conseil sur l’architecture, choix technologiques…',
    en: 'E.g. a security audit of our app, architecture advice, technology choices…',
  },
  training: {
    fr: 'Ex. : formation en développement web pour une équipe de 8 personnes…',
    en: 'E.g. web development training for a team of 8…',
  },
  other: {
    fr: 'Décrivez votre besoin, vos objectifs et vos contraintes…',
    en: 'Describe your need, your goals and your constraints…',
  },
  default: {
    fr: 'Décrivez votre projet : objectifs, public visé, fonctionnalités clés, contraintes…',
    en: 'Describe your project: goals, audience, key features, constraints…',
  },
}

export function getMessageHint(type: string, fr: boolean): string {
  const hint = MESSAGE_HINTS[type as ProjectType] ?? MESSAGE_HINTS.default
  return fr ? hint.fr : hint.en
}

export function optionLabel(options: readonly LocalizedOption[], value: string, fr: boolean): string {
  const option = options.find((o) => o.value === value)
  if (!option) return ''
  return fr ? option.fr : option.en
}

export function isProjectType(value: string | null): value is ProjectType {
  return PROJECT_TYPES.some((o) => o.value === value)
}

/** Slugs de `servicesPageContent` → type de projet pré-sélectionné sur /contact */
export const SERVICE_SLUG_TO_PROJECT_TYPE: Record<string, ProjectType> = {
  'developpement-logiciel': 'web',
  'hebergement-infrastructure': 'hosting',
  'consultation-audit': 'consulting',
  'formation-bootcamp': 'training',
}

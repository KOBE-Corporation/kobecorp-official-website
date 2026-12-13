import { createElement, type ReactNode } from 'react'
import {
  CodeBracketIcon,
  ServerIcon,
  ChartBarIcon,
  AcademicCapIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  RocketLaunchIcon,
} from '@heroicons/react/24/outline'

export const serviceImages = {
  'developpement-logiciel': [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80&auto=format',
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop&q=80&auto=format',
  ],
  'hebergement-infrastructure': [
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop&q=80&auto=format',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop&q=80&auto=format',
  ],
  'consultation-audit': [
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80&auto=format',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&q=80&auto=format',
  ],
  'formation-bootcamp': [
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop&q=80&auto=format',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop&q=80&auto=format',
  ],
} as const

export const sectionIdMap: Record<string, string> = {
  'developpement-logiciel': 'development',
  'hebergement-infrastructure': 'hosting',
  'consultation-audit': 'consultation',
  'formation-bootcamp': 'training',
}

export type ServiceDetail = {
  id: string
  icon: ReactNode
  title: string
  description: string
  sections?: Array<{ subtitle: string; content: string; icon: ReactNode }>
  guarantees?: string[]
  features?: string[]
  plans?: Array<{ name: string; desc: string; features?: string[] }>
  services?: string[]
  deliverables?: string[]
  programs?: string[]
  formats?: string[]
}

export function getServiceDetails(language: 'fr' | 'en'): ServiceDetail[] {
  return [
    {
      id: 'developpement-logiciel',
      icon: createElement(CodeBracketIcon, { className: 'h-8 w-8 text-brand-500' }),
      title: language === 'fr' ? 'Développement de Logiciels Sur Mesure' : 'Custom Software Development',
      description: language === 'fr'
        ? "Nous transformons vos idées en solutions logicielles performantes, évolutives et sécurisées. De la conception à la mise en production, notre équipe d'experts vous accompagne à chaque étape."
        : 'We transform your ideas into performant, scalable and secure software solutions. From design to production, our team of experts accompanies you at every step.',
      sections: [
        {
          subtitle: language === 'fr' ? 'Pour les Individus' : 'For Individuals',
          content: language === 'fr'
            ? "Applications personnelles, sites web portfolio, outils d'automatisation adaptés à vos besoins individuels. Solutions légères et performantes pour vos projets personnels."
            : 'Personal applications, portfolio websites, automation tools tailored to your individual needs. Lightweight and performant solutions for your personal projects.',
          icon: createElement(UserGroupIcon, { className: 'h-5 w-5 text-brand-500' }),
        },
        {
          subtitle: language === 'fr' ? 'Pour les PME' : 'For SMEs',
          content: language === 'fr'
            ? "Solutions de gestion d'entreprise, CRM, systèmes de facturation, applications métier pour optimiser vos opérations. ROI mesurable et amélioration de la productivité."
            : 'Business management solutions, CRM, billing systems, business applications to optimize your operations. Measurable ROI and productivity improvement.',
          icon: createElement(RocketLaunchIcon, { className: 'h-5 w-5 text-brand-500' }),
        },
        {
          subtitle: language === 'fr' ? 'Pour les Grandes Entreprises' : 'For Large Enterprises',
          content: language === 'fr'
            ? "Architectures complexes, intégrations système, applications d'entreprise évolutives et sécurisées. Support dédié et engagements de service définis au contrat."
            : 'Complex architectures, system integrations, scalable and secure enterprise applications. Dedicated support and service commitments defined in the contract.',
          icon: createElement(ShieldCheckIcon, { className: 'h-5 w-5 text-brand-500' }),
        },
      ],
      guarantees: [
        language === 'fr' ? 'Revue de code systématique' : 'Systematic code review',
        language === 'fr' ? 'Tests automatisés sur les livraisons clés' : 'Automated tests on key deliveries',
        language === 'fr' ? 'Documentation de projet livrée' : 'Project documentation delivered',
        language === 'fr' ? 'Support post-lancement inclus (durée au contrat)' : 'Post-launch support included (duration in contract)',
        language === 'fr' ? 'Formation des équipes utilisatrices' : 'End-user team training',
        language === 'fr' ? 'Objectifs de performance définis ensemble' : 'Performance goals defined together',
      ],
    },
    {
      id: 'hebergement-infrastructure',
      icon: createElement(ServerIcon, { className: 'h-8 w-8 text-brand-500' }),
      title: language === 'fr' ? 'Hébergement & Infrastructure Cloud' : 'Hosting & Cloud Infrastructure',
      description: language === 'fr'
        ? "Infrastructure cloud sécurisée pour vos applications : monitoring, sauvegardes et support technique réactif, avec des objectifs de disponibilité fixés au contrat."
        : 'Secure cloud infrastructure for your applications: monitoring, backups and responsive technical support, with availability targets set in the contract.',
      features: [
        language === 'fr' ? 'Hébergement sécurisé avec SSL/TLS' : 'Secure hosting with SSL/TLS',
        language === 'fr' ? 'Sauvegardes automatiques quotidiennes' : 'Daily automatic backups',
        language === 'fr' ? 'Monitoring avec alertes proactives' : 'Monitoring with proactive alerts',
        language === 'fr' ? 'Scalabilité selon la charge' : 'Scalability based on load',
        language === 'fr' ? 'Support technique dédié en heures ouvrables' : 'Dedicated technical support during business hours',
        language === 'fr' ? 'Objectifs de disponibilité au contrat (SLA)' : 'Availability targets in contract (SLA)',
        language === 'fr' ? 'CDN disponible selon le forfait' : 'CDN available depending on plan',
        language === 'fr' ? 'Bonnes pratiques sécurité et conformité' : 'Security best practices and compliance',
      ],
      plans: [
        {
          name: 'Starter',
          desc: language === 'fr' ? 'Pour petits projets et startups' : 'For small projects and startups',
          features: ['10GB storage', '100GB bandwidth', 'Email support'],
        },
        {
          name: 'Business',
          desc: language === 'fr' ? 'Pour PME en croissance' : 'For growing SMEs',
          features: ['100GB storage', '1TB bandwidth', 'Priority support'],
        },
        {
          name: 'Enterprise',
          desc: language === 'fr' ? 'Pour grandes structures' : 'For large organizations',
          features: ['Unlimited storage', 'Unlimited bandwidth', 'Dedicated support'],
        },
        {
          name: 'Custom',
          desc: language === 'fr' ? 'Solutions personnalisées' : 'Custom solutions',
          features: ['Tailored infrastructure', 'Custom SLA', 'Dedicated team'],
        },
      ],
      guarantees: [
        language === 'fr' ? 'SLA adapté à votre offre' : 'SLA tailored to your plan',
        language === 'fr' ? 'Canaux de support réactifs' : 'Responsive support channels',
        language === 'fr' ? 'Aide à la migration' : 'Migration assistance',
        language === 'fr' ? 'Sauvegardes incluses' : 'Backups included',
      ],
    },
    {
      id: 'consultation-audit',
      icon: createElement(ChartBarIcon, { className: 'h-8 w-8 text-brand-500' }),
      title: language === 'fr' ? 'Consultation Technique & Audit IT' : 'Technical Consultation & IT Audit',
      description: language === 'fr'
        ? 'Audit de votre infrastructure, analyse de vos besoins et recommandations pour optimiser performances et coûts. Approche méthodique, livrables clairs.'
        : 'Infrastructure audit, needs analysis and recommendations to optimize performance and costs. Methodical approach, clear deliverables.',
      services: [
        language === 'fr' ? 'Audit complet de votre infrastructure existante' : 'Complete audit of existing infrastructure',
        language === 'fr' ? 'Analyse des besoins et recommandations stratégiques' : 'Needs analysis and strategic recommendations',
        language === 'fr' ? 'Roadmap technologique sur 12-24 mois' : 'Technology roadmap for 12-24 months',
        language === 'fr' ? 'Optimisation de performance et coûts' : 'Performance and cost optimization',
        language === 'fr' ? 'Conseil en architecture logicielle' : 'Software architecture consulting',
        language === 'fr' ? 'Évaluation de sécurité et conformité' : 'Security and compliance assessment',
        language === 'fr' ? 'Analyse de la dette technique' : 'Technical debt analysis',
        language === 'fr' ? "Recommandations d'outils et technologies" : 'Tools and technology recommendations',
      ],
      deliverables: [
        language === 'fr' ? "Rapport d'audit détaillé" : 'Detailed audit report',
        language === 'fr' ? 'Roadmap priorisée avec budget' : 'Prioritized roadmap with budget',
        language === 'fr' ? 'Présentation executive summary' : 'Executive summary presentation',
        language === 'fr' ? "Plan d'action immédiat" : 'Immediate action plan',
      ],
      guarantees: [
        language === 'fr' ? 'Délai d’audit cadré dès le brief' : 'Audit timeline set from the brief',
        language === 'fr' ? 'Expertise terrain documentée' : 'Documented field expertise',
        language === 'fr' ? 'Recommandations actionnables' : 'Actionable recommendations',
        language === 'fr' ? 'Point de suivi post-audit' : 'Post-audit follow-up session',
      ],
    },
    {
      id: 'formation-bootcamp',
      icon: createElement(AcademicCapIcon, { className: 'h-8 w-8 text-brand-500' }),
      title: language === 'fr' ? 'Formation Professionnelle & Bootcamps' : 'Professional Training & Bootcamps',
      description: language === 'fr'
        ? 'Programmes de formation intensifs pour développer les compétences techniques de vos équipes. Approche pratique avec projets concrets et mentorat personnalisé.'
        : "Intensive training programs to develop your teams' technical skills. Practical approach with concrete projects and personalized mentoring.",
      programs: [
        language === 'fr' ? 'Développement Web Full-Stack' : 'Full-Stack Web Development',
        language === 'fr' ? 'Développement Mobile (React Native, Flutter)' : 'Mobile Development (React Native, Flutter)',
        language === 'fr' ? 'DevOps & Cloud Computing (AWS, Azure, GCP)' : 'DevOps & Cloud Computing (AWS, Azure, GCP)',
        language === 'fr' ? 'Cybersécurité & Ethical Hacking' : 'Cybersecurity & Ethical Hacking',
        language === 'fr' ? 'Data Science & Intelligence Artificielle' : 'Data Science & Artificial Intelligence',
        language === 'fr' ? 'Gestion de projet Agile & Scrum' : 'Agile & Scrum Project Management',
      ],
      formats: [
        language === 'fr' ? 'Bootcamps intensifs (8-12 semaines)' : 'Intensive bootcamps (8-12 weeks)',
        language === 'fr' ? 'Formations à la carte sur mesure' : 'Custom tailored training',
        language === 'fr' ? 'Formations en entreprise (on-site/remote)' : 'Corporate training (on-site/remote)',
        language === 'fr' ? 'Mentorat individuel et coaching' : 'Individual mentoring and coaching',
        language === 'fr' ? 'Workshops et masterclasses' : 'Workshops and masterclasses',
      ],
      guarantees: [
        language === 'fr' ? 'Attestation de formation délivrée' : 'Training certificate issued',
        language === 'fr' ? 'Projets concrets pour le portfolio' : 'Concrete projects for your portfolio',
        language === 'fr' ? 'Suivi post-formation inclus' : 'Post-training follow-up included',
        language === 'fr' ? 'Accompagnement vers l’emploi' : 'Career support toward employment',
      ],
    },
  ]
}

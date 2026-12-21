type Language = 'fr' | 'en'

export type { Language }

export const translations = {
  fr: {
    // Navigation
    nav: {
      home: 'Accueil',
      services: 'Services',
      programs: 'Écosystème',
      about: 'À propos',
      portfolio: 'Portfolio',
      contact: 'Contact',
      startProject: 'Démarrer un Projet',
      chatWithBen: 'Discuter avec Ben Djibril',
      overview: 'Vue d\'ensemble',
      showSections: 'Afficher les sections',
      sections: {
        home: 'Accueil',
        mission: 'Notre mission',
        services: 'Services',
        programs: 'Écosystème',
        impact: 'Impact',
        portfolio: 'Réalisations',
        missions: 'Missions',
        process: 'Processus',
        principles: 'Principes',
        stack: 'Technologies',
        voices: 'Témoignages',
        partners: 'Partenaires',
        contact: 'Contact',
        saasPlans: 'Forfaits SaaS',
        development: 'Développement Logiciel',
        hosting: 'Hébergement',
        consultation: 'Consultation',
        training: 'Formation',
        freelances: 'Freelances',
        students: 'Étudiants',
        openSource: 'Open Source',
        networking: 'Networking',
        story: 'Notre Histoire',
        team: 'Équipe',
        values: 'Valeurs',
        methodology: 'Méthodologie',
        why: 'Pourquoi KOBE',
        guarantees: 'Garanties',
        quality: 'Qualité',
        ecosystem: 'Écosystème',
        commitment: 'Engagement',
        location: 'Nous trouver',
        form: 'Message',
        faq: 'FAQ',
        projects: 'Projets',
        capabilities: 'Savoir-faire',
      },
    },
    // Home Page
    home: {
      hero: {
        eyebrow: 'Build Your Own Legacy',
        title: 'Construisez votre propre héritage',
        titleAccent: 'numérique',
        subtitle:
          'KOBE Corporation, votre partenaire technologique en Afrique et au-delà, pour innover, développer et grandir ensemble.',
        description:
          'Pour indépendants, PME et organisations : un accompagnement clair, de la première idée jusqu’à la mise en ligne — et après.',
        cta1: 'Démarrer un Projet',
        cta2: 'Voir nos services',
      },
      mission: {
        title: 'Notre mission',
        headline: 'Bâtir un écosystème numérique',
        headlineAccent: 'africain innovant et inclusif',
        text: 'Chez KOBE, nous croyons en une Afrique connectée, compétitive et souveraine dans le numérique.',
        cta: 'En savoir plus',
        pillars: {
          innovate: 'Innover avec impact',
          train: 'Former les talents',
          support: 'Accompagner la croissance',
        },
      },
      missions: {
        eyebrow: 'Engagement',
        title: 'Nos missions prioritaires',
        subtitle: 'Donner du sens à vos projets en construisant des solutions robustes, inclusives et pérennes.',
        secure: {
          title: 'Sécuriser',
          text: 'Protéger vos opérations critiques et réduire les risques techniques.',
        },
        modernize: {
          title: 'Moderniser',
          text: 'Offrir à vos équipes des outils fluides, utiles et durables.',
        },
        measure: {
          title: 'Mesurer',
          text: 'Ancrer une culture d’amélioration continue basée sur l’impact.',
        },
        whyEyebrow: 'Pourquoi KOBE',
        whyTitle: 'Vision stratégique, exécution terrain.',
        whyText: 'Un partenaire de confiance qui aligne ambition et livraison, avec un accompagnement humain et réactif à chaque étape.',
        whyPoints: {
          africa: { label: 'Ancré en Afrique', text: 'Contexte local, ambition continentale.' },
          delivery: { label: 'Livraison nette', text: 'Des sprints clairs jusqu’à la prod.' },
          legacy: { label: 'Héritage durable', text: 'On reste après le go-live.' },
        },
        cta: 'Parler de votre projet',
      },
      stats: {
        year: 'Année de création',
        availability: 'Disponibilité',
        clientTypes: 'Types de clients',
        customSolutions: 'Solutions personnalisées',
      },
      services: {
        title: 'Nos Expertises',
        headline: 'Votre partenaire tech tout-en-un pour faire grandir votre activité',
        headlineLine1: 'Votre partenaire tech tout-en-un',
        headlineLine2: 'pour faire grandir votre activité',
        subtitle:
          'Pas de flou. Pas de downtime inutile. Une équipe qui fait tourner vos logiciels en coulisses.',
        service1: {
          title: 'Développement Logiciel',
          desc: 'Applications web, mobiles et desktop sur mesure pour répondre à vos besoins spécifiques',
        },
        service2: {
          title: 'Hébergement & Infrastructure',
          desc: 'Hébergement sécurisé de vos applications avec une disponibilité optimale',
        },
        service3: {
          title: 'Consultation & Audit',
          desc: 'Analyse de vos besoins et recommandations stratégiques pour votre transformation digitale',
        },
        service4: {
          title: 'Formation & Bootcamp',
          desc: 'Programmes de formation intensive pour développer vos compétences techniques',
        },
      },
      programs: {
        title: 'Notre écosystème',
        freelance: 'Freelances',
        students: 'Étudiants',
        openSource: 'Open Source',
        networking: 'Networking',
      },
      stack: {
        eyebrow: 'Stack & Craft',
        title: 'Les technologies qui portent vos produits',
      },
      partners: {
        eyebrow: 'Réseau',
        title: 'Ils construisent avec KOBE',
        subtitle:
          'Startups, PME et équipes produit qui nous font confiance pour livrer et faire évoluer leurs logiciels.',
        cta: 'Devenir partenaire',
        footnote: 'Un extrait de collaborations — la suite se construit avec vous.',
      },
      impact: {
        eyebrow: 'Notre impact',
        titleBefore: 'Un engagement',
        titleAccent1: 'durable',
        titleMid: 'pour une',
        titleAccent2: 'Afrique connectée',
        text: 'Nous mettons la technologie au service du développement, de l’éducation et de l’innovation en Afrique.',
        items: {
          talents: { value: '+20', label: 'Talents formés' },
          projects: { value: '+10', label: 'Projets réalisés' },
          continent: { value: '∞', label: 'Tous les continents' },
          legacy: { value: 'impact', label: 'Impact durable' },
        },
      },
      principles: {
        eyebrow: 'Ingénierie',
        title: 'Comment nous construisons',
        subtitle: 'Des principes simples, appliqués à chaque sprint.',
        items: {
          clarity: {
            title: 'Clarté d’abord',
            text: 'Architecture lisible, décisions tracées, dette technique maîtrisée.',
          },
          security: {
            title: 'Sécurité native',
            text: 'Auth, données et infra pensées dès le premier commit.',
          },
          ship: {
            title: 'Ship & learn',
            text: 'Livraisons courtes, feedback réel, itération continue.',
          },
          partner: {
            title: 'Partenariat durable',
            text: 'On reste après le lancement : monitoring, évolutions, transfert.',
          },
        },
      },
      testimonials: {
        eyebrow: 'Voix clients',
        title: 'Ce que disent nos partenaires',
      },
      cta: {
        title: 'Prêt à Démarrer Votre Projet ?',
        text: 'Contactez-nous dès aujourd\'hui pour discuter de vos besoins',
        button: 'Commencer maintenant',
      },
    },
    // Services Page
    services: {
      title: 'Nos Services',
      subtitle: 'Des solutions technologiques complètes pour votre réussite',
      // ... (à compléter)
    },
    // Pricing (Forfait SaaS)
    pricing: {
      sectionBadge: 'Forfaits SaaS',
      sectionTitle: 'Forfait SaaS',
      sectionSubtitle: 'Choisissez le forfait adapté à votre projet. Tarifs mensuels hors taxes.',
      redirectText: 'Pour plus de détails sur les fonctionnalités et options, consultez la page complète de nos offres.',
      redirectCta: 'En savoir plus sur les offres',
      included: 'Ce qui est inclus',
      perMonth: 'mois (Hors Taxes)',
      annualPayment: 'Prix de référence',
      goodDealLabel: 'Bon plan',
      plans: {
        pro: 'Pro',
        proDescription: 'Forfait équilibré pour les entrepreneurs ambitieux, avec un suivi régulier.',
        proStrikethrough: '50 000f',
        goodDeal: 'Good Deal',
        goodDealDescription: 'Forfait accessible pour lancer votre plateforme personnalisée à moindre coût.',
        goodDealStrikethrough: '30 000f',
        ultra: 'Ultra',
        ultraDescription: 'Forfait haut de gamme pour les projets stratégiques, avec accompagnement rapproché.',
        ultraStrikethrough: '60 000f',
      },
      features: {
        domainSubdomainMailPro: 'Domaine + sous-domaine + Mail pro',
        fiftyPercentPremium: '50% des fonctionnalités premium débloquées',
        hosting15Go: 'Hébergement cloud 15Go extensible',
        advancedSearchFilters: 'Recherche avancée + filtres personnalisés',
        supportEmailWhatsapp24h: 'Support Email + WhatsApp (24h)',
        graphicCustomization: 'Personnalisation graphique (couleurs, logo etc.)',
        analyticsDashboard: 'Tableau de bord analytique complet',
        limitedAds: 'Publicité limitées',
        domainMailPro: 'Nom de domaine + Mail pro',
        freeModulesCrm: 'Modules gratuits (CRM - Produits - Commandes - Facturation)',
        hosting10Go: 'Hébergement cloud 10Go extensible',
        threeInterfaces: '3 interfaces (Admin, Employee, User)',
        basicSearchFilters: 'Recherche & filtres basiques',
        supportEmail48h: 'Support email (48h)',
        premiumModulesLocked: 'Modules Premium verrouillés',
        kobeAdsIncluded: 'Annonces Kobe Corp incluses',
        domainTwoSubdomainsMailPremium: 'Domaine + 2 sous-domaines + Mail premium',
        allFeaturesUnlocked: 'Toutes les fonctionnalités débloquées',
        aiSearchAdvancedFilters: 'Recherche intelligente IA + filtres avancés',
        biAnalyticsUnlimited: 'BI Analytics prédictifs + rapports illimités',
        fullUiUxCustomization: 'Personnalisation totale UI/UX sur mesure',
        unlimitedCloudBackup: 'Sauvegarde cloud illimitée',
        hosting20Go: 'Hébergement cloud 20Go extensible',
        restApiIntegrations: 'API REST complète + Intégrations tierces',
        dedicatedProjectManagerVip: 'Chef de projet dédié + Support VIP 7j/7',
        noAdsNoRestrictions: 'Sans publicité + Aucune restriction',
      },
    },
    // Footer
    footer: {
      slogan: 'Nous bâtissons votre héritage numérique',
      description: 'KOBE Corporation — Build Your Own Legacy. Conception, hébergement et accompagnement pour vos solutions numériques.',
      quickLinks: 'Liens rapides',
      programs: 'Écosystème',
      followUs: 'Suivez-nous',
      available247: 'Disponible 24/7',
      copyright: '© {year} KOBE Corporation. Tous droits réservés.',
      legal: {
        privacy: 'Politique de confidentialité',
        terms: 'Mentions légales',
        cookies: 'Cookies',
      },
    },
  },
  en: {
    // Navigation
    nav: {
      home: 'Home',
      services: 'Services',
      programs: 'Ecosystem',
      about: 'About',
      portfolio: 'Portfolio',
      contact: 'Contact',
      startProject: 'Start a Project',
      chatWithBen: 'Chat with Ben Djibril',
      overview: 'Overview',
      showSections: 'Show sections',
      sections: {
        home: 'Home',
        mission: 'Our mission',
        services: 'Services',
        programs: 'Ecosystem',
        impact: 'Impact',
        portfolio: 'Our work',
        missions: 'Missions',
        process: 'Process',
        principles: 'Principles',
        stack: 'Technologies',
        voices: 'Testimonials',
        partners: 'Partners',
        contact: 'Contact',
        saasPlans: 'SaaS Plans',
        development: 'Software Development',
        hosting: 'Hosting',
        consultation: 'Consultation',
        training: 'Training',
        freelances: 'Freelances',
        students: 'Students',
        openSource: 'Open Source',
        networking: 'Networking',
        story: 'Our Story',
        team: 'Team',
        values: 'Values',
        methodology: 'Methodology',
        why: 'Why KOBE',
        guarantees: 'Guarantees',
        quality: 'Quality',
        ecosystem: 'Ecosystem',
        commitment: 'Commitment',
        location: 'Find us',
        form: 'Message',
        faq: 'FAQ',
        projects: 'Projects',
        capabilities: 'Capabilities',
      },
    },
    // Home Page
    home: {
      hero: {
        eyebrow: 'Build Your Own Legacy',
        title: 'Build your own',
        titleAccent: 'digital legacy',
        subtitle:
          'KOBE Corporation, your technology partner in Africa and beyond — to innovate, build, and grow together.',
        description:
          'For independents, SMEs, and organizations: clear support from the first idea through launch — and beyond.',
        cta1: 'Start a Project',
        cta2: 'See our services',
      },
      mission: {
        title: 'Our Mission',
        headline: 'Build a digital ecosystem that is',
        headlineAccent: 'African, innovative and inclusive',
        text: 'At KOBE, we believe in an Africa that is connected, competitive and sovereign in digital.',
        cta: 'Learn more',
        pillars: {
          innovate: 'Innovate with impact',
          train: 'Train talent',
          support: 'Support growth',
        },
      },
      missions: {
        eyebrow: 'Commitment',
        title: 'Our priority missions',
        subtitle: 'Give meaning to your projects by building robust, inclusive and lasting solutions.',
        secure: {
          title: 'Secure',
          text: 'Protect your critical operations and reduce technical risks.',
        },
        modernize: {
          title: 'Modernize',
          text: 'Give your teams smooth, useful and lasting tools.',
        },
        measure: {
          title: 'Measure',
          text: 'Anchor a culture of continuous improvement driven by impact.',
        },
        whyEyebrow: 'Why KOBE',
        whyTitle: 'Strategic vision, field execution.',
        whyText: 'A trusted partner that aligns ambition and delivery, with human and responsive support at every step.',
        whyPoints: {
          africa: { label: 'Rooted in Africa', text: 'Local context, continental ambition.' },
          delivery: { label: 'Clean delivery', text: 'Clear sprints all the way to prod.' },
          legacy: { label: 'Lasting legacy', text: 'We stay after go-live.' },
        },
        cta: 'Talk about your project',
      },
      stats: {
        year: 'Year founded',
        availability: 'Availability',
        clientTypes: 'Client types',
        customSolutions: 'Custom solutions',
      },
      services: {
        title: 'Our Expertise',
        headline: 'Your all-in-one tech partner for growing businesses',
        headlineLine1: 'Your all-in-one tech partner',
        headlineLine2: 'for growing businesses',
        subtitle:
          'No downtime. No confusion. Just a team that keeps everything running behind the scenes.',
        service1: {
          title: 'Software Development',
          desc: 'Custom web, mobile and desktop applications tailored to your specific needs',
        },
        service2: {
          title: 'Hosting & Infrastructure',
          desc: 'Secure hosting of your applications with optimal availability',
        },
        service3: {
          title: 'Consultation & Audit',
          desc: 'Analysis of your needs and strategic recommendations for your digital transformation',
        },
        service4: {
          title: 'Training & Bootcamp',
          desc: 'Intensive training programs to develop your technical skills',
        },
      },
      programs: {
        title: 'Our ecosystem',
        freelance: 'Freelances',
        students: 'Students',
        openSource: 'Open Source',
        networking: 'Networking',
      },
      stack: {
        eyebrow: 'Stack & Craft',
        title: 'The technologies that power your products',
      },
      partners: {
        eyebrow: 'Network',
        title: 'They build with KOBE',
        subtitle:
          'Startups, SMEs and product teams who trust us to ship and grow their software.',
        cta: 'Become a partner',
        footnote: 'A sample of collaborations — the next chapter is built with you.',
      },
      impact: {
        eyebrow: 'Our impact',
        titleBefore: 'A',
        titleAccent1: 'lasting',
        titleMid: 'commitment to a',
        titleAccent2: 'connected Africa',
        text: 'We put technology at the service of development, education and innovation in Africa.',
        items: {
          talents: { value: '+20', label: 'Talents trained' },
          projects: { value: '+10', label: 'Projects delivered' },
          continent: { value: '∞', label: 'All continents' },
          legacy: { value: 'impact', label: 'Lasting impact' },
        },
      },
      principles: {
        eyebrow: 'Engineering',
        title: 'How we build',
        subtitle: 'Simple principles, applied every sprint.',
        items: {
          clarity: {
            title: 'Clarity first',
            text: 'Readable architecture, traced decisions, controlled technical debt.',
          },
          security: {
            title: 'Security by default',
            text: 'Auth, data, and infra designed from the first commit.',
          },
          ship: {
            title: 'Ship & learn',
            text: 'Short releases, real feedback, continuous iteration.',
          },
          partner: {
            title: 'Lasting partnership',
            text: 'We stay after launch: monitoring, evolution, handoff.',
          },
        },
      },
      testimonials: {
        eyebrow: 'Client voices',
        title: 'What our partners say',
      },
      cta: {
        title: 'Ready to Start Your Project?',
        text: 'Contact us today to discuss your needs',
        button: 'Get started now',
      },
    },
    // Services Page
    services: {
      title: 'Our Services',
      subtitle: 'Complete technology solutions for your success',
      // ... (à compléter)
    },
    // Pricing (SaaS Plans)
    pricing: {
      sectionBadge: 'SaaS Plans',
      sectionTitle: 'SaaS Plans',
      sectionSubtitle: 'Choose the plan that fits your project. Monthly prices excluding tax.',
      redirectText: 'For full details of all features and options, visit our dedicated pricing page.',
      redirectCta: 'See full pricing details',
      included: 'What\'s included',
      perMonth: 'month (Excl. tax)',
      annualPayment: 'Reference price',
      goodDealLabel: 'Good Deal',
      plans: {
        pro: 'Pro',
        proDescription: 'Balanced package for ambitious entrepreneurs, with regular follow-up.',
        proStrikethrough: '50,000f',
        goodDeal: 'Good Deal',
        goodDealDescription: 'Affordable package to launch your personalized platform at lower cost.',
        goodDealStrikethrough: '30,000f',
        ultra: 'Ultra',
        ultraDescription: 'High-end package for strategic projects, with close support.',
        ultraStrikethrough: '60,000f',
      },
      features: {
        domainSubdomainMailPro: 'Domain + subdomain + Pro mail',
        fiftyPercentPremium: '50% premium features unlocked',
        hosting15Go: 'Cloud hosting 15GB expandable',
        advancedSearchFilters: 'Advanced search + custom filters',
        supportEmailWhatsapp24h: 'Email + WhatsApp support (24h)',
        graphicCustomization: 'Graphic customization (colors, logo, etc.)',
        analyticsDashboard: 'Full analytics dashboard',
        limitedAds: 'Limited advertising',
        domainMailPro: 'Domain name + Pro mail',
        freeModulesCrm: 'Free modules (CRM - Products - Orders - Invoicing)',
        hosting10Go: 'Cloud hosting 10GB expandable',
        threeInterfaces: '3 interfaces (Admin, Employee, User)',
        basicSearchFilters: 'Basic search & filters',
        supportEmail48h: 'Email support (48h)',
        premiumModulesLocked: 'Premium modules locked',
        kobeAdsIncluded: 'Kobe Corp ads included',
        domainTwoSubdomainsMailPremium: 'Domain + 2 subdomains + Premium mail',
        allFeaturesUnlocked: 'All features unlocked',
        aiSearchAdvancedFilters: 'AI smart search + advanced filters',
        biAnalyticsUnlimited: 'Predictive BI Analytics + unlimited reports',
        fullUiUxCustomization: 'Full custom UI/UX',
        unlimitedCloudBackup: 'Unlimited cloud backup',
        hosting20Go: 'Cloud hosting 20GB expandable',
        restApiIntegrations: 'Full REST API + third-party integrations',
        dedicatedProjectManagerVip: 'Dedicated project manager + VIP support 7/7',
        noAdsNoRestrictions: 'No ads + No restrictions',
      },
    },
    // Footer
    footer: {
      slogan: 'Build Your Own Legacy',
      description: 'KOBE Corporation — Build Your Own Legacy. Design, hosting and support for your digital solutions.',
      quickLinks: 'Quick Links',
      programs: 'Ecosystem',
      followUs: 'Follow Us',
      available247: 'Available 24/7',
      copyright: '© {year} KOBE Corporation. All rights reserved.',
      legal: {
        privacy: 'Privacy policy',
        terms: 'Legal notices',
        cookies: 'Cookies',
      },
    },
  },
}

export const getTranslation = (lang: Language, path: string): string => {
  const keys = path.split('.')
  let value: any = translations[lang]
  
  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key]
    } else {
      return path // Fallback to path if translation not found
    }
  }
  
  return typeof value === 'string' ? value : path
}

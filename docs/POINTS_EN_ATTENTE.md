# Points en attente — à mettre à jour avec les vraies informations

Dernière mise à jour : 22 décembre 2026

Règle : aucune information inventée sur le site. Chaque ligne ci-dessous
est à remplacer dès que la donnée réelle est disponible, puis à cocher.

Légende : 🔴 prioritaire (risque de fausse information) · 🟠 important · 🟡 à faire

---

## 1. Contenus à confirmer ou remplacer

### 🔴 Témoignages clients (page d'accueil)
- Fichier : `src/data/testimonials.tsx` (affiché par `TestimonialsSection`)
- État : 4 témoignages **fictifs** (Marie Dubois / TechCorp, John Smith / StartupHub,
  Sophie Martin / InnovateLab, Ahmed Benali / Digital Solutions).
- À faire : remplacer par de vrais clients avec leur accord écrit, ou masquer la section
  (retirer `<TestimonialsSection />` dans `src/pages/Home.tsx`).
- [ ] Fait

### 🔴 Logos « partenaires » (Accueil + Programmes)
- Fichier : `src/data/partners.ts` (affiché par `PartnersSection`)
- État : logos Oracle, Microsoft, GIZ, Google, Amazon, IBM, SAP, Salesforce, Adobe, Cisco.
  Aucun partenariat officiel n'est documenté. Afficher ces logos peut laisser croire à un
  partenariat qui n'existe pas (risque juridique et de réputation, marques déposées).
- À faire : soit garder uniquement les vrais partenaires, soit reformuler la section en
  « Technologies que nous utilisons » (sans logos de sociétés avec lesquelles il n'y a pas de lien).
- [ ] Fait

### 🔴 Chiffres des programmes (statistiques)
- Fichier : `src/data/ecosystem-stats.json` (source locale, `updatedAt` 2026-12-16)
- Valeurs actuelles à vérifier :
  - Freelances : 10+ actifs, 15+ projets livrés, **98 % de satisfaction**
  - Étudiants : **1 stagiaire formé**, **75 % de taux d'embauche**, 15 projets en prod
  - Open source : 10+ contributeurs, 15+ projets actifs, revues de code hebdomadaires
  - Networking : 5+ membres, 3+ événements/an, 5+ clients partenaires
- Remarque : « 75 % d'embauche » avec 1 stagiaire formé est incohérent ; « 98 % de
  satisfaction » demande une vraie mesure.
- À faire : remplacer par les chiffres réels, ou supprimer les chiffres non mesurables.
  Plus tard : brancher `VITE_ECOSYSTEM_STATS_URL` sur une API.
- [ ] Fait

### 🟠 Portfolio / études de cas
- Fichiers : `src/pages/Portfolio.tsx`, `src/components/sections/PortfolioPreview.tsx`
- État : cartes « À venir », aucune référence réelle.
- À faire : ajouter les vrais projets (nom, client autorisé, captures, résultat) au fur et à mesure.
- [ ] Fait

### 🟠 Programmes : inscriptions en ligne
- Fichiers : `EcosystemPrograms.tsx`, `EcosystemCTA.tsx`
- État : mention « Bientôt disponible » / « portails dédiés arrivent bientôt ».
- À faire : retirer la mention et lier les vrais portails quand ils existent.
- [ ] Fait

### 🟠 Newsletter
- Fichier : `src/components/layout/NewsletterSubscribe.tsx`
- État : message « Inscription bientôt disponible ».
- À faire : brancher un vrai service d'inscription (voir point 2).
- [ ] Fait

### 🟡 Histoire de l'entreprise (page À propos)
- Fichier : `src/data/aboutContent.ts`
- Corrigé le 22/12/2026 : Vision 2025, Lancement **2025** (au lieu de 2024), Expansion **2025-2026**.
- À confirmer : la période « 2025-2026 » de l'Expansion et la date exacte de création des
  quatre programmes.
- [ ] Dates confirmées

### 🟡 Textes juridiques
- Fichiers : `src/pages/Legal.tsx`, `Terms.tsx`, `Privacy.tsx`
- État : rédigés sans relecture par un juriste.
- À faire : relecture, puis compléter les informations légales (forme juridique, numéro
  d'immatriculation, capital, hébergeur, responsable de publication) quand elles sont connues.
- [ ] Fait

---

## 2. Services techniques à brancher

### 🔴 Envoi des emails du formulaire de contact
- Décision du 22/12/2026 : un **service dédié** sera utilisé (le choix n'est pas encore fait).
- État actuel : le code n'a aucun service configuré, donc l'envoi renvoie « non configuré » et
  l'utilisateur voit le secours WhatsApp / email avec son brief prérempli. Aucun message n'est perdu
  côté visiteur, mais **rien n'arrive automatiquement dans la boîte KOBE**.
- Code concerné : `src/utils/contactEmail.ts` (fonction `sendContactEmail`),
  `src/components/contact/ProjectBriefForm.tsx`.
- À faire dès que le service est choisi : l'adapter dans `sendContactEmail`, configurer les
  variables d'environnement sur l'hébergeur, tester un envoi réel, puis vérifier la réception.
- Le même service servira à la newsletter.
- [ ] Fait

### 🟠 Mesure d'audience (Google Analytics)
- État : non vérifié que `VITE_GA_MEASUREMENT_ID` est renseigné en production.
- À faire : confirmer l'identifiant de mesure (format `G-XXXXXXXXXX`) sur l'hébergeur.
- [ ] Fait

---

## 3. Communication

### 🟡 Signatures email
- Dossier : `email-signature/` (Kone Djibril, boîte contact principale, modèle équipe).
- À faire : installation dans Roundcube, puis test d'affichage dans Gmail et Outlook.
  Remplacer les champs « À REMPLACER » du modèle équipe pour chaque membre.
- [ ] Fait

---

## 4. Vérifications et qualité du code

### 🟠 Contrôle visuel des pages refaites
- État : jamais vérifié à l'écran.
- À faire : parcourir Services, À propos, Portfolio, Contact, Légal, CGU, Confidentialité, 404,
  sur ordinateur et sur mobile, en français et en anglais, avec la bannière cookies.
- [ ] Fait

### 🟡 Erreurs ESLint (fichiers non modifiés lors de l'audit)
- 9 erreurs et 5 avertissements, sans impact visible :
  `PageLoader.tsx`, `Header.tsx`, `PageScrollPolish.tsx`, `NavigationContext.tsx`,
  `useActiveSection.ts`, `useHeroOverlap.ts`, `useParallax.ts`, `useScrollAnimation.ts`, `utils/i18n.ts`.
- [ ] Fait

### 🟠 Sites des programmes (multi-sites)
- Voir `docs/MULTI_SITES.md`. Squelettes en local uniquement (freelance, students, opensource, community).
- À faire : contenus propres à chaque site, DNS Cloudflare, build par site, nginx multi-sites,
  client API Spring Boot, puis passage à `live: true`.
- [ ] Fait

### 🟡 Dossier `setup-front/`
- Contient un fichier `.env` dont l'usage n'a pas été vérifié. À clarifier, et ne jamais publier
  de clés dans le dépôt.
- [ ] Fait

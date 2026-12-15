# KOBE Corporation — Audit technique (état actuel)

**Source de vérité :** workspace local Cursor  
`c:\Users\Aline\Desktop\Kobe corporation\kobecorp-official-website`

**Date de constat :** 2026-03-13 (session locale)  
**Production (`kobecorporation.com`) :** **non utilisée** comme référence. Aucune comparaison visuelle production n’a été réalisée dans cet audit.

---

## 0. Cadre méthodologique

| Environnement | Statut dans cet audit |
|---------------|------------------------|
| Code local (fichiers sur disque) | Analysé |
| Application en développement (`npm run dev`) | Observée (serveur actif + HTTP + snapshot navigateur local) |
| Build de production (`npm run build`) | **Exécuté** en Phase 2 (Vite OK ; prerender OK après retry Playwright) |
| Déploiement / site public | **Non vérifié** — ne pas confondre avec le code local |

Interdictions respectées : aucun push, aucun déploiement, aucune modification de secrets / prod. Aucune modification design Hero / textes / mascotte / HexField.

---

## 1. État Git / dépôt (local)

| Élément | Constat |
|---------|---------|
| Branche | `master` |
| Tracking | `origin/master` |
| Ahead / behind | `0 / 0` (working tree aligné avec le remote GitHub au moment du check) |
| Working tree | Propre (`git status -sb` sans fichiers modifiés non commités) |
| Remote | `https://github.com/KOBE-Corporation/kobecorp-official-website.git` |
| Derniers commits locaux (HEAD) | `66432b2` Enhance portfolio, footer, and UX micro-interactions… ; `2c74d7b` Enhance homepage UI… ; `0664623` Enhance homepage hero, header… |

**Note :** un remote à jour ≠ site public déployé. Le statut CI/CD / hébergement n’a pas été contrôlé ici.

---

## 2. Stack & dépendances (package.json local)

### Runtime
- `react` / `react-dom` `^19.2.0`
- `react-router-dom` `^7.11.0`
- `@heroicons/react` `^2.2.0`
- `@emailjs/browser` `^5.0.3`
- **Animation (Phase 2) :** `gsap` `3.15.1`, `motion` `15.0.2`, `lenis` `1.3.30`, `three` `0.187.0`

### Tooling
- `vite` `^7.2.4`, `@vitejs/plugin-react`, TypeScript `~5.9.3`
- Tailwind `^3.4.19`, PostCSS, Autoprefixer
- ESLint + plugins React
- `playwright`, `sharp` (SEO assets / prerender / images)
- `@types/three` `0.187.0` (dev)

### Scripts locaux
`dev`, `build`, `sitemap`, `seo-assets`, `optimize-images`, `prerender`, `lint`, `preview`

Bibliothèques d’animation **installées** en Phase 2 (détail § PHASE 2 ci-dessous). Aucune animation finale ni Lenis global branchés.

---

## 3. Variables d’environnement (local)

| Fichier | Constat |
|---------|---------|
| `.env` | **Présent mais vide** (taille 0 / contenu whitespace) |
| `.env.example` | Documente : Search Console / Meta / Bing, `VITE_EMAILJS_*`, `VITE_GA_MEASUREMENT_ID` |

**Conséquence locale observée dans le code :** EmailJS contact/newsletter et GA4 sont **branchés dans le code** mais **inactifs sans clés**. Les UI affichent des erreurs / fallback « bientôt » / non-configuré selon les chemins d’erreur prévus.

Aucun secret n’a été lu ni exposé.

---

## 4. Structure locale constatée

### Pages (`src/pages/`)
`Home`, `Services`, `Programmes`, `About`, `Portfolio`, `Contact`, `Privacy`, `Legal`, `Terms`, `NotFound`

### Routing
- Préfixe locale `/:lang` (`fr` \| `en`) via `localizedRoutes.ts` + `routes.config.json`
- Segments : services, programmes, about, portfolio, contact, privacy, legal, terms
- Lazy-loading des pages dans `App.tsx`

### Layout / shell
- `Header` (adaptatif Hero / scroll, section active Accueil, `ScrollProgress`)
- `Footer` (hex lite, newsletter + case consent, WhatsApp `wa.me`)
- `CookieConsent`, `AnalyticsConsent`
- `PageLoader` + `NavigationContext` (overlay « Chargement… » sur changement de route)

### Sections Accueil (fichiers présents)
`HeroHome`, `HeroBackground`, `HexField`, mission (inline `Home.tsx`), `ServicesGrid`, `ProgramsPreview`, `MissionsSection`, `ProcessSection`, `CTASection`

### Hooks UX récents (présents)
`useScrollAnimation`, `useHeroOverlap`, `useActiveSection`, `useScrollProgress`, `useParallax`, `useDeviceType`, `useLocalizedPath`, `useCounter`

### Assets brand (`public/`)
- Logo : `/logo/full.png`, `/logo/nbg.png`, favicons, OG
- Mascotte : `/assets/brand/kobe-bee-mascot-original.png` (+ `.webp`)
- Constantes : `src/constants/brand.ts`, `brandPalette.ts`

### Docs locales liées
`docs/AUDIT-REFONTE.md`, `docs/AUDIT-UX-PREMIUM.md`, `docs/AUDIT-UX-UI-PREMIUM.md`, charte / SEO / déploiement

### Fichiers orphelins / dormants
- `src/data/testimonials.tsx` **existe** (données) — **aucune section témoignages montée** dans `Home` ni listée dans `components/sections/` au moment du listing disque
- Anciens `TestimonialsSection` / `TechnologiesSection` / `ContactSection` : **absents** du dossier `sections/` (listing actuel)

---

## 5. Fonctionnalités déjà présentes localement

| Domaine | Présent dans le code local |
|---------|----------------------------|
| i18n FR/EN | Oui (`i18n.ts` + ternaires pages) |
| Slogan FR | « Nous bâtissons **votre** héritage numérique » |
| Slogan EN | « Build Your Own Legacy » |
| Hero dark + HexField + mascotte | Oui |
| Header ton nuit sur Hero / clair ensuite | Oui |
| Newsletter footer + checkbox consent | Oui (`NewsletterSubscribe`) |
| Contact form + honeypot + EmailJS | Oui (dépend `.env`) |
| Cookies + GA derrière consent | Oui (GA dépend `VITE_GA_MEASUREMENT_ID`) |
| WhatsApp chat `wa.me` | Oui (`utils/whatsapp.ts`) |
| Portfolio sans faux projets | Oui (slots « à venir ») |
| SEO / sitemap / prerender scripts | Présents dans scripts npm |
| Mode `low-perf` + `prefers-reduced-motion` | Présents dans CSS / App |

---

## 6. Application en développement (constats runtime)

| Check | Résultat |
|-------|----------|
| Terminal | `npm run dev` **actif** (Vite HMR observé) |
| HTTP `http://localhost:5173/fr` | **200** |
| Snapshot navigateur local (après rechargement) | Accueil chargé : H1 slogan, CTAs, services, écosystème, missions, process, CTA, footer newsletter |
| Première capture | Overlay « Chargement… » visible un instant (loader navigation / lazy) — **transitoire** ; page complète après refresh |

**Limite :** pas d’audit exhaustif de chaque page (Services, About, Contact…) en navigateur dans cette session — seules Accueil + shell (header/footer) ont été confirmés visuellement via le serveur local.

**Observation HMR (logs Vite) :** invalidation Fast Refresh sur `LanguageContext` (`useLanguage` export) → reloads complets. Non bloquant, friction DX.

---

## 7. Tests locaux exécutés dans cette session

| Test | Résultat |
|------|----------|
| `npx tsc -b` | **exit 0** (Phase 1 + Phase 2 confirmés) |
| `npm run lint` (projet entier) | **exit 1** — 21 erreurs / 2 warnings **préexistantes** (voir PHASE 2) |
| `npm run build` (prod) | Vite **OK** ; 1er prerender **échec** réseau Playwright ; retry Chromium + `node scripts/prerender.mjs` → **OK** (18 routes) |
| Suite de tests unitaires / E2E automatisés | **Absente** (`*.test` / `*.spec` non trouvés sous `src`) — Playwright sert au prerender SEO, pas à une suite de tests |

---

## 8. Problèmes / risques réellement observés

1. **`.env` vide** — formulaire contact / newsletter EmailJS et analytics GA ne peuvent pas fonctionner en conditions réelles tant que les clés ne sont pas renseignées localement (et en CI/prod séparément).
2. **Loader navigation** — logique `NavigationContext` exige parfois Hero visible / scroll haut ; peut prolonger « Chargement… » selon timing lazy + scroll (vu brièvement en local).
3. **`testimonials.tsx` dormant** — données présentes sans UI branchée (risque de réactivation accidentelle de contenus non validés).
4. **i18n dual** — mélange `t()` et ternaires `language === 'fr'` (dette maintenabilité, déjà notée dans audits précédents).
5. **Production non auditée** — toute divergence éventuelle site public ≠ local reste **non mesurée** ici.

---

## 9. Éléments encore à développer / décider (basé local)

- Remplir `.env` local (EmailJS contact + newsletter, optionnel GA)
- Polish cohérent pages Services / About (même langage hover que Accueil)
- Clarifier / supprimer `data/testimonials.tsx` si non souhaité
- Build prod local + check `preview` avant déploiement
- Valider WhatsApp / adresse / tarifs métier (hors rendu UI)
- Phase E qualité : a11y complète, perf Lighthouse, lint global

---

## 10. Distinction explicite des environnements

| Question | Réponse audit |
|----------|----------------|
| Le code local contient-il la refonte Hero / header / newsletter ? | **Oui** (fichiers + rendu `localhost:5173`) |
| Est-ce déployé en production ? | **Non vérifié** |
| Le remote GitHub contient-il ces commits ? | **Oui** selon `0/0` vs `origin/master` |
| EmailJS / GA opérationnels localement ? | **Non** (`.env` vide) |

---

## 11. Conclusion

Cet audit décrit **uniquement** l’état du **projet local ouvert dans Cursor**, complété par des checks runtime sur le **serveur de développement local**.  
Il ne prétend pas refléter kobecorporation.com.

**Prochaine phase UX/technique** doit partir de cet inventaire : stack Vite/React 19 déjà enrichie (hex, header adaptatif, newsletter, EmailJS câblé), **dépendances animation installées** (Phase 2), avec **configuration env** et **qualité lint** comme prochains leviers opérationnels — sans présumer de la prod.

---

## PHASE 2 — PRÉPARATION TECHNIQUE ET ANIMATION

**Date :** 2026-12-13 (workspace local)  
**Objectif :** préparer l’environnement d’animation sans transformer le design ni brancher d’animations finales.

### 2.1 Vérification de l’état (vs audit Phase 1)

| Affirmation Phase 1 | Statut Phase 2 |
|---------------------|----------------|
| React 19 | Confirmé (`^19.2.0`) |
| Vite 7 | Confirmé (`^7.2.4` / build Vite `7.3.0`) |
| TypeScript ~5.9 | Confirmé (`~5.9.3`) |
| Tailwind 3.4 | Confirmé (`^3.4.19`) |
| Hero + HexField + mascotte | Présents — **non modifiés** |
| Hooks animation (`useScrollAnimation`, `useParallax`, `useCounter`, `useScrollProgress`…) | Préservés |

### 2.2 Bibliothèques installées

| Package | Version exacte (`npm ls`) | Rôle |
|---------|---------------------------|------|
| `gsap` | **3.15.1** | Animations complexes + ScrollTrigger (scroll) |
| `motion` | **15.0.2** | Micro-interactions / animations de composants React |
| `lenis` | **1.3.30** | Smooth scrolling (factory prête, **pas** de montage global) |
| `three` | **0.187.0** | Expériences 3D ponctuelles (import dynamique) |
| `@types/three` | **0.187.0** (dev) | Types TypeScript pour Three.js |

**Commande d’installation :**  
`npm install gsap motion lenis three` + `npm install -D @types/three`

**Justification mono-librairie :** une seule lib par rôle (pas de Framer Motion en parallèle de `motion`, pas de locomotive-scroll en parallèle de Lenis).

### 2.3 Organisation technique (`src/lib/animation/`)

| Fichier | Responsabilité |
|---------|----------------|
| `motionPrefs.ts` | `prefersReducedMotion`, `isLowPerfMode`, `shouldSimplifyMotion`, `canUseMicroMotion` |
| `lifecycle.ts` | `useGsapScope` (gsap.context + revert), `useAnimationCleanup` |
| `gsapSetup.ts` | Enregistrement idempotent ScrollTrigger + `bindLenisToScrollTrigger` (préparé, non activé) |
| `lenisFactory.ts` | `createLenis()` — retourne `null` si reduced-motion / low-perf |
| `threeLoader.ts` | `loadThree()` — `import('three')` différé |
| `index.ts` | Barrel d’export |

**Compatibilité Lenis ↔ GSAP ScrollTrigger :** helper `bindLenisToScrollTrigger` prêt (ticker GSAP + `ScrollTrigger.update`). **Non branché** tant qu’aucun Lenis global n’est monté.

**Hooks existants :** conservés pour les reveals CSS / IntersectionObserver actuels ; à réutiliser ou encapsuler dans les futurs composants motion.

### 2.4 Architecture composants futurs (`src/components/motion/`)

Documentée dans `src/components/motion/README.md` — **non implémentés** :

| Composant | Emplacement | Responsabilité |
|-----------|-------------|----------------|
| ScrollReveal | `motion/ScrollReveal.tsx` | Apparition au scroll |
| TextReveal | `motion/TextReveal.tsx` | Révélation typographique |
| ImageReveal | `motion/ImageReveal.tsx` | Masque / clip images |
| Parallax | `motion/Parallax.tsx` | Étendre `useParallax` |
| MagneticButton | `motion/MagneticButton.tsx` | Attraction pointeur (desktop) |
| AnimatedCounter | `motion/AnimatedCounter.tsx` | Étendre `useCounter` (données réelles) |
| PageTransition | `motion/PageTransition.tsx` | Transitions de route non bloquantes |
| ScrollProgress | déjà `components/ScrollProgress.tsx` | Ne pas dupliquer |
| HexagonalBackground | déjà `HexField` / HeroBackground | Ne pas dupliquer |
| InteractiveGlow | `motion/InteractiveGlow.tsx` | Glow pointeur ; off mobile / reduced-motion |

### 2.5 Vérifications exécutées

| Commande | Résultat |
|----------|----------|
| `npx tsc -b` | **exit 0** |
| `npm run lint` | **exit 1** — 21 erreurs, 2 warnings (toutes **préexistantes** ; aucune dans `src/lib/animation/`) |
| `npm run build` | Vite client **OK** (~10,6 s, 454 modules). Prerender : 1er essai **échec** (`ECONNRESET` téléchargement Chromium Playwright). Retry : `npx playwright install chromium` **OK**, puis `node scripts/prerender.mjs` → **18/18 routes**, « Prerender terminé. » |
| Tests automatisés unitaires | **Aucun** fichier de test trouvé |

#### Erreurs lint préexistantes (non masquées, non « corrigées » pour faire passer le lint)

- `react-hooks/set-state-in-effect` : CookieConsent, PageLoader, LanguageContext, NavigationContext, useActiveSection, useHeroOverlap, useParallax, useScrollAnimation
- `react-refresh/only-export-components` : CookieContext, LanguageContext, NavigationContext
- `@typescript-eslint/no-explicit-any` : About.tsx (×7), Contact.tsx, i18n.ts
- warnings `exhaustive-deps` : useActiveSection

### 2.6 Performance & accessibilité (constats)

| Sujet | Constat |
|-------|---------|
| `prefers-reduced-motion` | CSS (`index.css`) + helpers `motionPrefs` |
| Mode `low-perf` | Classe `low-perf-mode` + désactivation animations CSS ; `shouldSimplifyMotion()` |
| Responsive / mobile | Hooks existants désactivent déjà une partie des effets ; futurs composants doivent suivre |
| Nettoyage animations | `useGsapScope` / `useAnimationCleanup` ; Lenis `destroy` ; Three via dispose côté appelant |
| Chargement différé | Pages lazy dans App ; Three via `loadThree()` uniquement |
| Surcharge CPU/GPU | Pas de Lenis/Three/GSAP montés globalement → pas de coût runtime nouveau |
| React 19 | Dépendances installées sans conflit TypeScript ; libs UI non importées dans le bundle app tant qu’inutilisées (tree-shake / lazy) |

### 2.7 Restrictions respectées

- Pas de changement design (Hero, textes, images, mascotte, fond hexagonal)
- Pas d’animation finale
- Pas de smooth scroll global Lenis
- Pas de commit / push / déploiement
- Pas de modification secrets / `.env` prod

### 2.8 Prochaines étapes recommandées

1. ~~Implémenter les composants `motion/*` / Hero premium~~ → **fait en Phase 3** (Hero + HexField ; composants génériques encore documentés seulement).
2. Brancher Lenis **global** uniquement après validation mobile + `bindLenisToScrollTrigger`.
3. Traiter la dette lint préexistante (setState-in-effect / `any`) dans une passe qualité dédiée.
4. Remplir `.env` local (EmailJS / GA) hors scope animation.
5. Étendre le système d’animation aux sections suivantes (Services, Process, CTA).

---

## PHASE 3 — TRANSFORMATION DU HERO ET DU FOND HEXAGONAL

**Date :** 2026-12-13 (workspace local)  
**Objectif :** signature visuelle Hero + HexField animé, sans toucher aux autres pages métier.

### 3.1 Fichiers modifiés

| Fichier | Nature |
|---------|--------|
| `src/components/sections/HexField.tsx` | Enrichissement profondeur / lumière / liens / curseur |
| `src/components/sections/HeroBackground.tsx` | Scrim, fondu bas, ScrollTrigger scrub, Hex interactif |
| `src/components/sections/HeroHome.tsx` | Typo, timeline GSAP, micro-interactions Motion |
| `src/pages/Home.tsx` | Espacement transition Hero → mission |
| `src/index.css` | Animations hex, curseur glow, a11y / low-perf |
| `src/lib/animation/lifecycle.ts` | Ajout `useGsapContext` |
| `src/lib/animation/index.ts` | Export `useGsapContext` |
| `docs/phase3-screenshots/*` | Captures navigateur local |

### 3.2 Composants améliorés (pas de doublons)

- **HexField** — même composant (Footer `lite` inchangé dans son API)
- **HeroBackground** / **HeroHome** — composition Accueil
- Hooks existants conservés (`useParallax`, `useScrollAnimation` pour `#mission`)

### 3.3 Animations ajoutées & techno

| Élément | Techno |
|---------|--------|
| Révélation slogan (mots) + badge / textes / CTAs / mascotte | **GSAP** timeline |
| Hover / tap boutons Hero | **Motion** (`motion/react`) |
| Pulsations hex désynchronisées, sparks, particules, énergie | **CSS** + SVG |
| Circulation lumière sur liens | SVG `animateMotion` |
| Glow curseur + cellules proches | Pointer events + CSS vars (desktop / fine pointer) |
| Parallaxe hex | `useParallax` existant |
| Scrub sortie Hero (fond + contenu) | **GSAP ScrollTrigger** |
| Entrée section mission | `useScrollAnimation` (CSS) — pas de double anim GSAP |

**Three.js :** non utilisé. **Lenis global :** non activé.

### 3.4 Améliorations fond hexagonal

- Densité et tailles plus variées (3 profondeurs + accents cyan/or)
- Contours bleus / cyan / or, glow sélectif, cœurs sur cellules mises en avant
- Pulsations avec délais/durées indépendants
- Liens + points lumineux en circulation occasionnelle
- Particules limitées (pas de saturation)
- Interaction curseur discrète (désactivée touch / reduced-motion / low-perf)
- Mask Hero : respiration à gauche, réseau à droite

### 3.5 Améliorations Hero

- Slogan plus fort (hiérarchie `font-display`, tailles desktop/mobile)
- Textes commerciaux **conservés** (i18n)
- Mascotte Kobee : asset officiel, float subtil, glow radial — pas de redessin
- Boutons : apparition GSAP + Motion hover/tap + focus visible
- Header adaptatif nuit sur Hero (existant) validé en EN/FR

### 3.6 Adaptations mobiles

- Alignement `items-start` + mascotte plus compacte pour limiter la coupe viewport
- Densité / opacity hex déjà réduites via CSS (`max-width: 767px`)
- Interaction curseur off sur `pointer: coarse`

### 3.7 Performance & a11y

- `shouldSimplifyMotion` / `useReducedMotion` → révélation instantanée
- Cleanup GSAP via `gsap.context().revert()`
- RAF throttle sur le pointeur hex
- Animations en opacity/transform ; blur hex far limité
- CSS `prefers-reduced-motion` + `low-perf-mode` étendus (cursor glow / link pulse)

### 3.8 Tests

| Commande | Résultat |
|----------|----------|
| `npx tsc -b` | **exit 0** |
| `eslint` (fichiers Phase 3 seuls) | **exit 0** |
| `npm run lint` (projet) | **exit 1** — **23 problems (21 errors, 2 warnings)** = **identique Phase 2**, aucune nouvelle erreur dans Hex/Hero/lib |
| `npm run build` | **exit 0** — Vite OK + prerender **18/18** |

### 3.9 Captures locales

| Fichier | Contenu |
|---------|---------|
| `docs/phase3-screenshots/phase3-hero-desktop.png` | Hero FR desktop |
| `docs/phase3-screenshots/phase3-hero-en-desktop.png` | Hero EN — *Build Your Own Legacy* |
| `docs/phase3-screenshots/phase3-mission-transition.png` | Transition Hero → mission |
| `docs/phase3-screenshots/phase3-hero-mobile-en.png` | Hero EN mobile |
| `docs/phase3-screenshots/phase3-hero-scroll.png` | Scroll bas de page (contrôle) |

### 3.10 Problèmes restants / hors scope

- Dette lint préexistante non traitée (volontaire)
- Chunks `Home` / `HeroBackground` plus lourds (GSAP + Motion) — acceptable pour Phase 3 ; code-split fin possible plus tard
- Autres pages / sections non transformées (volontaire)
- Lenis global non branché (volontaire)

### 3.11 Prochaines étapes

1. Propager le langage motion aux sections Accueil (Services → CTA).
2. Optionnel : factoriser ScrollReveal / MagneticButton dans `src/components/motion/`.
3. Passe lint qualité + Lighthouse mobile.
4. Lenis global uniquement après validation ScrollTrigger.

---

## PHASE 3.1 — CORRECTION DE L'IMMERSION VISUELLE

**Date :** 2026-12-13 (workspace local)

### Problèmes identifiés (causes techniques)

| Symptôme | Cause |
|----------|--------|
| Textes secondaires illisibles | Opacités Tailwind (`text-white/72`) + **GSAP** qui animait `opacity` des paragraphes et, en Phase 3, un **ScrollTrigger** sur tout le contenu du Hero (`opacity: 0.35`) |
| Header FR blanc / EN sombre | `useHeroOverlap` initialisé à `false` → flash header clair ; condition `rect.top < 72` trop stricte |
| Bandeau gris-blanc en bas du Hero | Gradient `via-white/40 to-white` dans `HeroBackground` |
| Kobee coupée / pieds dans la section suivante | `min-h: 100svh` + `overflow: hidden` + mascotte en bas de pile ; fade contenu trop tardif |
| Hex peu immersif | Mask gauche à 0 % + scrim `rgba(5,9,20,0.94)` qui éteint le réseau |
| Mission / Expertise génériques | Cartes `bg-white` + `border-neutral-200` sans rappel hex / or / bleu |

### Fichiers modifiés

- `src/components/sections/HeroHome.tsx`
- `src/components/sections/HeroBackground.tsx`
- `src/components/sections/HexField.tsx` (inchangé structurellement ; styles parent)
- `src/pages/Home.tsx`
- `src/hooks/useHeroOverlap.ts`
- `src/components/layout/Header.tsx`
- `src/components/sections/ServicesGrid.tsx`
- `src/components/sections/ProcessSection.tsx`
- `src/index.css`

### Améliorations Hero

- Couleurs pleines : titre `#F3F6FA`, sous-titre `#E8EEF6`, description `#C5D0DE` (plus d’opacité héritée)
- GSAP limité au badge, aux mots du slogan et à la mascotte — **paragraphes et CTAs restent à opacity 1**
- `onComplete` force la visibilité
- Composition 2 colonnes desktop ; pile mobile texte → CTAs → Kobee entière

### Fond hexagonal

- Mask gauche à ~22 % (hex visibles derrière le texte, plus denses à droite)
- Scrim réduit (`hero-readability-scrim`)
- Fade ScrollTrigger **uniquement** sur la couche hex (dissipation), pas sur le copy
- Particules / pulses de liens masqués sur mobile

### Kobee

- Taille `min(72vw, 220px)` → 420px desktop
- Plus de `min-height: 100svh` forcé sur mobile (`max-md:min-h-0`)
- Fade mascotte au scroll (`60% → bottom`) pour qu’elle ne déborde pas dans Mission
- Asset officiel inchangé

### Mobile

- Hero en hauteur naturelle (contenu + mascotte visibles)
- Boutons full-width empilés
- Hex plus visibles (opacity 0.85)

### Header

- `overHero || (accueil + haut de page)` → même traitement FR/EN
- Glass `bg-night-bg/80` + blur sur Hero
- Reprend le header clair **après** sortie du Hero
- Navigation / CEO / i18n non réécrits

### Transition Hero → suite

- Suppression du dégradé blanc
- Bas de Hero : fondu vers `#0D1B30`
- `.home-continue` : nuit → bleu profond → page claire
- Section Mission avec `HexField` lite + panneau `mission-panel`

### Mission / Expertise / Processus

- Mission : hex lite, bordure bleu/or, lumières
- Cartes Services / Process : classe `kobe-card` (fond #f7fbff, bordure brand, hover)
- Axe Process : dégradé brand → accent
- Contenus métier **non réécrits**

### Performance

- Pas de Lenis / Three
- Moins d’animations GSAP sur le copy
- Mix-blend du glow curseur retiré
- Cleanup ScrollTrigger via `gsap.context().revert()`

### Tests

| Commande | Résultat (session 3.1) |
|----------|-------------------------|
| `npx tsc -b` | **exit 0** |
| eslint fichiers 3.1 | `useHeroOverlap` : règle `set-state-in-effect` **évitée** (plus de setState synchrone hors listener) |
| `npm run lint` projet | **22 problems (20 errors, 2 warnings)** — **une erreur de moins** que le baseline Phase 2 (21 erreurs) : `useHeroOverlap` n’appelle plus `setState` de façon synchrone dans l’effet. Le reste = dette préexistante |
| `npm run build` | Phase 3 **exit 0** ; relance 3.1 non aboutie dans cette passe (prerender long) |

### Captures

Dossier : `docs/phase3.1-screenshots/` (et reprises Phase 3 dans `docs/phase3-screenshots/`).

Mesure DOM locale (navigateur) : header `rgba(5, 9, 20, 0.8)`, H1 `#F3F6FA` opacity 1, sous-titre `rgb(232, 238, 246)`. L’outil capture a parfois composé un calque sans le texte — **ne pas conclure à un Hero vide**.

### Bilan honnête

**Fait :** causes du contraste, du bandeau blanc, du header FR/EN, du clip Kobee, de la Mission trop « carte blanche ».

**Pas terminé / à revoir à l’œil nu sur la machine :**
- Immersion hex « réseau vivant » encore perfectible (SVG 2D, pas Three)
- Screenshots 3.1 desktop parfois trompeurs (compositor)
- Lint global toujours sale (dette antérieure)
- Build prerender 3.1 non réexécuté après les derniers tweaks header/z-index
- Programmes / CTA / autres pages hors scope

**Critère premium :** nettement mieux ancré (couleurs, header, transition, mission), mais ce n’est **pas** encore le niveau « site international wow » de bout en bout. Une passe visuelle humaine (360–1440 px) reste nécessaire.

---

## PHASE 3.2 — AUDIT VISUEL ET VALIDATION PREMIUM

**Date :** 2026-12-14 (workspace local)  
**Méthode :** inspection code + mesures DOM (CDP) + captures `Page.captureScreenshot` + `tsc` / `lint` / `build`.

### 1. Défauts réellement observés

| Défaut | Observation |
|--------|-------------|
| Kobee invisible / opacity 0 | **Confirmé DOM** : conflit ScrollTrigger (`gsap.to` opacity→0 sur `.hero-anim-mascot`) avec l’intro GSAP |
| Slogan partiel / « Nous » fantôme | Stagger mot-à-mot + `translateY` sur `inline-block` |
| Bouton secondaire illisible | Variant `secondary` (fond blanc) vs texte clair |
| Header sombre hors Hero | Mesure scroll coincée ; `overHero` ne basculait plus |
| Hex trop étouffés | Scrim + mask trop opaques |
| Overflow coupant Kobee | `overflow-hidden` sur `#hero` |
| Captures « vides » | Outil screenshot UI parfois trompeur ; **CDP + métriques DOM** = source de vérité |

### 2. Causes techniques

- Double animation GSAP sur la même propriété `opacity` de la mascotte (intro + scrub ScrollTrigger).
- Header : dépendance exclusive à un hook HMR-sensible ; scroll programmatique sans listener local.
- Composition Hero : `overflow-hidden` + viewport forcé.

### 3. Corrections effectuées

- Suppression du fade ScrollTrigger sur Kobee (gardé seulement sur la couche hex).
- Intro GSAP : fade sur badge / titre / mascotte **sans** stagger mot-à-mot.
- Bouton CTA 2 : variant `outline` + CSS forcé fond translucide / texte `#F3F6FA`.
- Header : mesure locale `getBoundingClientRect().bottom > 72` (authoritative) + hook IO/scroll.
- Retrait `overflow-hidden` du Hero ; padding bas augmenté.
- Scrim/mask hex assouplis ; particules toujours off mobile.
- Mission : filet brand + hex lite un peu plus visibles.
- Cartes Expertise : eyebrow « Expertises » (évite le doublon titre) ; `kobe-card` conservé.

### 4. Fichiers modifiés

`HeroHome.tsx`, `HeroBackground.tsx`, `Home.tsx`, `Header.tsx`, `useHeroOverlap.ts`, `ServicesGrid.tsx`, `index.css` (+ Process/Services styles déjà en 3.1).

### 5–8. Résultats validation

| Zone | Résultat |
|------|----------|
| Desktop FR/EN | Header dark en haut (`bg-night-bg/80`) ; textes `#F3F6FA` / `#E8EEF6` ; mascotte `opacity:1` et dans le clip 1440×900 (mesures CDP : box ~440×470) |
| Mobile 390×844 | Slogan complet ; `cropped:false` ; mascotte dans le flux sous les CTAs |
| FR/EN header | Même logique ; bascule **claire** après sortie Hero (`bg-white/88` mesuré à scrollY≈2600) |
| Transition | Fond nuit → `#0D1B30` → page claire ; hex scrub ; plus de bande blanche |

**Limitation honnête :** le SVG HexField reste 2D (pas un réseau 3D). Amélioré, mais pas « wow cinéma ». Three.js **non** ajouté (non justifié pour le coût).

### 9. Tests

| Commande | Résultat |
|----------|----------|
| `npx tsc -b` | **exit 0** |
| `npm run lint` | **22 problems (20 errors, 2 warnings)** — **identique Phase 3.1** |
| eslint fichiers 3.2 ciblés | **exit 0** |
| `npm run build` | **exit 0** (Vite + prerender 18 routes) — confirmé après corrections |

### 10. Captures

Dossier : `docs/phase3.2-screenshots/`

| Fichier | Contenu |
|---------|---------|
| `p32-hero-fr-desktop.png` | Hero FR 1440×900 |
| `p32-hero-en-desktop.png` | Hero EN 1440×900 |
| `p32-hero-fr-mobile.png` | Hero FR mobile (390@2x) |
| `p32-hero-en-mobile.png` | Hero EN mobile |
| `p32-transition-mission.png` | Transition vers Mission |
| `p32-mission.png` | Section Mission |
| `p32-expertise.png` | Expertise / Services |
| `p32-process.png` | Processus |
| `p32-header-scrolled.png` | Header après scroll |

### 11. Problèmes non résolus

- Immersion hex : perfectible (SVG vs expérience 3D).
- Certaines descriptions d’images auto ignorent Kobee alors que le DOM confirme sa présence — **ne pas se fier uniquement à la légende IA**.
- Dette lint préexistante (20/2) inchangée.
- Programmes / CTA / autres pages hors scope.
- Lenis toujours non global.

### Verdict

**Partiellement validé.**

Les **régressions bloquantes** de 3.1 (mascotte à opacity 0, header coincé sombre, bouton illisible, overflow) sont **corrigées et prouvées** par mesures DOM + build vert.  
Le niveau « site international wow » n’est **pas** entièrement atteint (hex SVG, rythme des sections claires encore classique).

---

*Fin du rapport — workspace local = source de vérité. Phase 3.2 = audit visuel + validation.*


# Audit refonte KOBE — vs cahier des charges

**Date :** 2026-12-09  
**Dépôt :** `kobecorp-official-website`  
**Cible :** cahier des charges refonte Cursor v1.0 (5 déc. 2026)  
**Règle respectée :** audit avant modification structurelle.

---

## 1. Stack et architecture

| Élément | État |
|--------|------|
| Framework | Vite 7 + React 19 + TypeScript + React Router 7 |
| Styles | Tailwind 3 — thème clair (`bg-white`, `brand #0b5cff`, `accent #c9a227`) |
| i18n | FR/EN via `LanguageContext` + `utils/i18n.ts` + contenus data |
| Routes | `/:lang/...` + redirections legacy |
| Build | `tsc` → SEO assets → sitemap → optimize images → vite build → prerender (Playwright) |
| CMS | Aucun — contenus en dur dans `src/data` / `i18n` |
| Backend | Aucun API dans ce dépôt — formulaire non branché |

**Décision :** conserver la stack (conforme cahier §0.1 / §20). Pas de changement de framework.

---

## 2. Cartographie des pages

| Route | Fichier | Contenu clé |
|-------|---------|-------------|
| `/:lang` | `Home.tsx` | Hero, services, programmes, missions, process, CTA |
| `/:lang/services` | `Services.tsx` | SaaS pricing teaser + 4 services détaillés |
| `/:lang/programmes` | `Programmes.tsx` | Freelances, étudiants, open source, networking |
| `/:lang/about` | `About.tsx` | Histoire, équipe, valeurs, garanties |
| `/:lang/portfolio` | `Portfolio.tsx` | Placeholder « projets à venir » (sobre) |
| `/:lang/contact` | `Contact.tsx` | Formulaire + infos + FAQ |
| `/:lang/privacy` | `Privacy.tsx` | Confidentialité |
| `/:lang/legal` | `Legal.tsx` | Mentions |
| `/:lang/terms` | `Terms.tsx` | CGU |
| 404 | `NotFound.tsx` | Présente |

**Nav actuelle :** Accueil · Services · Programmes · À propos · Portfolio · Contact (+ CTA CEO Ben Djibril).

**Écart nav cahier :** pas d’entrée « Solutions / Produits », programmes pas renommés « Écosystème ».

---

## 3. Synthèse écarts (présent / à améliorer / absent)

### Déjà présent et correct (à préserver)

- Structure home proche du cahier (Hero → expertises → programmes → process → CTA)
- Multilingue FR/EN avec URLs localisées + legacy redirects
- SEO composant (title, description, OG, canonical, hreflang, JSON-LD partiel)
- `robots.txt` + génération sitemap + prerender
- Cookie banner + préférences (UI) + pages légales
- Portfolio sobre sans faux projets publiés
- Logos / favicons / OG image en place
- Palette charte documentaire stockée (`src/constants/brandPalette.ts`) — pas encore appliquée
- Header responsive (breakpoints xl/2xl) récemment corrigé

### Présent mais à améliorer / risqué

| Sujet | Constat | Fichiers |
|-------|---------|----------|
| Hero | Slogan émotionnel, centré, fond clair grille — pas la promesse métier + dark + mascotte | `HeroHome.tsx`, `i18n.ts`, `HeroBackground.tsx` |
| Palette | 3 sources : Tailwind logo `#0b5cff`, charte doc `#2FA0D9`, cahier `#075BDF` | `tailwind.config.js`, `brandPalette.ts`, cahier §3.2 |
| Garanties | 99.9% SLA, 90%+ coverage, 6 mois support, garantie emploi/remboursement affichés | `servicesPageContent.ts`, `About.tsx`, `contactFaqs.ts` |
| WhatsApp | Chat `wa.me` + canal annonces séparé | `siteContent.tsx`, `utils/whatsapp.ts` |
| Adresse | Site : Carrefour Belle Mère — charte image : Anguissa | `siteContent.tsx` vs asset charte |
| Formulaire contact | UI complète mais `handleSubmit` force toujours `error` — EmailJS prévu mais non câblé | `Contact.tsx`, `.env.example` |
| Cookies analytics | Catégorie « analytics » sans outil branché (GA/Matomo/…) | `CookieContext.tsx` |
| Témoignages | Données type Marie Dubois / TechCorp (non authentifiées) — composant **non monté** sur Home | `testimonials.tsx`, `TestimonialsSection.tsx` |
| Images services | Unsplash externes (stock) | `servicesPageContent.ts` |
| Tarifs | Prix mensuels HT sur teaser ; forfaits annuels sur pricing externe — à clarifier | `pricingPlans.ts`, `SaaSPricing.tsx`, i18n |
| Process | 5 étapes proches Discover→Evolve mais libellés FR différents | `ProcessSection.tsx` |
| Design system | Boutons/cartes existent mais tokens incomplets vs cahier dark/hex | `components/ui/*` |
| Typo | Inter + Space Grotesk — cahier préfère Manrope | `tailwind.config.js` |

### Absent (par rapport au cahier)

- Mascotte abeille Hero
- Fond hexagonal animé bleu/or
- Direction dark premium (`#050914`)
- Page / section Solutions–Produits dédiée
- Bloc « Écosystème » nommé et distinct
- Analytics réel + plan d’événements
- Envoi formulaire (EmailJS ou backend) + anti-spam serveur
- Validation serveur / rate limit / PJ sécurisées
- Tableau comparatif SaaS complet sur le site officiel (lien externe seulement)
- CGV dédiées offres (au-delà CGU)
- Page confirmation formulaire dédiée

---

## 4. Risques crédibilité (P0 métier)

À **valider ou retirer** avant publication design :

1. SLA **99,9 %** et CDN global  
2. Couverture tests **90 %+**  
3. Support **6 mois** post-livraison  
4. **Garantie emploi ou remboursement** (formation)  
5. Disponibilité / réponse **24/7** et **&lt; 2h**  
6. Tarifs Good Deal / Pro / Ultra (mensuel vs annuel, taxes)  
7. Slogan programme freelances « Facture tes clients sans créer ta boîte »  
8. Témoignages fictifs (ne pas les remonter en Home)  
9. Coordonnées officielles (tél, email, adresse, WhatsApp wa.me, réseaux)

---

## 5. Identité visuelle — état

| Source | Bleu | Or | Fond |
|--------|------|-----|------|
| Site actuel (Tailwind) | `#0b5cff` | `#c9a227` | Blanc |
| Charte doc (stockée) | `#2FA0D9` | `#DFA21C` | Clair / noir barre |
| Cahier refonte | `#075BDF` / `#20B8FF` | `#FFB900` | `#050914` dark |

**Blocage design :** figer **une** palette + mode (dark full / light / hybride) avant tokens Tailwind.

---

## 6. Plan actualisé (post-audit)

### Phase A — Audit ✅ (cette livraison)
- Cartographie + écarts + risques métier documentés ici.

### Phase B0 — Décisions propriétaire (bloquant, court)
- [ ] Palette finale — **proposition mascotte** dans `docs/brand/PALETTE-PROPOSITION.md` (à valider)
- [ ] Dark / light / hybride — **hybride recommandé** (à valider)
- [x] Fichier source mascotte abeille — stocké `public/assets/brand/kobe-bee-mascot-original.png`
- [ ] Liste services/produits réellement vendus
- [ ] Validation ou retrait des garanties chiffrées
- [x] WhatsApp officiel (`wa.me` chat + canal) — adresse à reconfirmer vs charte
- [ ] Tarifs et périodicités

### Phase B1 — Fondations design (après B0) ✅ pilote
- Tokens Tailwind alignés palette mascotte (`brand` / `accent` / `night`)
- Hero Accueil sombre + mascotte + hexagones
- Footer sombre (moment de marque) ; pages internes restent claires
- Mission déplacée hors du premier viewport
- `prefers-reduced-motion` + `low-perf-mode` sur le pulse hexagonal

### Phase B2 — Contenu & conversion P0
- [x] Réécriture Hero (promesse métier) — `i18n.ts`
- [x] Reformulation garanties (sans 99,9 % / 90 %+ / 6 mois / emploi-remboursement / &lt; 2h) — Services, About, FAQ, Programmes
- [x] Portfolio modèle prêt (sans faux projets) + meta honnêtes
- [x] Ne pas activer témoignages non autorisés
- [x] Clarifier Services vs Écosystème (nav « Écosystème », copy Programmes / About)
- [x] Slogan héritage FR/EN + contraste Hex Hero/Footer

### Phase C — Pages une par une
- [x] Accueil (Hero héritage + lisibilité hex)
- Services / Programmes / About / Contact / Portfolio — itération continue

### Phase D — Fonctionnalités
- [x] Brancher EmailJS + honeypot (`contactEmail.ts`, `Contact.tsx`) — renseigner `VITE_EMAILJS_*` dans `.env`
- [x] Analytics GA4 derrière consentement (`AnalyticsConsent.tsx` + `VITE_GA_MEASUREMENT_ID`)
- [x] WhatsApp contact → `wa.me/237655938501` (canal conservé en `whatsappChannel`)

### Phase E — Qualité
- Perf, a11y, lint/build, SEO check, déploiement

---

## 7. Complément audit fonctionnalités (2026-12-09)

Confirmé / précisé :

- Formulaire : stub volontaire (« bientôt disponible ») ; **pas** de dépendance `@emailjs/browser` malgré `VITE_EMAILJS_*` dans `.env.example`.
- Cookies : UI + storage OK ; analytics/marketing documentés comme « futur » (`.github/COOKIES-DOCUMENTATION.md`) — aucun script chargé.
- `ContactSection.tsx` : **composant mort** avec données erronées (`+225`, Abidjan) — à supprimer ou corriger avant tout remount.
- Docs `DEPLOYMENT.md` listent des `VITE_*` non présents dans `.env.example` ni consommés.
- Pipeline SEO (sitemap, prerender, OG assets, robots) : OK.

## 7bis. Complément audit pages / SEO / contenu (2026-12-09)

- **i18n dual** : `t()` partiel ; beaucoup de ternaires `language === 'fr'` dans les pages (`About.tsx` surtout) ; bloc `services` dans `i18n.ts` incomplet.
- **Hero home** : premier viewport surchargé (badge + H1 + 2 textes + CTAs + **card mission** dans le même bloc) — écart fort vs « une composition » brand-first.
- **Tarifs** : prix actif `/mois HT` mais strikethrough labellisé **« Paiement Annuel »** → lecture ambiguë ; pas de toggle ; schema Offer sans période de facturation.
- **Portfolio** : page honnête (vide) mais **meta SEO** parle encore de « réalisations » ; page indexée (priority 0.7).
- Composants orphelins : `TestimonialsSection`, `TechnologiesSection` (en plus de `ContactSection`).
- Locale par défaut technique : `en` (`x-default` / canonical `/`).

## 8. Prochaine action recommandée

B1 pilote livré. Suite : **B2** réécriture Hero (promesse métier) + nettoyage garanties, après validation des textes et engagements.  
Si le serveur de dev tournait déjà avant le changement de `tailwind.config.js`, un redémarrage de `npm run dev` recharge pleinement les tokens Tailwind.

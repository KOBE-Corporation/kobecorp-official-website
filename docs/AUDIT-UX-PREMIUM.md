# Audit UX/UI — KOBE Corporation (2026-03-13)

## 1. Architecture actuelle

| Élément | Constat |
|--------|---------|
| Stack | Vite 7 + React 19 + React Router 7 + Tailwind 3 + TypeScript |
| Animations | CSS custom + `IntersectionObserver` (`useScrollAnimation`) — **pas** de Framer Motion / GSAP |
| i18n | FR/EN (`i18n.ts` + ternaires locaux) |
| Identité | Tokens `brand` / `accent` / `night`, HexField, mascotte, mode hybride dark Hero/footer |
| Pages | Accueil, Services, Programmes (Écosystème), About, Portfolio, Contact, légal |

## 2. Analyse visuelle Accueil (ordre d’apparition)

| Section | Qualité | Verdict |
|---------|---------|---------|
| Hero | Fort (hex, mascotte, slogan) | À pousser : révélation typo, header ton nuit, pulsations hex plus riches |
| Mission | Card centrée correcte | Trop plate / « carte générique » |
| Services | Grille 4 cards | Hover basique, apparition OK |
| Écosystème | Preview OK | Différenciation Services clarifiée |
| Missions | Bloc brand fort | Bon différenciateur |
| Process | Steps OK | Peu de rythme |
| CTA | Standard | À densifier légèrement |
| Footer | Hex + newsletter | Newsletter + consent déjà présents |

## 3. Points forts à conserver

- Palette mascotte (`#0071FC`, `#FDC002`, `#050914`)
- HexField neural network
- Slogan héritage FR/EN
- Mode hybride (Hero/footer dark, pages light)
- `prefers-reduced-motion` + `low-perf-mode`
- Formulaire EmailJS + honeypot, GA derrière consentement
- WhatsApp `wa.me`, newsletter footer avec case à cocher

## 4. Défauts à corriger (priorité)

1. Header toujours blanc — rupture visuelle sur Hero sombre
2. Pas d’indication de section active au scroll (Home)
3. Slogan sans révélation progressive
4. Interactions boutons / cards encore « template »
5. Mission en card générique
6. Typo Inter + Space Grotesk OK mais hiérarchie Hero perfectible

## 5–6. Animations existantes / manquantes

**Présent :** fade/slide via IO, pulse hex, float shapes light hero, page loader  
**Manquant :** header adaptatif, progress scroll, reveal slogan mot à mot, parallaxe légère, hover premium cohérent

## 7. Responsive

- Hero viewport `100svh-4rem` OK
- Nav desktop à partir de `xl` — dense mais géré
- Hex masqué sous texte à gauche — OK

## 8. Performance

- Pas de lib d’animation lourde (bien)
- Hex SVG permanent — déjà atténué mobile / low-perf
- Images via `OptimizedImage` + scripts sharp

## 9. Propositions

P0 : Header adaptatif Hero + progress + section active  
P0 : Hero slogan reveal + float mascotte subtil  
P1 : Hover cards / boutons premium  
P1 : Mission + Process plus éditoriaux  
P2 : Micro-interactions (éviter curseur custom coûteux)

## 10. Plan d’intervention

1. Audit (ce document) ✅  
2. Header vivant + scroll progress ✅  
3. Hero premium (slogan reveal, Kobee float, parallaxe hex) ✅  
4. Sections Accueil (Services / Écosystème / Mission / Process / CTA) ✅  
5. Portfolio extensible (slots vides) + Footer reveal + focus formulaire ✅  

## 11. Rapport d’implémentation (vague actuelle)

| Zone | Fichiers clés | Statut |
|------|---------------|--------|
| Header adaptatif | `Header.tsx`, `NavigationMenu.tsx`, `useHeroOverlap`, `useActiveSection`, `ScrollProgress` | Fait |
| Hero | `HeroHome.tsx`, `HeroBackground.tsx`, `HexField.tsx`, `useParallax` | Fait |
| Accueil | `Home.tsx`, `ServicesGrid`, `ProgramsPreview`, `ProcessSection`, `CTASection` | Fait |
| Portfolio | `Portfolio.tsx` — grille de slots « à venir », 0 faux projets | Fait |
| Footer | Newsletter + consent + reveal scroll | Fait |
| Perf | transform/opacity, reduced-motion, low-perf | Respecté |

### Restant recommandé
- Polish page Services / About (même langage hover)
- Vérifier build + captures mobile
- Config `.env` EmailJS / GA (hors UX)

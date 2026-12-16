# Composants motion (préparation — non implémentés)

Emplacement recommandé : `src/components/motion/`

| Composant | Responsabilité | Lib prévue |
|-----------|----------------|------------|
| `PageScrollPolish.tsx` | Orchestrateur scroll générique (headers / stagger / panels / parallax) | GSAP ScrollTrigger — **actif** |
| `HomeScrollPolish.tsx` | Wrapper Home → `PageScrollPolish` | GSAP ScrollTrigger — **actif** |
| `ScrollReveal.tsx` | Apparition au scroll (fade / slide) | Hook `useGsapScrollReveal` + `useScrollAnimation` |
| `TextReveal.tsx` | Révélation typo (mots / lignes) | GSAP ou Motion |
| `ImageReveal.tsx` | Masque / clip images | GSAP |
| `Parallax.tsx` | Décalage scroll léger | Étendre `useParallax` existant ; GSAP si complexe |
| `MagneticButton.tsx` | Attraction pointeur (desktop) | Motion |
| `AnimatedCounter.tsx` | Compteurs (données réelles uniquement) | Étendre `useCounter` existant |
| `PageTransition.tsx` | Transition routes (non bloquante) | Motion + React Router |
| `ScrollProgress.tsx` | Barre de progression | **Déjà** : `src/components/ScrollProgress.tsx` |
| `HexagonalBackground.tsx` | Fond hex | **Déjà** : `src/components/sections/HexField.tsx` (+ HeroBackground) |
| `InteractiveGlow.tsx` | Glow pointeur discret | Motion / CSS ; désactiver mobile & reduced-motion |

## Règles

1. Ne pas dupliquer `HexField` / `ScrollProgress` / `useScrollAnimation` — étendre.
2. Tout composant doit respecter `shouldSimplifyMotion()` (`src/lib/animation`).
3. Cleanup obligatoire (GSAP `context.revert()`, Lenis `destroy()`, Three dispose).
4. Three.js : import dynamique via `loadThree()` uniquement.
5. Lenis global : **pas encore** — attendre Phase animation dédiée + `bindLenisToScrollTrigger`.

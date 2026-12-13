# Proposition palette — alignée sur la mascotte KOBE

**Date :** 2026-12-10  
**Statut :** validée le 2026-12-10 — tokens Tailwind + Hero pilote.  
**Source prioritaire :** mascotte officielle (`public/assets/brand/kobe-bee-mascot-original.png`)

## Pourquoi cette direction

La mascotte porte déjà l’identité digitale : jaune miel lumineux, bleu électrique, cyan des ailes, noir profond, blanc.

- La **charte documentaire** (`#2FA0D9` / `#DFA21C`) reste utile pour les documents imprimés.
- Le **bleu actuel du site** (`#0b5cff`) est déjà proche du bleu mascotte.
- Le **cahier** (`#075BDF` / `#FFB900`) va dans le bon sens (électrique + or), mais on aligne les tokens sur les pixels réels de la mascotte.

## Tokens proposés

| Rôle | Hex | Origine |
|------|-----|---------|
| Bleu principal (CTA, liens) | `#0071FC` | ailes / bleu électrique mascotte |
| Bleu profond (hover, texte sur clair) | `#0048DC` | ombres d’ailes |
| Bleu nuit (yeux, profondeur) | `#022D8F` | iris |
| Cyan lumineux (lueurs, hexagones) | `#1FC3FB` | reflets d’ailes |
| Cyan vif | `#01CBFD` | highlights |
| Jaune mascotte (accents, badges) | `#FDC002` | corps / visage |
| Jaune clair (hover, lueurs) | `#FDCF02` | highlights visage |
| Or / ombre jaune | `#F6A002` | volume du jaune |
| Noir | `#000000` | fond, t-shirt, contour |
| Noir UI | `#0A0A0A` | surfaces sombres |
| Blanc | `#FFFFFF` | gants, texte sur sombre |
| Texte principal (dark) | `#F3F6FA` | lisibilité |
| Texte secondaire (dark) | `#AAB8CA` | métadonnées |
| Fond page dark | `#050914` | hero / footer |
| Surface dark | `#0D1B30` | cartes sur fond sombre |
| Texte principal (light) | `#171717` | pages longues |
| Texte secondaire (light) | `#484848` | corps de texte |
| Fond page light | `#FFFFFF` | lecture |
| Surface light | `#F5F7FA` | cartes |

## Mode d’affichage recommandé : hybride

- **Sombre** : Hero, footer, moments de marque (la mascotte y est née).
- **Clair** : services, à propos, contact, pages légales (lecture longue).
- Bleu = action. Jaune = accent rare (pas tout colorer).
- Le jaune `#FDC002` ne sert **pas** de texte sur blanc (contraste insuffisant). Sur fond clair, utiliser `#8A6A00` ou le bleu pour le texte d’accent.

## Ce qu’on n’applique pas tel quel

- Charte doc `#2FA0D9` trop cyan/papier pour matcher la mascotte à l’écran.
- Or document `#DFA21C` trop sourd à côté du jaune `#FDC002`.

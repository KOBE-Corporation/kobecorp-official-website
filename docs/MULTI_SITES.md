# Architecture multi-sites (multi-tenant front)

Un seul projet sert le site principal et les sites des programmes, avec la même identité visuelle.

| Site | Identifiant | Production | Local (dev) | En ligne |
|------|-------------|------------|-------------|----------|
| Site principal | `kobe` | www.kobecorporation.com | http://localhost:5173 | oui |
| Freelance | `freelance` | freelance.kobecorporation.com | http://freelance.localhost:5173 | non |
| Étudiants / stages | `students` | students.kobecorporation.com | http://students.localhost:5173 | non |
| Open source | `opensource` | opensource.kobecorporation.com | http://opensource.localhost:5173 | non |
| Communauté | `community` | community.kobecorporation.com | http://community.localhost:5173 | non |

Les adresses `*.localhost` fonctionnent sans configuration dans Chrome et Edge (pas de fichier hosts).

## Changer de site en local

Deux façons, au choix :

- **Par l'adresse** (laisser `VITE_DEV_TENANT=` vide dans `.env`) : ouvrir directement
  `http://freelance.localhost:5173`, `http://students.localhost:5173`, etc.
- **Manuellement** : dans le `.env` à la racine, mettre par exemple `VITE_DEV_TENANT=community`, sauvegarder
  (Vite redémarre tout seul), puis recharger `http://localhost:5173`. Ce site s'affiche alors sur toutes les adresses.
  Remettre la valeur vide pour revenir au fonctionnement par l'adresse.

`VITE_DEV_TENANT` n'est lue qu'en développement : `vite build` l'ignore, et le `.env` est exclu de l'image Docker.
`setup-front/.env` (Docker Compose sur le VPS) n'a rien à configurer pour les sites.

## Organisation du code

- `src/tenants/registry.ts` : liste des sites (nom, sous-domaine, `live`, programme associé).
- `src/tenants/resolveTenant.ts` : choix du site (`VITE_DEV_TENANT` en dev, sinon sous-domaine, sinon site principal),
  `getTenantUrl()` pour les liens entre sites, `isTenantReachable()`.
- `src/tenants/kobe/KobeApp.tsx` : le site principal (routes inchangées).
- `src/tenants/program/` : gabarit commun des sites de programmes (en-tête, pied de page, accueil).
  Un site qui a besoin de pages propres aura son dossier `src/tenants/<id>/`.
- `src/routing/localeRoutes.tsx` : routes de langue partagées (`/fr`, `/en`).
- Le reste de `src/` (composants, contextes, cookies, langue, animations) est le noyau partagé.

## Règles de sécurité pour le site principal

- Un site avec `live: false` n'est **jamais** affiché en production : l'adresse retombe sur le site principal
  et les boutons de la page Écosystème restent « Bientôt disponible ».
- En dev, les boutons pointent vers les sites locaux avec la mention « Aperçu local ».
- Les sites non publiés sont en `noindex, nofollow`.
- Le build, le Dockerfile, nginx et le pipeline CI/CD du site principal sont inchangés.

## Cookies

Le consentement est enregistré dans un cookie sur `.kobecorporation.com` : un seul choix vaut pour tous les sites,
et le choix le plus récent l'emporte. En local, chaque `*.localhost` a son propre choix (limite des navigateurs).

## Mise en ligne d'un site (à faire quand Cloudflare est prêt)

Une seule image Docker sert tous les sites : le navigateur choisit le site selon l'URL.
nginx (`setup-front/nginx.conf`, `map $host $kobe_program_host`) sert déjà le shell SPA `/index.html`
aux sous-domaines des programmes, car les pages pré-rendues sont celles du site principal.

1. Créer l'enregistrement DNS du sous-domaine dans Cloudflare (proxy activé).
2. Faire suivre ce sous-domaine vers le conteneur `kobecorporation-web` dans le proxy du VPS
   (`blogpress-nginx`), comme pour www.
3. Mettre `live: true` dans `src/tenants/registry.ts`, puis déployer.
4. Vérifier : page d'accueil, liens vers le site principal, bannière cookies, `robots`, canonical.
5. Plus tard, si le référencement du site compte : pré-rendu et sitemap propres à ce sous-domaine.

## Backend (prochaine étape)

Client API commun dans le noyau : URL de l'API par environnement, en-tête `X-Tenant-Id: <id>` envoyé aux
microservices Spring Boot, CORS à autoriser pour chaque sous-domaine. Le service email dédié servira le
formulaire de contact, la newsletter et les candidatures des programmes.

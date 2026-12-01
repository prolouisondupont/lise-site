# Avancement du projet — site candidature de Lise (CCNT)

> **Dernière mise à jour : 2026-12-01** · Version 0.1.1 · Étape : initialisation terminée et validée en production, aucune section intégrée.
>
> Ce fichier résume l'état réel du projet pour un·e collaborateur·rice (dont Claude chat) qui n'a pas
> accès au code en direct. Il est tenu à jour par Claude Code à chaque étape.
> Sources de vérité : [CLAUDE.md](../CLAUDE.md) (cahier des charges, design, méthode) ·
> [CHANGELOG.md](../CHANGELOG.md) (historique) · le code du dépôt.

## Liens utiles

| Quoi | Où |
| --- | --- |
| Dépôt GitHub (public) | https://github.com/prolouisondupont/lise-site |
| Ce fichier (version brute, lisible par une IA) | https://raw.githubusercontent.com/prolouisondupont/lise-site/main/docs/AVANCEMENT.md |
| Cahier des charges (brut) | https://raw.githubusercontent.com/prolouisondupont/lise-site/main/CLAUDE.md |
| Changelog (brut) | https://raw.githubusercontent.com/prolouisondupont/lise-site/main/CHANGELOG.md |
| Maquettes Figma | https://www.figma.com/design/RDPIuKVZb1aeO2bza9b2Ke/Lise---Site |
| Site (Vercel, production) | https://lise-site-louison-dupont-s-projects.vercel.app |
| Studio Sanity | https://lise-site-louison-dupont-s-projects.vercel.app/admin (local : http://localhost:4321/admin) |

## Le projet en bref

Site « CV interactif » de Lise, candidate au poste de chargée de communication du CCNT (centre
chorégraphique national). Le site **montre** ce qu'elle ferait dans le poste : formats de posts,
Reels, carrousels, pages web, plan de com, mis en situation (faux téléphone Instagram, navigateur…),
autour d'une pièce fictive « MUE » (Jour J : vendredi 26 février 2027). Site en français.

4 pages : **Accueil**, **Danser**, **Regarder**, **Raconter**, chacune composée de sections (détail dans CLAUDE.md §4).

## Stack et versions (vérifiées le 2026-12-01)

| Brique | Version | Rôle |
| --- | --- | --- |
| Astro | 7.4.13 | Framework, TypeScript strict |
| @astrojs/vercel | 11.0.22 | Hébergement Vercel |
| Sanity (Studio) | 6.25.0 | CMS, Studio embarqué sur `/admin` |
| @sanity/astro | 4.1.1 | Client Sanity + composant Visual Editing |
| Supabase JS | 2.120.0 | Suivi des consultations (pas encore actif) |
| pnpm | 12.25.1 | Gestionnaire de paquets (node_modules « hoisted ») |
| Node.js | 24.x | Local et Vercel |

Prévu plus tard (pas encore installé) : GSAP + ScrollTrigger, Lenis, View Transitions d'Astro.

## Architecture — décisions prises

1. **Pages publiques pré-rendues, prévisualisation en SSR.** Les 4 pages publiques sont générées au
   build avec le contenu *publié* (rapide, sans dépendance à Sanity au runtime). Une publication dans
   Sanity déclenchera un rebuild via webhook → Deploy Hook Vercel. La prévisualisation des *brouillons*
   passe par un miroir `/preview/*` rendu à chaque requête.
   *Pourquoi :* le guide officiel Sanity « Visual Editing with Astro » met tout le site en SSR ; on a
   choisi le mode mixte (documenté par Sanity) pour garder des pages publiques statiques, comme demandé.
2. **Studio embarqué sur `/admin`** (même domaine que le site). Conséquence utile : le cookie de draft
   mode n'est pas un cookie tiers (pas de souci Safari). Studio en français, simplifié pour Lise :
   pas de création/suppression des pages et des réglages (documents fixes).
3. **Visual Editing (« Aperçu en direct »)** : le Presentation Tool appelle `/api/draft-mode/enable`
   (secret validé par `@sanity/preview-url-secret`), qui pose un cookie. Les pages `/preview/*` lisent
   alors les brouillons avec « stega » (caractères invisibles qui rendent chaque texte cliquable pour
   l'éditer) et se rechargent à chaque modification. Sans cookie, `/preview/*` redirige vers la page publique.
4. **Une seule source pour les pages** : `src/lib/routes.ts` liste les 4 pages (id Sanity, slug, chemin),
   utilisée à la fois par le Studio et par le site.
5. **Variables d'environnement** déclarées et validées par `astro:env` (`astro.config.mjs`).
   Le project ID et le dataset Sanity (publics) ont une valeur par défaut.
6. **CSS natif** : tokens en custom properties (`src/styles/tokens.css`), styles scopés Astro, pas de framework CSS.

## Ce qui est fait

### Infrastructure
- [x] Projet Astro + TypeScript strict, build OK, `astro check` sans erreur.
- [x] Dépôt GitHub, projet Vercel importé et déployé (production OK : 4 pages, Studio, routes de prévisualisation).
- [x] Vercel : variables de production (`SANITY_API_READ_TOKEN`, `PUBLIC_SANITY_VISUAL_EDITING_ENABLED`, `PUBLIC_SITE_URL`), Deploy Hook, Vercel Authentication désactivée (site public).
- [x] Webhook Sanity → Deploy Hook Vercel (publication = rebuild).
- [x] **Testé en production le 2026-12-01** : Aperçu en direct (clic-pour-éditer, rechargement à la modification) et publication → rebuild Vercel → site public mis à jour. La chaîne Sanity → Astro → Vercel est validée.
- [x] Projet Sanity `l6lwv33x` (organisation Glas Design), dataset `production` (public).
- [x] CORS Sanity (avec credentials) : `http://localhost:4321`, `http://localhost:3333`, URL de production Vercel.

### Sanity
- [x] Schéma `settings` (singleton « Réglages du site ») : nom du site, CV (PDF), menu de navigation
      (libellé + page, glisser-déposer), coordonnées (e-mail, téléphone, LinkedIn, Instagram), SEO par défaut.
- [x] Schéma `page` : titre, slug (verrouillé), SEO de la page. **Pas encore de hero ni de sections.**
- [x] Objet `seo` : titre (≤ 60 car.), description (≤ 160 car.), image de partage.
- [x] Documents créés et publiés : `settings`, `page-accueil`, `page-danser`, `page-regarder`, `page-raconter`.
- [x] Schéma déployé, types TypeScript générés (`sanity.types.ts`).

### Design (fondations)
- [x] Couleurs : palette de base + couleurs de Lise (`--violet-intense`, `--encre`, `--rose-pale`, `--lilas`).
- [x] Échelle typo fluide (mobile 375 px → desktop 1440 px) : display 72→200 px, H1 56→120, H2 40→72,
      H3 28→44, chiffre 48→96, label 16→22, lead 24→40, body 17→20, caption 14→15.
- [x] Classes typographiques : `.t-display`, `.t-h1`…`.t-h3`, `.t-chiffre`, `.t-label`, `.t-lead`,
      `.t-quote`, `.t-caption`.
- [x] Police Mango Grotesque (Regular 400, SemiBold 600) en woff2.
- [x] Layout de base : `<html lang="fr">`, métadonnées SEO / Open Graph, lien « Aller au contenu ».
- [x] Navigation en pilule (Figma frame 37:301) : fond `--violet-intense`, liens `--lilas`, page active
      `--rose-pale`. Contrastes vérifiés : 6,35:1 et 9,58:1 (AA).
- [x] Chaque page affiche pour l'instant uniquement son titre (placeholder).

### Supabase (préparé, inactif)
- [x] Migration SQL `supabase/migrations/20261201000000_create_visits.sql` : table `visits`
      (id, created_at, version_slug, page, referrer, user_agent_hash), RLS activé sans policy.
- [x] Endpoint `POST /api/visit` : ne fait rien tant que `VISITS_TRACKING_ENABLED` n'est pas à `true`.
      Pas d'IP, pas de cookie, user agent haché, referrer réduit au domaine.

## En cours / bloquants

- **Lise pas encore invitée** dans le projet Sanity (rôle Editor).
- Variables Vercel définies pour Production uniquement (les déploiements de branche n'ont pas la prévisualisation).
- **Polices Kalice** : licence web pas encore achetée (prévu). En attendant, le site utilise Kalice via
  `local('Kalice Trial')` : elle s'affiche sur les ordinateurs où la version d'essai est installée
  (celui de Louison), Georgia ailleurs. Aucun fichier Trial n'est publié (licence d'essai : interdit sur
  un site). Après achat : déposer `Kalice-Regular.woff2` et `Kalice-Italic.woff2` dans `public/fonts/kalice/`.

## Prochaines étapes

1. Intégrer les sections une par une, page par page (méthode CLAUDE.md §9) :
   lire la section dans Figma → schéma Sanity + contenu de démo → composant Astro + requête GROQ →
   animation → vérifications (desktop/mobile, contraste, clavier, `prefers-reduced-motion`, Lighthouse) → commit.
   Première section prévue : **hero de l'Accueil** (« DANSER / REGARDER / RACONTER », Figma node 37:278).
2. Plus tard : schémas `format`, `post`, `piece`, `version` ; routage des versions `/[version]/…` ;
   fond `<GradientBackground>` ; animations ; activation du suivi Supabase.

## Questions ouvertes

- Achat de la licence web Kalice (prévu par Louison).
- Domaine personnalisé pour le site ?
- Liens inactifs de la nav : Figma = lilas à 55 % d'opacité (contraste 2,75:1, sous le seuil AA 4,5:1).
  Proposition : 82 % (≈ 4,6:1). En attente de décision.

## Arborescence clé

```
astro.config.mjs                Config Astro (adapter Vercel, Sanity, variables d'environnement)
sanity.config.ts                Config du Studio (structure, Aperçu en direct, français)
src/lib/routes.ts               Les 4 pages (source unique)
src/sanity/schemaTypes/         Schémas Sanity
src/sanity/lib/                 Chargement des données (published / brouillons), requêtes GROQ
src/pages/[...slug].astro       Pages publiques (pré-rendues)
src/pages/preview/[...slug].astro  Prévisualisation (SSR)
src/pages/api/                  draft-mode (enable/disable), visit
src/layouts/BaseLayout.astro    Gabarit HTML commun
src/components/                 Nav, PageView, DisableDraftMode
src/styles/                     tokens, polices, reset, styles de base
supabase/migrations/            SQL
```

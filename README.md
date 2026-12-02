# Site candidature de Lise — CCNT

CV interactif de Lise pour le poste de chargée de communication du CCNT.
Contexte complet du projet, design et méthode de travail : [CLAUDE.md](CLAUDE.md).

**Stack** : Astro 7 (TypeScript strict) · Sanity 6 (Studio embarqué sur `/admin`, Presentation Tool) ·
Vercel · Supabase (suivi des consultations, pas encore activé) · CSS natif.

## Démarrage

Prérequis : Node.js 24 (voir `.nvmrc`) et pnpm 12.

```sh
pnpm install
cp .env.example .env      # puis remplir SANITY_API_READ_TOKEN (voir ci-dessous)
pnpm dev                  # http://localhost:4321
```

| Adresse                          | Contenu                                                  |
| -------------------------------- | -------------------------------------------------------- |
| `http://localhost:4321/`         | Site public (contenu publié)                             |
| `http://localhost:4321/admin`    | Sanity Studio (connexion avec un compte membre du projet) |
| Studio → **Aperçu en direct**    | Presentation Tool : brouillons + clic-pour-éditer        |

Pour la prévisualisation en local, `.env` doit contenir `SANITY_API_READ_TOKEN` (token **Viewer**,
sanity.io/manage → projet → API → Tokens) et `PUBLIC_SANITY_VISUAL_EDITING_ENABLED=true`.

## Scripts

| Commande              | Rôle                                                                |
| --------------------- | ------------------------------------------------------------------- |
| `pnpm dev`            | Serveur de développement                                            |
| `pnpm build`          | Build de production (sortie Vercel dans `.vercel/output`)           |
| `pnpm check`          | Vérification TypeScript / Astro                                     |
| `pnpm typegen`        | Régénère `sanity.types.ts` après un changement de schéma ou de requête |
| `pnpm schema:deploy`  | Déploie le schéma dans Sanity (outils MCP, validation)              |

## Comment ça marche

- **Pages publiques** (`src/pages/[...slug].astro`) : pré-rendues au build avec le contenu **publié**.
  Une publication dans Sanity déclenche un webhook → Deploy Hook Vercel → rebuild.
- **Prévisualisation** (`src/pages/preview/[...slug].astro`) : rendue à chaque requête (SSR).
  Le Presentation Tool appelle `/api/draft-mode/enable`, qui valide le secret de Sanity et pose
  un cookie ; les pages `/preview/*` lisent alors les **brouillons** avec stega (clic-pour-éditer)
  et se rechargent à chaque modification. Sans cookie, `/preview/*` renvoie vers la page publique.
- Guide suivi : [Visual Editing with Astro](https://www.sanity.io/docs/visual-editing/astro-visual-editing)
  (adapté : sortie statique + routes SSR, Studio sur le même domaine).

## Arborescence

```
sanity.config.ts            Studio (structure, Presentation Tool, locale FR)
sanity.cli.ts               CLI Sanity + TypeGen
sanity.types.ts             Types générés (pnpm typegen)
src/
  lib/routes.ts             Les 4 pages fixes (ids, slugs, chemins) — source unique
  lib/page-view.ts          Chargement + nav + métadonnées d'une page
  sanity/
    env.ts                  projectId / dataset / apiVersion
    schemaTypes/            Schémas : settings, page, seo
    structure.ts            Organisation du Studio
    presentation/resolve.ts Correspondance documents ↔ URLs de prévisualisation
    lib/                    loadQuery, draft mode, requêtes GROQ
  pages/
    [...slug].astro         Pages publiques (pré-rendues)
    preview/[...slug].astro Prévisualisation (SSR)
    api/draft-mode/         enable / disable
    api/visit.ts            Suivi des consultations (inactif)
  layouts/BaseLayout.astro  <html lang="fr">, <head>, nav, Visual Editing
  components/               Nav (pilule), PageView, DisableDraftMode
  styles/                   tokens, polices, reset, styles de base
public/fonts/               Polices (voir ci-dessous)
supabase/migrations/        SQL de la table `visits`
```

## Polices

- **Mango Grotesque** : `public/fonts/mango-grotesque/` (woff2, licence Befonts « Commercial Use Allowed »).
- **Kalice** : ⚠️ **TODO** — déposer les fichiers **sous licence web** dans `public/fonts/kalice/` :
  `Kalice-Regular.woff2`, `Kalice-Italic.woff2` et `Kalice-Bold.woff2`. Les fichiers « KaliceTrial » ne doivent pas être
  utilisés (licence d'essai : interdits sur un site web). En attendant, le texte courant s'affiche en Georgia.

## Supabase (pas encore activé)

1. Créer un projet Supabase, puis exécuter `supabase/migrations/20261201000000_create_visits.sql`
   (SQL Editor, ou `supabase db push` avec la CLI).
2. Renseigner `SUPABASE_URL` et `SUPABASE_SERVICE_ROLE_KEY` (clé serveur) — **jamais** côté client.
3. Activer avec `VISITS_TRACKING_ENABLED=true` et ajouter l'appel client à `/api/visit`
   (exemple en tête de `src/pages/api/visit.ts`). Mentionner le suivi dans les mentions légales.

Table `visits` : RLS activé, aucune policy (aucune lecture publique). Pas d'IP ni de cookie ;
user agent haché, referrer réduit au nom de domaine.

## Suivi du projet

- [CHANGELOG.md](CHANGELOG.md) : historique des versions.
- [docs/AVANCEMENT.md](docs/AVANCEMENT.md) : état du projet, décisions et prochaines étapes
  (à partager avec Claude chat via son lien GitHub « raw »).

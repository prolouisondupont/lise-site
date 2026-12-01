# CLAUDE.md — Site candidature de Lise (CCNT)

Contexte projet pour Claude Code. À placer à la racine du dépôt.

## 1. Le projet

Site « CV interactif » de Lise, qui candidate au poste de **chargée de communication du CCNT** (centre chorégraphique national). Le site doit **démontrer** ce qu'elle ferait dans le poste : ses idées de formats (posts, carrousels, Reels, stories, pages web) sont présentées **mises en situation** (faux téléphone Instagram, miniatures vidéo, page spectacle dans un navigateur, plan de com en calendrier).

- Pièce **fictive** servant de fil rouge : **« MUE »**, représentation le **vendredi 26 février 2027**.
- Tout contenu simulé (compte Instagram, posts, vues) porte la mention **« Proposition — maquette »**.
- Langue du site : français (`<html lang="fr">`).

## 2. Stack

- **Astro** (dernière version stable — vérifier la doc à jour avant d'écrire du code) + TypeScript strict.
- **Sanity** (Studio embarqué dans Astro sur `/admin` via `@sanity/astro`), avec **Presentation Tool / Visual Editing** pour que Lise voie ses modifications en direct. Suivre le guide officiel « Visual Editing with Astro » (docs Sanity) : le Visual Editing nécessite des routes rendues côté serveur.
- **Vercel** pour l'hébergement (`@astrojs/vercel`). Pages publiques pré-rendues, rebuild déclenché par un webhook Sanity → Deploy Hook Vercel. Routes de prévisualisation (draft mode) en SSR.
- **Supabase** : suivi des consultations par version du site (voir §7). Rien d'autre pour l'instant.
- Animations : **GSAP + ScrollTrigger**, **Lenis** (scroll fluide), **View Transitions d'Astro** pour les transitions entre pages.
- CSS : CSS natif (custom properties + styles scopés Astro). Pas de framework CSS sauf décision contraire.
- Gestionnaire de paquets : pnpm.

Avant d'utiliser une API Astro, Sanity, Vercel ou Supabase, **vérifier la documentation actuelle** (les MCP Sanity et Vercel sont disponibles) plutôt que de se fier à sa mémoire.

## 3. Design — source de vérité : Figma

Fichier : https://www.figma.com/design/RDPIuKVZb1aeO2bza9b2Ke/Lise---Site

- Page **Structure** : wireframes low-fi (référence de structure) et, en dessous, les maquettes mid-fi validées section par section.
  - Accueil V2 (typographique, version retenue) : node `37:278`
  - Accueil V1 (avec photos) : node `32:171` — les photos pourront apparaître au survol des verbes
  - Danser (hero adapté) : node `32:199`
- Page **Style Guide** : typographie (`19:13`), couleurs + fonds dégradés (`27:41`), variables Figma (collection « Couleurs »).

Utiliser le MCP Figma (`get_design_context`, `get_screenshot`) sur le node de la section à intégrer. Le code Figma retourné est une **référence**, à adapter à nos composants et tokens.

### Typographie
- **Mango Grotesque** (capitales uniquement) : titres, repères, labels, navigation.
- **Kalice** (+ italique) : récits, citations, texte courant.
- Fichiers de polices fournis par Lise dans `public/fonts/` (licences web à son nom). Ne jamais remplacer par une autre police ; si un fichier manque, laisser un TODO visible.
- Les maquettes Figma peuvent contenir des polices de remplacement (Antonio, Cormorant Garamond) : toujours intégrer avec Mango / Kalice.
- Échelle (desktop, à rendre fluide avec `clamp()`) :
  - Display : Mango Semi Bold 200 px / 90 %
  - Titre H1 : 120 px / 90 % · H2 : 72 px / 95 % · H3 : 44 px / 100 %
  - Chiffre (frise) : 96 px / 90 %
  - Label / nav : Mango Regular 22 px, interlettrage +6 %
  - Citation / Lead : Kalice 40 px / 120 % (italique pour les citations)
  - Body : Kalice 20 px / 140 % · Caption : Kalice italique 15 px

### Couleurs (tokens)
Palette de base (moodboard) :
`--prune-900 #2A1B3A` · `--prune-700 #553570` · `--violet-500 #935FB0` · `--pervenche-500 #867EAC` · `--lavande-300 #AA98C3` · `--mauve-200 #C1ABC7` · `--rose-poudre-200 #D0B4BD` · `--peche-200 #EDC6B0` · `--creme-50 #F5EEEA`

Couleurs ajoutées par Lise sur l'accueil (prioritaires sur les titres et la nav) :
`--violet-intense #470098` · `--encre #1A0637` · `--rose-pale #FFDCD9` · `--lilas #CAADFF`

Le rose pâle ne sert qu'en très grand (titres display) : contraste insuffisant pour du texte courant. Vérifier le contraste AA de tout texte courant.

### Fonds « dégradé + flou + grain »
Composant `<GradientBackground variant="aube" | "lavande" | "nuit">` :
- couleur de base + 4–5 halos (radial-gradient) très floutés aux couleurs de la palette,
- grain en superposition (SVG `feTurbulence`, faible opacité),
- halos qui dérivent lentement (« respiration »), désactivé avec `prefers-reduced-motion`.
- Aube : lavande / mauve / pêche · Lavande : bandes horizontales lavande/pervenche · Nuit satin : violet profond (#53336D → #AB84C5).

### Navigation
Pilule centrée, fond `--violet-intense`, liens en Mango Regular ; page active en `--rose-pale`, autres en `--lilas`.

## 4. Structure du site

4 pages, chacune composée de sections :
- **Accueil** : hero « DANSER / REGARDER / RACONTER » + texte de démarche.
- **Danser** (Pratiquer & partager) : 01 La pratiquante (frise 12 / 22 / 26 ans) · respiration · 02 La scène aux amateur.rice.s (Reel + questions + fiche format).
- **Regarder** (Découvrir & observer) : 01 Les clés d'un spectacle (onglets des 4 angles + post + carrousel) · respiration · 02 Coulisses en scène (Reel + page spectacle dans un navigateur).
- **Raconter** (Transmettre & prolonger) : 01 « Je repars avec » (Reel + mots-clés) · 02 Histoires de danse (carrousel) · respiration · Exemple de plan de communication (calendrier février 2027, clic sur une publication → modale avec aperçu du post).

Chaque page se termine par « Page suivante » + contact. Les bandeaux « Respiration » = fond dégradé + citation, révélés par une arche au scroll.

## 5. Modèle de contenu Sanity (cible)

- `settings` (singleton) : nom, nav, coordonnées, CV PDF, SEO par défaut.
- `page` (4 documents fixes : accueil, danser, regarder, raconter) : hero + tableau de **sections** (page builder).
- Types de sections : `heroPage`, `frise`, `capsule` (Reel + texte + fiche), `onglets` (angles éditoriaux), `carrousel`, `coulisses`, `respiration`, `planDeCom`, `texte`.
- `format` : fiche format (concept, objectif, publication, réalisation, déclinaison).
- `post` : une publication simulée — type (post | carrousel | reel | story | web), visuels / vidéo, légende, hashtags, position relative au Jour J (ex. -21), format lié. **Une seule source** pour les maquettes de téléphone, le calendrier et la modale.
- `piece` : nom (« MUE »), date du Jour J, visuels.
- `version` : version du site adaptée à une offre — slug, titre interne, offre ciblée (notes), `isDefault`, `noindex`, sections masquées par page, textes surchargés (démarche, accroches).

Routage des versions : `/` = version par défaut ; `/[version]/`, `/[version]/danser`, etc. pour les autres (non indexées).

Le Studio doit rester simple pour Lise : libellés et descriptions en français, aperçus clairs, ordre des sections en drag & drop, action « Dupliquer » pour créer une version.

## 6. Motion (à intégrer section par section)

Un seul effet fort par section. Prévus :
- Hero accueil : fond qui respire + verbes qui réagissent au survol (photo qui apparaît sous le curseur).
- Frise : apparition en file au scroll (queued reveal).
- Respirations : arche qui s'ouvre au scroll.
- Angles éditoriaux : onglets avec rebond (bouncy tabs).
- Carrousels : pile de cartes / glisser comme sur mobile.
- Reels : miniature → lecture agrandie au clic.
- Souvenir de stage : effet sticker au clic.
- Plan de com : calendrier → modale accessible (focus piégé, Échap, retour du focus).
- Entre les pages : transition « cartes empilées » via View Transitions.

Toujours : `prefers-reduced-motion` respecté, contenu lisible sans JS, navigation au clavier.

## 7. Supabase — suivi des versions

Objectif : savoir si une version envoyée à un recruteur a été consultée.
- Table `visits` : `id`, `created_at`, `version_slug`, `page`, `referrer`, `user_agent_hash`. RLS activé, aucune lecture publique.
- Insertion uniquement côté serveur (endpoint Astro, clé service role jamais exposée au client).
- Pas de cookie ni de donnée personnelle (pas d'IP stockée) ; mentionner le suivi dans les mentions légales.

## 8. Variables d'environnement

```
PUBLIC_SITE_URL=                # canonical / Open Graph
PUBLIC_SANITY_PROJECT_ID=l6lwv33x
PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=          # lecture des brouillons (preview)
PUBLIC_SANITY_VISUAL_EDITING_ENABLED=false
VISITS_TRACKING_ENABLED=false   # active l'endpoint /api/visit
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=      # serveur uniquement
VERCEL_DEPLOY_HOOK_URL=         # utilisé par le webhook Sanity (non lu par le code)
```
Pas de `SANITY_PREVIEW_SECRET` : le secret de prévisualisation est géré par `@sanity/preview-url-secret` (stocké dans le dataset, validé par `/api/draft-mode/enable`).
Variables déclarées dans `astro.config.mjs` (`env.schema`) et lues via `astro:env`. Ne jamais committer `.env`. Fournir un `.env.example`.

## 9. Méthode de travail

On avance **section par section, page par page**. Pour chaque section :
1. Lire la section dans Figma (MCP) et me résumer ce que tu vas construire.
2. Schéma Sanity de la section + contenu de démo.
3. Composant Astro + requête GROQ + tokens.
4. Animation de la section.
5. Vérifier : rendu desktop et mobile, contraste, clavier, `prefers-reduced-motion`, Lighthouse.
6. Commit clair, puis passer à la suivante.

Ne pas anticiper les sections suivantes. Demander avant toute décision structurante non couverte ici.

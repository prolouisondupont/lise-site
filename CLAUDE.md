# CLAUDE.md — Site candidature de Lise (CCNT)

Contexte projet pour Claude Code. À placer à la racine du dépôt.

## 1. Le projet

Site « CV interactif » de Lise, qui candidate au poste de **chargée de communication du CCNT** (centre chorégraphique national). Le site doit **démontrer** ce qu'elle ferait dans le poste : ses idées de formats (posts, carrousels, Reels, stories, pages web) sont présentées **mises en situation** (faux téléphone Instagram, miniatures vidéo, page spectacle dans un navigateur, plan de com en calendrier).

- Pièce **fictive** servant de fil rouge : **« MUE »**, représentation le **vendredi 26 février 2027**.
- Contenus simulés (compte Instagram, posts, vues) : **pas de mention « Proposition — maquette »** (retirée à la demande de Louison le 2026-12-05) ; les sections portent l’étiquette « Proposition de contenu » quand c’est utile.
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

## 3. Design — source de vérité : Figma (DA v2, 2026-12-02)

Fichier : https://www.figma.com/design/RDPIuKVZb1aeO2bza9b2Ke/Lise---Site

- Page **Structure** : wireframes low-fi (référence de structure) et maquettes mid-fi validées :
  - Accueil : node `69:1012` · Danser : `69:454` · Regarder : `108:2070` · Raconter : `112:2795` · Plan de communication : `155:309` (page à part, hors nav) · Danser à jour : `114:318`
- Page **Style Guide v2** : typographie (`77:36`), couleurs (`78:57`), rythme des fonds et matières (`80:60`),
  variables Figma (collection « Couleurs »). Le style guide v1 est archivé (`77:35`).

Utiliser le MCP Figma (`get_design_context`, `get_screenshot`) sur le node de la section à intégrer. Le code Figma retourné est une **référence**, à adapter à nos composants et tokens. Louison modifie souvent le fichier : toujours relire le node.

Esprit : contemporain, proche des centres chorégraphiques nationaux et des théâtres d'aujourd'hui.

### Typographie
- **Apfel Grotezk Regular uniquement** (Collletttivo, licence OFL, woff2 dans `public/fonts/apfel-grotezk/`), en **bas de casse** : titres, chiffres ; capitales espacées pour la navigation (+6 %) et les surtitres (+5 %).
- **Kalice** (Regular, Italic, Medium, Bold) : accroches, récits, questions, texte courant, fiches format.
- Mango Grotesque n'est plus utilisée. Ne jamais remplacer Apfel / Kalice par une autre police ; si un fichier manque, laisser un TODO visible. Les fichiers Kalice d'essai ne sont jamais publiés.
- La hiérarchie vient de la taille et du contraste sans / serif, **jamais du gras** (sauf intitulés de fiche format). Une seule couleur de texte : l'encre `#2B095C`.
- Échelle desktop (fluide avec `clamp()`), interlignage 100 % sauf mention :
  - Apfel : display page 200 · display accueil 180 (un verbe par ligne) · titre de section 80 · chiffre 72 + unité 32 capitales · titre de bloc 48 · titre de carte 32 · nav 22 · surtitre 12
  - Kalice : signature 48 · chapeau 40/120 % · repère 44/120 % · question 32 italique · texte courant 18/130 % · fiche format 18/150 % Medium + Bold, −1,9 %, encre à 80 % · légende 12 Medium

### Couleurs (tokens)
`--encre #2B095C` · `--violet-intense #470098` · `--lilas #CAADFF` · `--rose-pale #FFDCD9` · `--rose-the #D8C5CC` · `--perle #D4D4D4` · `--brun-rose #8D6764` · `--creme-50 #F5EEEA` · `--blanc` · `--surligneur #FFF1B8`.
Les anciennes teintes ne servent plus qu'aux halos des dégradés. Vérifier le contraste AA de tout texte courant.

### Rythme des fonds (composants `GradientBackground` et `Backdrop`)
Chaque page s'ouvre sur un hero en dégradé flouté + grain, puis les sections s'enchaînent sur des fonds de couleurs différentes : tensions et relâchements, comme en danse.
- **Souffle** : hero, un dégradé par page — Lavande (accueil), Aube (Danser), Rose (Regarder), Raconter à définir. Il descend sous le début de la première section.
- **Tension** : rose pâle (ou lilas) · **Relâchement** : blanc · **Pause** : crème + panneau à points (fiches format).
- Bords granuleux (texture), chaque fond « mord » sur le précédent : jamais de ligne de coupe, jamais deux fonds identiques à la suite.
- Dégradés : base + 5 halos floutés (σ 55 px non étiré) qui dérivent lentement, grain ; immobiles avec `prefers-reduced-motion`.

### Éléments récurrents
Nav centrée, page active en pastille de verre (blanc 40 %, rayon 20) · courbe-fil rose thé 10 px · cartes questions 454 × 144 inclinées · carte d'angle rose pâle (photo rayon 6) · panneau à points (9 px, 40 %) · grain.
Pas de nav sur l'Accueil (les verbes sont les liens).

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

# CLAUDE.md — Site candidature de Lise (CCNT)

Contexte projet pour Claude Code. À placer à la racine du dépôt.

## 1. Le projet

Site « CV interactif » de Lise, qui candidate au poste de **chargée de communication du CCNT** (centre chorégraphique national). Le site doit **démontrer** ce qu'elle ferait dans le poste : ses idées de formats (posts, carrousels, Reels, stories, pages web) sont présentées **mises en situation** (faux téléphone Instagram, miniatures vidéo, page spectacle dans un navigateur, plan de com en calendrier).

- Spectacle **mis en avant** servant de fil rouge (document Sanity `piece`) : **Jeune ballet du CNSMD de Lyon**, au CCNT,
  **vendredi 26 février 2027 à 20h** (date fictive). Jusqu'au 2026-12-08 : pièce fictive « MUE ».
- Contenus simulés (compte Instagram, posts, vues) : **pas de mention « Proposition — maquette »** (retirée le 2026-12-05) ni d’étiquette « Proposition de contenu » (retirée le 2026-12-09, comme sur la maquette).
- Langue du site : français (`<html lang="fr">`). **Jamais de tiret cadratin « — » dans les textes du site** (deux-points, virgule ou parenthèses à la place).

## 2. Stack

- **Astro** (dernière version stable — vérifier la doc à jour avant d'écrire du code) + TypeScript strict.
- **Sanity** (Studio embarqué dans Astro sur `/admin` via `@sanity/astro`), avec **Presentation Tool / Visual Editing** pour que Lise voie ses modifications en direct. Suivre le guide officiel « Visual Editing with Astro » (docs Sanity) : le Visual Editing nécessite des routes rendues côté serveur.
- **Vercel** pour l'hébergement (`@astrojs/vercel`). Pages publiques pré-rendues, rebuild déclenché par un webhook Sanity → Deploy Hook Vercel. Routes de prévisualisation (draft mode) en SSR.
- **Supabase** : suivi des consultations par version du site (voir §7). Rien d'autre pour l'instant.
- Animations : **GSAP + ScrollTrigger**, **Lenis** (scroll fluide), **View Transitions d'Astro** pour les transitions entre pages.
- CSS : CSS natif (custom properties + styles scopés Astro). Pas de framework CSS sauf décision contraire.
- Gestionnaire de paquets : pnpm.

Avant d'utiliser une API Astro, Sanity, Vercel ou Supabase, **vérifier la documentation actuelle** (les MCP Sanity et Vercel sont disponibles) plutôt que de se fier à sa mémoire.

## 3. Design — source de vérité : Figma (DA v2 du 2026-12-02, maquettes v2 du 2026-12-08)

Fichier : https://www.figma.com/design/RDPIuKVZb1aeO2bza9b2Ke/Lise---Site

- Page **Structure** : **référence actuelle = section `189:327`** « v2 — après commentaires de Lise (08/12) » :
  - Accueil `189:328` · Danser `192:386` · Regarder `189:579` (+ `189:686`) · Raconter `189:787` · À propos `192:455` ·
    Plan de communication `189:337` (hors nav) · carte fiche format `190:390`.
  - Anciennes maquettes (archives) : Accueil `69:1012` · Danser `69:454` / `114:318` · Regarder `108:2070` · Raconter `112:2795` · Plan `155:309`.
- Page **Style Guide v2** : typographie (`77:36`), couleurs (`78:57`), rythme des fonds et matières (`80:60`),
  variables Figma (collection « Couleurs »). Le style guide v1 est archivé (`77:35`).

Utiliser le MCP Figma (`get_design_context`, `get_screenshot`) sur le node de la section à intégrer. Le code Figma retourné est une **référence**, à adapter à nos composants et tokens. Louison modifie souvent le fichier : toujours relire le node.

Esprit : contemporain, proche des centres chorégraphiques nationaux et des théâtres d'aujourd'hui.

### Typographie
Deux rôles, chacun porté par une variable de `src/styles/tokens.css` : **`--font-display`** (titres, chiffres, nav, surtitres)
et **`--font-text`** (accroches, récits, questions, texte courant, fiches). Ne jamais écrire un nom de police ailleurs.
- **Uniquement Apfel Grotezk + Kalice sur tout le site (décision du 2026-12-09)**, sauf dans les maquettes de téléphone
  (Instagram : police du système, `--font-ui`).
  - **Apfel Grotezk** (Collletttivo, OFL) : Regular + Fett (gras, titre « FICHE FORMAT »), woff2 servis depuis `public/fonts/apfel-grotezk/`.
  - **Kalice** : licence web pas encore achetée, aucun fichier publié ; affichée quand elle est installée (`local()`), sinon
    **Newsreader** (OFL, Fontsource) la remplace. Après achat : woff2 dans `public/fonts/kalice/` (cf. `fonts.css`).
  - Host Grotesk n'est plus utilisée (paquet retiré).
- Titres en **bas de casse** ; capitales espacées pour la navigation (+6 %) et les surtitres (+5 %). Seule exception : le titre
  « FICHE FORMAT » des cartes (capitales, gras).
- La hiérarchie vient de la taille et du contraste sans / serif, **jamais du gras** (sauf intitulés de fiche format). Une seule couleur de texte : l'encre `#2B095C`.
- Échelle desktop (fluide avec `clamp()`), interlignage 100 % sauf mention :
  - Display : display page 200 · display accueil 180 (un verbe par ligne) · titre de section 80 (**tous les h2 identiques**) · chiffre 72 + unité 32 capitales · titre de bloc 48 · titre de carte 32 · nav 18 · surtitre 12
  - Titre du hero : aligné optiquement sur la grille (approche de la première lettre compensée) ; le chapeau passe sous les jambages.
  - Texte : signature 48 · chapeau 40/120 % · repère 44/120 % · question 32 italique · texte courant 18/130 % · fiche format 18/150 % Medium + Bold, −1,9 %, encre à 80 % · légende 12 Medium

### Couleurs (tokens)
`--encre #2B095C` · `--violet-intense #470098` · `--lilas #CAADFF` · `--rose-pale #FFDCD9` · `--rose-the #D8C5CC` · `--perle #D4D4D4` · `--brun-rose #8D6764` · `--creme-50 #F5EEEA` · `--blanc` · `--surligneur #FFF1B8`.
Les anciennes teintes ne servent plus qu'aux halos des dégradés. Vérifier le contraste AA de tout texte courant.

### Rythme des fonds (composants `GradientBackground` et `Backdrop`)
Chaque page s'ouvre sur un hero en dégradé flouté + grain, puis les sections s'enchaînent sur des fonds de couleurs différentes : tensions et relâchements, comme en danse.
- **Souffle** : hero **d'environ deux tiers d'écran** (clamp 30–44 rem, 72svh ; réduit le 2026-12-09), titre et chapeau centrés, un dégradé par page — Lavande (accueil), Aube (Danser,
  À propos), Rose (Regarder), Rose mauve (Raconter). Le dégradé **se dissout en blanc** sur le dernier tiers (fondu, sans grain).
- **Ordre des fonds sur toutes les pages à hero (règle du 2026-12-08)** : hero → **1re section blanche** (sans bord) →
  **2e section sur une couleur claire** (rose pâle par défaut) → ensuite alterner. Les couleurs se règlent dans Sanity (« Fond »).
- Couleurs : rose pâle, lilas, blanc, crème (+ panneau à points derrière les fiches format).
- Entre deux sections, bords granuleux : chaque fond « mord » sur le précédent ; jamais de ligne de coupe, jamais deux fonds identiques à la suite.
- Dégradés : base + 5 halos floutés (σ 55 px non étiré) qui dérivent lentement, grain ; immobiles avec `prefers-reduced-motion`.

### Grille et rythme vertical (règle du 2026-12-09)
- Grille de 12 colonnes ; texte et titres sur les colonnes 2 à 11 (`.column`, 1145 px en 1440). **Les paragraphes prennent toute la largeur de la colonne, et les cartes (fiches, téléphones, piles, aperçus) se calent sur ses bords** : pas de décalage ni de débordement. Exception (2026-12-10) : à droite d'une fiche, le Reel de Danser et la pile d'Histoires de danse sont centrés dans l'espace restant.
- Tokens (`tokens.css`) appliqués à **toutes** les sections : `--section-space` (≈ 64 px, haut et bas de chaque section ; bord granuleux 104 px),
  `--space-heading` (≈ 32 px, titre → texte), `--space-block` (≈ 64 px, texte → contenu et entre blocs).
- Un fond à bord granuleux commence **sous** son grain : blanc après le contenu, puis grain, puis couleur, puis le titre.
- Le pied de page prend la couleur de la dernière section (le fond va jusqu'en bas).
- **Panneau à points** : uniquement derrière la zone interactive de sa section (onglets ou bascule, maquettes, fiche format) (ni derrière le texte qui précède, ni sur la section suivante).

### Éléments récurrents
Nav centrée (Accueil, Danser, Regarder, Raconter, À propos), page active en pastille de verre (blanc 40 %, rayon 20) · courbe-fil rose thé 10 px ·
cartes questions inclinées · panneau à points (9 px, 40 %) · grain ·
**fiche format = carte blanche** (rayon 8, ombre, sans trou) qui se soulève au survol et se détache au clic.
Pas de nav sur l'Accueil (les verbes sont les liens ; la photo du ballet de Lyon apparaît au survol de « Raconter »).
Lien dans un texte : violet intense, violet plus clair au survol + infobulle (champ « Infobulle » du lien dans Sanity).
Pied de page : nom, téléphone, e-mail, bouton « Télécharger le CV (PDF) » (Réglages → CV), liste de toutes les pages (dont le plan de communication), lien vers la page suivante.

## 4. Structure du site

Pages, chacune composée de sections (liste dans `src/lib/routes.ts`) :
- **Accueil** : hero « DANSER / REGARDER / RACONTER » + texte de démarche (le passage en violet mène au plan de communication).
- **Danser** (la place de la pratique amateur) : La scène aux amateur.rice.s (texte, 4 questions en rangée, fiche + Reel) · Les stages pratiqués au CCNT (texte).
- **Regarder** : Les clés d'un spectacle (3 angles + téléphone + fiche) · Coulisses en scène (vues de l'extérieur / de l'intérieur :
  page spectacle dans un navigateur + carrousel + fiche).
- **Raconter** : « Je repars avec » (carte de l'œuvre « Suspended Chorus » + Reel + fiche) · Histoires de danse (fiche + pile de visuels en taille d’origine, 400 × 500, depuis le 2026-12-10).
- **À propos** : hero (surtitre « Lise Oudda · chargée de communication et de projets culturels », chapeau « Mon lien avec la danse »)
  · La pratiquante (frise 12 / 22 / 26 ans) · Ma candidature (2026-12-14) : CV et lettre de motivation (Figma 278:533 et 274:365)
  en cartes blanches sur panneau à points, aperçu, « Voir » (document en grand dans une fenêtre) et « Télécharger (PDF) »
  (la section des stages a été retirée le 2026-12-10, le texte reste sur Danser). Peut être masquée (« Page visible » dans Sanity).
- **Plan de communication** (hors nav) : phrase « Spectacle mis en avant : … », calendrier de février 2027 sur panneau à points, aperçu en carte blanche (intitulés surlignés comme les fiches). Bas de casse partout, pas de pastilles en capitales.

Chaque page se termine par le pied de page (contact, CV, « Continuer la lecture : » + page suivante). Les bandeaux « Respiration » = fond dégradé + citation, révélés par une arche au scroll.

## 5. Modèle de contenu Sanity (cible)

- `settings` (singleton) : nom, nav, coordonnées, CV PDF, SEO par défaut.
- `page` (documents fixes : accueil, danser, regarder, raconter, plan-de-communication, a-propos) : hero (surtitre, titre, chapeau, dégradé)
  + tableau de **sections** (page builder) + **« Page visible »** (une page masquée sort de la nav, du pied de page et du build).
- Types de sections : `heroPage`, `frise`, `capsule` (texte + questions + Reel + fiche ; fond de début et de fin), `onglets` (angles éditoriaux),
  `carrousel` (pile + fiche), `coulisses`, `planDeCom`, `texte` (surtitre, titre, texte riche, documents : aperçu + PDF). Prévu : `respiration`.
- Textes riches : gras, italique, puces, **lien vers une page** (annotation `internalLink`).
- `format` : fiche format (concept, objectif, publication, réalisation, déclinaison, mention sous la fiche en italique).
- `post` : une publication simulée — type (post | carrousel | reel | story | web), visuels / vidéo (+ « Proposer le son »), légende, hashtags, position relative au Jour J (ex. -21), format lié. **Une seule source** pour les maquettes de téléphone, le calendrier et la modale.
- `piece` (« Spectacle mis en avant ») : titre, titre court (légende), mot du calendrier (case du Jour J), lieu, mention (« date fictive »),
  date et heure. **Les dates des publications en découlent** (Jour J + décalage du post).
- `version` (« Offre », créé le 2026-12-14) : une offre d'emploi = un sous-domaine. Champs : nom interne, sous-domaine (slug), offre ciblée (notes), `isDefault`, `seo` (« Partage du lien », voir §11). Prévu : sections masquées par page, textes surchargés (démarche, accroches).

Routage des offres : `{offre}.liseoudda.com` (voir §10). Aucune page n'est indexée.

Le Studio doit rester simple pour Lise : libellés et descriptions en français, aperçus clairs, ordre des sections en drag & drop, action « Dupliquer » pour créer une version.

## 6. Motion (à intégrer section par section)

Un seul effet fort par section. Prévus :
- Hero accueil : fond qui respire + verbes qui réagissent au survol (photo qui apparaît sous le curseur).
- Frise : apparition en file au scroll (queued reveal).
- Respirations : arche qui s'ouvre au scroll.
- Angles éditoriaux : onglets avec rebond (bouncy tabs).
- Carrousels : pile de cartes / glisser comme sur mobile.
- Reels : vidéo en boucle dans le téléphone (champ « Vidéo »), lancée sans le son quand il est visible ; bouton « Activer le son » (reprend au début, un seul Reel sonore à la fois). Avec prefers-reduced-motion : photo fixe jusqu'au clic sur le bouton. Bouton son seulement si « Proposer le son » est coché (Raconter, 0 à 25,6 s : les deux premières questions) ; Danser sans son depuis le 2026-12-14. Coins de 8 px.
- Souvenir de stage : effet sticker au clic.
- Plan de com : calendrier → aperçu à côté (boutons radio, clavier, sans JS).
- Fiches format : la carte se soulève au survol et se détache au clic.
- Entre les pages : transition « cartes empilées » via View Transitions.

Toujours : `prefers-reduced-motion` respecté, contenu lisible sans JS, navigation au clavier.

## 7. Supabase — suivi des versions

Objectif : savoir si une version envoyée à un recruteur a été consultée.
- Table `visits` : `id`, `created_at`, `version_slug`, `page`, `referrer`, `user_agent_hash`. RLS activé, aucune lecture publique.
- Insertion uniquement côté serveur (endpoint Astro, clé service role jamais exposée au client).
- `version_slug` = slug de l'offre, lu dans le sous-domaine par `/api/visit` (`ccnt.liseoudda.com` → `ccnt`), jamais dans la requête ; rien n'est enregistré hors du domaine des offres. Les pages publiques appellent l'endpoint (`VisitBeacon`) si `VISITS_TRACKING_ENABLED` est à true au build.
- Pas de cookie ni de donnée personnelle (pas d'IP stockée) ; mentionner le suivi dans les mentions légales.

## 8. Variables d'environnement

```
PUBLIC_SITE_URL=https://ccnt.liseoudda.com  # option site d'Astro (offre par défaut) ; canonical par offre (§10)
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

## 10. Domaines et offres (depuis le 2026-12-14)

Un sous-domaine = une offre d'emploi : `{offre}.liseoudda.com` montre le site pour l'offre dont le sous-domaine (slug du
document « Offre », type `version`) est `{offre}`. L'adresse visible ne change jamais. Seule `ccnt` existe aujourd'hui.

- **Domaines** (Vercel, projet `lise-site`, déjà configurés : **ne pas y toucher**) : `ccnt.liseoudda.com` et `*.liseoudda.com`
  en production ; `liseoudda.com` et `www.liseoudda.com` redirigent (307) vers `ccnt.liseoudda.com`.
  `lise-site-phi.vercel.app` sert l'offre par défaut (aperçus).
- **Aiguillage** : intégration `src/integrations/offres-routing.ts`. Les pages publiques sont des fichiers statiques : les
  réécritures de `vercel.json` passent après la recherche de fichier et le middleware Astro ne tourne pas pour les pages
  pré-rendues. L'intégration ajoute donc, en fin de build, des règles en tête de `.vercel/output/config.json` (Build Output API) :
  1. en-tête `X-Robots-Tag: noindex, nofollow` sur toutes les adresses ;
  2. sous-domaine de `liseoudda.com` sans offre publiée → 404 (toutes les adresses) ;
  3. sur un sous-domaine, les dossiers `/{offre}/` des autres offres → 404 ;
  4. offre `o` autre que celle par défaut : `o.liseoudda.com/danser` sert le fichier `/o/danser/`.
  L'offre par défaut (`isDefault`, sinon la plus ancienne) est construite à la racine, les autres sous `/{offre}/`
  (`src/pages/[...slug].astro`). Sans offre publiée, le build échoue et le déploiement en place reste en ligne.
- **noindex** : en-tête `X-Robots-Tag` et `<meta name="robots" content="noindex, nofollow">` sur toutes les pages.
  `robots.txt` autorise l'exploration (pour que la consigne soit lue) et ne liste aucune adresse ; pas de sitemap.
  Aucune page ne mentionne une autre offre.
- **Adresses** : canonical et `og:url` = sous-domaine de l'offre de la page (`https://ccnt.liseoudda.com/danser`), calculées
  dans `PageView` (`offreOrigin`, `src/lib/offres.ts`) ; aucune en prévisualisation ni sur la 404.
- **Studio et aperçu** : ouvrir le Studio sur `https://ccnt.liseoudda.com/admin`. L'Aperçu en direct s'ouvre sur le même
  sous-domaine (Studio ouvert ailleurs : sur celui de l'offre par défaut). CORS Sanity : `https://liseoudda.com` et
  `https://*.liseoudda.com`, avec identifiants.
- **Suivi Supabase** : voir §7 (offre lue dans le sous-domaine).

**Ajouter une offre :**
1. Studio → « Offres (sous-domaines) » → créer une offre : nom interne, sous-domaine (minuscules, chiffres, tirets ; pas un
   nom de page ni `admin`, `api`, `www`…), offre ciblée. Une seule offre cochée « Offre par défaut ». Facultatif : « Partage du lien »
   (titre de l'accueil, description, image 1200 × 630 propres à l'offre, §11).
2. Publier : le webhook relance le build Vercel, qui construit les pages de l'offre et ajoute sa règle de routage
   (si le webhook Sanity filtre par type de document, y inclure `version`).
3. Ouvrir `https://{offre}.liseoudda.com` : le domaine joker `*.liseoudda.com` couvre déjà le sous-domaine, rien à faire
   dans Vercel. C'est ce lien qu'on envoie au recruteur.
4. Dépublier ou supprimer l'offre la fait passer en 404 au build suivant.

## 11. SEO et partage (depuis le 2026-12-14)

Le site est une candidature : **jamais indexé**, mais un lien partagé (e-mail, LinkedIn, Slack, iMessage…) doit bien s'afficher.
- **Pas d'indexation** : `noindex, nofollow` en balise meta et en en-tête `X-Robots-Tag` (§10). `robots.txt` garde `Allow: /` :
  jamais `Disallow: /`, certains robots d'aperçu (LinkedIn) le respectent et n'afficheraient plus l'image.
- **Pas de sitemap** (il inviterait à l'indexation) : ne pas installer `@astrojs/sitemap`.
- **En-tête commun** (`BaseLayout`) : favicons (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`), `site.webmanifest`
  (`icon-192.png`, `icon-512.png`), `theme-color` encre ; Open Graph complet (`og:site_name` « Lise Oudda », `og:url` = canonical,
  `og:image` absolue + largeur, hauteur, type, texte alternatif) et Twitter / X (`summary_large_image`, mêmes valeurs).
- **Ordre de priorité** (`src/lib/seo.ts`, `buildMeta`) : champ « Référencement » de la page dans Sanity, puis « Partage du lien »
  de l'offre, puis les valeurs par défaut : titre et description de l'accueil dans Réglages → SEO par défaut, une description par
  page dans `PAGE_DESCRIPTIONS` (150 caractères au plus), image `public/og-ccnt.jpg` (1200 × 630). Le titre de l'offre ne sert qu'à
  l'accueil (les autres pages gardent « Page · nom du site »).
- **Adresses absolues** : l'image par défaut est servie sur le sous-domaine de l'offre (`https://ccnt.liseoudda.com/og-ccnt.jpg`) ;
  une image Sanity est recadrée en 1200 × 630, JPEG (`?w=1200&h=630&fit=crop&fm=jpg`).
- Tester un aperçu : https://www.opengraph.xyz et le Post Inspector de LinkedIn (https://www.linkedin.com/post-inspector/), qui vide
  aussi le cache de LinkedIn après un changement d'image.

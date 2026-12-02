# Changelog

Toutes les évolutions notables du site sont consignées ici.
Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) ; dates au format AAAA-MM-JJ.

## [Non publié]

### Page Danser — hero et « La pratiquante » (Figma 63:313, 2026-12-02)
- Hero des pages intérieures (`HeroInner`) : titre, accroche, fond Aube animé, arrivée « récit ».
- Section Frise : trois âges révélés au scroll, ruban continu (20 px, sans boucle) qui se dessine et relie les photos.
- Frise : âges dans des cartouches roses, titre indigo, 80 px entre les étapes, textes justifiés (maquette à jour).
- Nav : absente de l'Accueil ; à droite sur les pages intérieures.
- Sanity : champ `sections` sur `page`, type `frise`, fond Aube sur `heroPage`.
- Animation « récit » extraite dans des composants partagés.

### Hero de l'Accueil V3 — en test (Figma 63:247, 2026-12-02)
- Nouvelle disposition : titre rose, texte avec gras, verbes en ligne (en colonne sur mobile).
- Arrivée « récit » : titre lettre à lettre, texte mot à mot rythmé par la ponctuation, puis les verbes.
- Survol ou focus d'un verbe : les deux autres s'estompent ; les verbes mènent à leur page.
- La photo de survol ne recouvre plus le texte et reste dans l'écran.
- Fond : trajectoires recalculées pour cette disposition, cercle sombre voyageur ajouté.
- Sanity : `heroPage` reçoit `title` et un lien par verbe ; `intro` devient un texte riche ; couleurs lilas et indigo.
- Kalice gras (700) déclaré, même règle `local()` que le romain.

### Corrigé
- Fond dégradé fidèle à Figma : les halos sont dessinés dans le cadre 400 × 520 puis le cadre est étiré
  (flou anisotrope comme la contrainte « Scale » de Figma) → bandes nettes au lieu d'un dégradé délavé.
- Grain neutre : textures de bruit calculées en sRGB et opaques ; elles n'éclaircissent plus le fond
  (auparavant +11 de luminosité). Grain de film à 35 % en overlay.

### Modifié (fond)
- Grandes trajectoires lentes : la bande sombre du haut traverse l'écran (≈ ± 470 px en 1440 px) et
  descend derrière le titre ; cycles de 26 à 34 s. Contraste validé (DANSER ≥ 3,20:1, démarche ≥ 4,57:1).
- Page de test /labo/fonds retirée.

### Ajouté
- **Grain de film animé** (composant `<FilmGrain>`) sur l'Accueil : calque plein écran, bruit SVG fin
  en fusion « overlay » qui saute ~12 fois/s ; CSS uniquement, immobile avec `prefers-reduced-motion`.
- **Hero de l'Accueil** (Figma V2 37:286) : « DANSER / REGARDER / RACONTER » en Mango SemiBold
  (200 px desktop → 72 px mobile), texte de démarche en Kalice, contenu éditable dans Sanity
  (champ `hero` de la page : lignes du titre avec couleur et photo de survol, intro, fond).
- Composant `<GradientBackground variant="lavande">` : base + 4 halos floutés repris du composant Figma
  27:28, grain SVG, « respiration » lente des halos (immobile avec `prefers-reduced-motion`).
- Effet de survol (GSAP) : la photo d'un verbe apparaît sous le curseur et le suit (ordinateur uniquement).
- Utilitaire d'images Sanity (`urlFor`, `srcSetFor`).

### Modifié
- Fond dégradé : les halos suivent de vraies trajectoires en boucle (≈ 140 px d'amplitude en 1440 px,
  cycles de 16 à 23 s, décalés) au lieu d'une légère respiration. Trajectoires validées par simulation :
  contraste du texte toujours conforme (texte de démarche ≥ 4,57:1).
- Nav : texte à 22 px (Figma) ; liens inactifs en lilas à 82 % (au lieu de 55 %) pour le contraste AA.
- Polices : Kalice est utilisée via `local()` quand la version d'essai (Kalice Trial) est installée
  sur l'ordinateur (usage autorisé par la licence d'essai). Aucun fichier Trial n'est publié ;
  les woff2 sous licence web prendront le relais après achat.

### Configuration
- Mise en ligne sur Vercel (production publique), variables d'environnement, Deploy Hook,
  webhook Sanity → Vercel, CORS Sanity pour le domaine de production.
- Chaîne Sanity → Astro → Vercel validée en production (Aperçu en direct + publication → rebuild).

## [0.1.1] — 2026-12-01

### Corrigé
- Build Vercel : échec `PUBLIC_SANITY_PROJECT_ID is missing`. Le project ID et le dataset Sanity
  (publics) ont désormais une valeur par défaut, le site public se construit sans variables.
- Node.js fixé à `24.x` (`engines`) : Vercel utilisait la 26.x, non supportée par ses fonctions.

### Ajouté
- `CHANGELOG.md` et `docs/AVANCEMENT.md` (état du projet, à partager avec Claude chat).

## [0.1.0] — 2026-12-01

Initialisation du projet — aucune section de contenu encore intégrée.

### Ajouté
- Astro 7.4 en TypeScript strict, pnpm 12 (`nodeLinker: hoisted`), adapter Vercel :
  pages publiques pré-rendues, routes `/preview/*` et `/api/*` rendues côté serveur.
- Sanity 6 : projet « Lise — CCNT » (`l6lwv33x`, dataset `production`), Studio embarqué sur `/admin`
  en français, Presentation Tool (« Aperçu en direct »), draft mode par cookie, overlays Visual Editing.
- Schémas `settings` (singleton) et `page` (4 documents fixes : accueil, danser, regarder, raconter),
  objet `seo`. Contenu initial créé et publié. Types générés avec TypeGen.
- Fondations design : tokens de couleurs, échelle typographique fluide (`clamp()`),
  `@font-face` Mango Grotesque (woff2), reset, layout de base `lang="fr"`, navigation en pilule
  (d'après Figma, frame 37:301), lien d'évitement « Aller au contenu ».
- Supabase : migration de la table `visits` (RLS sans policy) et endpoint `/api/visit`, désactivé.
- `.env.example`, README de démarrage.

### À faire
- Polices Kalice sous licence web (les fichiers « Trial » sont interdits sur un site).

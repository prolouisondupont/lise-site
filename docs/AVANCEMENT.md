# Avancement du projet — site candidature de Lise (CCNT)

> **Dernière mise à jour : 2026-12-02** · Version 0.1.1 · Étape : page Danser, hero + « La pratiquante » (en test).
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

GSAP 3.15 installé (hero). Prévu plus tard : ScrollTrigger, Lenis, View Transitions d'Astro.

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
- [x] Navigation en pilule (Figma frame 37:301) : fond `--violet-intense`, Mango 22 px, page active
      `--rose-pale` (9,58:1), autres liens lilas à 82 % (≈ 4,6:1 ; Figma : 55 %, relevé pour l'AA, validé).
- [x] Pages Danser / Regarder / Raconter : affichent pour l'instant uniquement leur titre (placeholder).

### Sections intégrées
- [x] **Hero de l'Accueil — disposition V3** (Figma 63:247, remplace la V2 37:286, 2026-12-02) :
  - `<h1>` « LISE OUDDA - CANDIDATURE AU CCNT » (Mango SemiBold 72 px, +6 %, `--rose-titre #F6D0CD`), texte Kalice
    20 px avec gras, puis DANSER / REGARDER / RACONTER en ligne (Mango 120 px ; lilas / violet intense /
    `--indigo #2B095C`) ; en colonne sous 768 px. Positions mesurées à ≤ 7 px de la maquette en 1440 × 900.
  - Les verbes sont des **liens** vers leur page (champ « Page ouverte au clic »). **Pas de nav pilule
    sur l'Accueil** (décision du 2026-12-02) : elle n'existe que sur les pages intérieures.
  - **Arrivée « récit »** (CSS seul, `src/lib/storytelling.ts` calcule les délais) : lettres du titre qui montent une
    à une avec un temps au tiret ; texte révélé mot à mot (flou → net), pauses après virgules et points ; puis les
    verbes. ≈ 4 s. Rejouée à chaque chargement. Rien avec `prefers-reduced-motion` ni dans l'aperçu Sanity (stega).
  - **Survol / focus clavier d'un verbe** : les deux autres passent à 28 % d'opacité ; sa photo apparaît et suit le
    curseur (GSAP), sans jamais recouvrir le texte ni sortir de l'écran. Photo légèrement réduite selon la hauteur
    (252 px de large en 1440 × 900). Photos : DANSER et REGARDER ; RACONTER à venir.
  - Fond `<GradientBackground variant="lavande">` : cadre Figma 400 × 520 étiré (flou anisotrope, rendu identique à
    Figma 27:28 au repos). Trajectoires **recalculées pour la V3** (les anciennes mettaient le texte à 3,5:1) :
    bandes qui oscillent + un **cercle sombre voyageur** `#776FA3` (ajout) qui traverse le bas de l'écran, 44 s.
  - Grains neutres : grain fixe du fond + `<FilmGrain>` animé (overlay 35 %), Accueil uniquement.
  - Sanity : `heroPage` = `title`, `intro` (texte riche gras/italique), `lines` (verbe, couleur, page liée, photo), fond.
  - Contrastes (pire point, toutes positions des halos) : texte ≥ 4,5:1 (1440 × 900 et 768), ≥ 5,2:1 sur mobile (encre
    sous 768 px ; violet un peu foncé sur les fenêtres < 736 px de haut) ; REGARDER ≥ 3,08:1 ; RACONTER ≥ 3,9:1.
    **Sous les seuils, couleurs de la maquette : titre rose ≈ 1,5 à 2,5:1, DANSER lilas ≈ 1,2 à 1,6:1** (seuil 3:1), laissés
    tels quels pour le moment (décision de Louison, 2026-12-02). Le mouvement ne les dégrade quasiment pas par rapport à la maquette fixe.
  - Lighthouse (production, 2026-12-02) : desktop et mobile Perf 100 · Accessibilité 96 · Bonnes pratiques 100 · SEO 63
    (noindex de *.vercel.app). Le 96 vient de mots mesurés en plein fondu d'arrivée, pas de leur couleur finale.
  - Variantes de couleurs plus saturées testées (luminance conservée, contraste validé), non retenues pour
    l'instant — à réappliquer si besoin (base puis halos haut → bas) :
    B saturé `#bda3d2` / `#8576c7 #d2b3ce #9686cc #e2c2ce` · C vif `#c39ee2` / `#896fe3 #daafd6 #9980e4 #ebbecf` ·
    D contrasté `#bfa1d7` / `#7479d3 #ddb0c1 #8a88d7 #e7c1bb`.

- [x] **Danser — hero** (Figma 63:314, surtitre retiré de la maquette) : composant `HeroInner` (pages intérieures) : titre 200 px,
  accroche 40 px, fond `aube` animé (valeurs Figma 27:21), grain limité au hero, même arrivée « récit » que l'Accueil.
  Contraste simulé en mouvement : titre ≥ 4,6:1, accroche ≥ 3,9:1 (grand texte).
- [x] **Nav des pages intérieures** : pilule à droite (80 px du bord, 60 px entre les liens), centrée sur mobile. Ordre
  Accueil / Danser / Regarder / Raconter conservé (la pilule de la maquette est inversée, son pied de page non).
- [x] **Danser 01 — La pratiquante** (Figma 63:324) : type de section `frise` (titre, étapes : repère, sous-titre, récit,
  0 à 2 photos), 3 mises en page qui alternent, positions de la maquette ; empilé sous 1024 px.
  - **Ruban** (idée : « draw path on scroll » d'Osmo, code original, `src/lib/ribbon.ts`) : sort de sous le hero, passe
    derrière chaque photo, contourne les textes, ondule sans boucle d'un âge à l'autre (trait de 20 px, retour de Louison), file vers la section suivante.
    Dégradé pêche → rose poudré → lilas. La pointe reste vers 62 % de la hauteur d'écran, dans les deux sens.
    Entier et immobile avec `prefers-reduced-motion`, absent sans JS. Sur mobile il longe le bord droit.
  - **Révélation** élément par élément : repère lettre à lettre, récit mot à mot, photo qui glisse depuis le bas avec flou.
  - Âges dans des **cartouches** (Figma 63:369 / 443 / 447, 2026-12-02) : fond rgba(226,194,197,.34), coins 30 px. Corps
    ajustés pour garder les proportions de la maquette (Antonio 60 → Mango 76, Cormorant 44 → Kalice 34). Titre indigo.
  - Espacements (80 px entre les étapes), alignements et **textes justifiés** (dès 768 px ; à gauche sur mobile) repris de la maquette du 2026-12-02,
    ruban retracé en conséquence.
  - Photos : 26 ans = photos déjà dans Sanity ; **12 et 22 ans = emplacements mauves, photos à fournir**.
  - Lighthouse (production, 2026-12-02) : desktop 100/100/100, mobile 98/100/100 (SEO 66 : noindex de *.vercel.app).
  - Non fait : pied de page (Figma 63:348), suite de la page Danser.
- Récit partagé : `TellTitle`, `TellText`, `styles/storytelling.css`, `lib/storytelling.ts`.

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
  un site). Après achat : déposer `Kalice-Regular.woff2`, `Kalice-Italic.woff2` et `Kalice-Bold.woff2` dans `public/fonts/kalice/`.

## Prochaines étapes

1. Intégrer les sections une par une, page par page (méthode CLAUDE.md §9) :
   lire la section dans Figma → schéma Sanity + contenu de démo → composant Astro + requête GROQ →
   animation → vérifications (desktop/mobile, contraste, clavier, `prefers-reduced-motion`, Lighthouse) → commit.
   Prochaine section : suite de **Danser** (respiration, 02 La scène aux amateur.rice.s), à lancer par Louison.
2. Plus tard : schémas `format`, `post`, `piece`, `version` ; routage des versions `/[version]/…` ;
   fond `<GradientBackground>` ; animations ; activation du suivi Supabase.

## Questions ouvertes

- Achat de la licence web Kalice (prévu par Louison).
- Domaine personnalisé pour le site ?
- Contraste du titre rose et de DANSER lilas sur l'Accueil (laissé tel quel pour le moment).
- Photos de Danser : 12 ans et 22 ans.
- Ordre des liens de la nav : celui du site ou celui, inversé, de la maquette ?
- Photo de survol pour RACONTER (à fournir plus tard).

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
src/components/                 Nav, PageView, GradientBackground, FilmGrain, DisableDraftMode
src/components/sections/        Composants de section (HeroPage, HeroInner, Frise)
src/styles/                     tokens, polices, reset, styles de base
supabase/migrations/            SQL
```

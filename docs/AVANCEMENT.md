# Avancement du projet — site candidature de Lise (CCNT)

> **Dernière mise à jour : 2026-12-14** · Version 0.2.0 · Étape : domaine personnalisé, un sous-domaine par offre (`ccnt.liseoudda.com`).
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
| Site (offre CCNT, production) | https://ccnt.liseoudda.com (`liseoudda.com` y redirige) |
| Studio Sanity | https://ccnt.liseoudda.com/admin (local : http://localhost:4321/admin) |
| Aperçus Vercel | https://lise-site-phi.vercel.app (offre par défaut) |

## Le projet en bref

Site « CV interactif » de Lise, candidate au poste de chargée de communication du CCNT (centre
chorégraphique national). Le site **montre** ce qu'elle ferait dans le poste : formats de posts,
Reels, carrousels, pages web, plan de com, mis en situation (faux téléphone Instagram, navigateur…),
autour d'un spectacle mis en avant : le **Jeune ballet du CNSMD de Lyon**, vendredi 26 février 2027 à 20h (date fictive ;
avant le 2026-12-08 : pièce fictive « MUE »). Site en français.

Pages : **Accueil**, **Danser**, **Regarder**, **Raconter**, **À propos** (dans la nav, masquable dans Sanity) et
**Plan de communication** (hors nav, depuis le pied de page de Raconter et le texte de l'accueil). Détail dans CLAUDE.md §4.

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
7. **Un sous-domaine par offre** (2026-12-14) : `{offre}.liseoudda.com`, offre = document « Offre » (type `version`) dans Sanity.
   Aiguillage par une intégration Astro qui ajoute des règles au routage Vercel en fin de build (ni `vercel.json`, ni middleware :
   les pages sont statiques). Aucune page indexée (en-tête et balise noindex). Détail et marche à suivre : CLAUDE.md §10.

## Ce qui est fait

### Infrastructure
- [x] Projet Astro + TypeScript strict, build OK, `astro check` sans erreur.
- [x] Dépôt GitHub, projet Vercel importé et déployé (production OK : 4 pages, Studio, routes de prévisualisation).
- [x] Vercel : variables de production (`SANITY_API_READ_TOKEN`, `PUBLIC_SANITY_VISUAL_EDITING_ENABLED`, `PUBLIC_SITE_URL`), Deploy Hook, Vercel Authentication désactivée (site public).
- [x] Webhook Sanity → Deploy Hook Vercel (publication = rebuild).
- [x] **Testé en production le 2026-12-01** : Aperçu en direct (clic-pour-éditer, rechargement à la modification) et publication → rebuild Vercel → site public mis à jour. La chaîne Sanity → Astro → Vercel est validée.
- [x] Projet Sanity `l6lwv33x` (organisation Glas Design), dataset `production` (public).
- [x] CORS Sanity (avec credentials) : `http://localhost:4321`, `http://localhost:3333`, URL de production Vercel, `https://liseoudda.com`, `https://*.liseoudda.com`.
- [x] Domaine `liseoudda.com` (2026-12-14) : `ccnt.liseoudda.com` + joker `*.liseoudda.com` ; un sous-domaine par offre, 404 pour un sous-domaine inconnu, noindex partout.
- [x] **Testé en production le 2026-12-14** : ccnt.liseoudda.com en 200 (HTTPS, en-tête et balise noindex, canonical sur ccnt) ; liseoudda.com et www en 307 vers ccnt ; test.liseoudda.com en 404 (toutes les adresses) ; lise-site-phi.vercel.app en 200 ; Aperçu en direct sur ccnt (brouillon affiché dans /preview, page publique inchangée).

### Sanity
- [x] Schéma `settings` (singleton « Réglages du site ») : nom du site, CV (PDF), menu de navigation
      (libellé + page, glisser-déposer), coordonnées (e-mail, téléphone, LinkedIn, Instagram), SEO par défaut.
- [x] Schéma `page` : titre, slug (verrouillé), hero (`heroPage`), sections (`frise`, `capsule`, `onglets`), SEO.
- [x] Document `format` (« Fiches format ») : concept, objectif, publication, réalisation, déclinaison ; relié aux sections.
- [x] Objet `seo` : titre (≤ 60 car.), description (≤ 160 car.), image de partage.
- [x] Documents créés et publiés : `settings`, `page-accueil`, `page-danser`, `page-regarder`, `page-raconter`.
- [x] Schéma déployé, types TypeScript générés (`sanity.types.ts`).

### Design (fondations, DA v2 du 2026-12-02)
- [x] Tokens v2 (`src/styles/tokens.css`) : palette (encre, violet, lilas, rose pâle, rose thé, perle, brun rosé, crème, blanc),
      échelle fluide 375 → 1440 px, classes `.t-display`, `.t-section`, `.t-bloc`, `.t-carte`, `.t-surtitre`, `.t-chapeau`,
      `.t-recit`, `.t-legende`, colonne de contenu `.column` (1145 px).
- [x] **Polices (2026-12-09)** : Apfel Grotezk (Regular + Fett, OFL, servie) pour les titres ; Kalice pour le texte (installée chez Louison,
      sinon Newsreader en remplacement tant que la licence n'est pas achetée). Host Grotesk retirée.
- [x] **Rythme des fonds** : `Backdrop` (rose, lilas, blanc, crème), bord granuleux (masque PNG 47 ko généré par
      `scripts/grain-edge.mjs`), 10 rem de débord sous le fond suivant, montée de 6 rem au scroll (`animation-timeline: view()`, sinon fixe).
      Plans : dégradé (-3) < fonds (-2) < courbe-fil et points (-1) < contenus, dans le contexte de `.page`.
- [x] `GradientBackground` : lavande, aube, rose. Flou σ 55 px **non étiré** : écart mesuré avec Figma ≤ 3/255.
- [x] Nav centrée (Apfel 22 px, pastille de verre) ; liens inactifs encre à 92 % (maquette : 55 %, relevé pour l'AA).
- [x] Layout de base : `<html lang="fr">`, métadonnées SEO / Open Graph, lien « Aller au contenu ».

### Sections intégrées
- [x] **Accueil — hero V4** (Figma 69:1012) : signature « LISE OUDDA » (Apfel) + « Candidature au CCNT » (Kalice) et texte en bas à gauche ;
  Danser (rose pâle) / Regarder (violet) / Raconter (encre) empilés à droite, 180 px. Positions à ≤ 5 px de la maquette.
  - Photo centrale 454 × 466 en multiplication à 60 % : celle de Danser au repos (maquette) ; au survol ou au focus d'un verbe,
    sa photo la remplace (volet), les deux autres verbes s'estompent ; Raconter n'a pas encore de photo (le centre se vide).
    La photo suit légèrement la souris. Sur mobile : photo en haut, verbes en bas.
  - Arrivée « récit » des heros : fondu de gauche à droite, sans déplacement (classe `.tell-wipe`, demande du 2026-12-02) ; verbes balayés. Pas de nav ; verbes = liens.
  - Cercle sombre voyageur : passe désormais en haut et au centre (44 s), jamais sur le texte.
  - Contraste simulé en mouvement : texte ≥ 5,0:1 (desktop et mobile), signature ≥ 3,7:1 (grand), Regarder ≥ 3,8:1, Raconter ≥ 5,4:1.
    **Danser rose pâle ≈ 1,5 à 1,9:1 hors photo** (couleur de la maquette, laissée telle quelle).
- [x] **Danser** (Figma 69:454) : hero Aube (titre 200 px, chapeau 40 px, encre) ; texte ≥ 4,9:1 en mouvement.
  - **01 La pratiquante** (`frise`) : repères « 12 ANS / Les débuts » sans cartouche, photos 454 × 470 droites, textes justifiés,
    positions de la maquette. Courbes-fil = tracés exacts de Figma (69:510, 69:511), dessinées au scroll. Fonds : dégradé →
    rose pâle (12 et 22 ans) → blanc (26 ans), réglables par étape dans Sanity.
  - **02 La scène aux amateur.ices** (`capsule`) : texte du 2026-12-03 (Figma 114:306, 1208 px), étiquette « Proposition de contenu » ; cartes questions inclinées qui tombent avec rebond et se redressent au survol,
    panneau à points, fiche format (le surligneur suit la ligne survolée). Fond crème.
- [x] **Regarder** (Figma 108:2070, **en test** depuis le 2026-12-03 ; version précédente 69:781 : commit bcf7cb4) : hero Rose.
  - **01 Les clés d'un spectacle** (`onglets`) : 4 angles (boutons radio, donc clavier et sans JS) + téléphone Instagram simulé + fiche.
    Le fond lilas glisse avec rebond ; le fil du téléphone défile jusqu'à la publication de l'angle. Mobile : angles en rangée à faire défiler.
  - **02 Coulisses en scène** (`coulisses`) : bascule « Regard extérieur / Regard de l'artiste », page web dans un navigateur, carrousel
    (doigt, souris, points, clavier). Fond blanc puis crème à mi-hauteur de la page web (champ « Fond du bas »).
  - Les publications viennent du document `post` (aussi prévu pour le calendrier). Mention « Proposition — maquette » ajoutée.
  - Étiquette rouge #D8392F (maquette #E7463D, 3,9:1). Interface simulée en police système (maquette : Inter).
  - Démo, à remplacer : 4 angles identiques (une photo sur deux change), textes « Nina Morel », regard de l'artiste sans maquette
    (même page, photos inversées), chapeau de Regarder, fiche des clés.
- [x] **Raconter** (Figma 112:2795) : hero dégradé « Rose mauve » (Rose décalé de 870 px, comme la maquette).
  - **01 « Je repars avec »** (`capsule` avec œuvre) : carte « Suspended Chorus » (©Andrea Macchia), Reel simulé, fiche.
  - **02 Histoires de danse** (`carrousel`) : 4 visuels en pile (dégradé, rose, crème + pictogramme, lilas) ; glisser, clic ou flèches
    pour passer au suivant.
- [x] **Plan de communication** (Figma 155:309) : page /plan-de-communication, accessible depuis le pied de page de Raconter.
  7 publications (J-21 → J+1) tirées des documents « Publication » (champ « Jour par rapport à la représentation ») et de la pièce MUE.
  Démo à valider par Lise : J-21 « Le plié », J-7 Coulisses (carrousel, la maquette le colore en Reel), J-3 « 1 élément à observer »
  (Reel), J-1 « À la rencontre de Michèle Murray » (story) ; seuls les textes de J-14 viennent de la maquette, les autres reprennent
  les fiches format.
- [x] **Correctif (2026-12-12)** : Reels avec le son (bouton « Activer le son », boucles plus longues) ; frise d'À propos sans chevauchement texte / photos sur les écrans intermédiaires.
- [x] **Retouches (2026-12-10)** : 12 février = À la rencontre de Zoé Lakhnati (`post-plan-rencontre-zoe`) ; Reel de Danser centré entre la fiche et le bord ; passe mobile (zones tactiles, titres, plan) ; pile d'Histoires de danse en taille d'origine (400 × 500),
  centrée ; À propos : chapeau sans point, photo des 12 ans, section des stages retirée.
- [x] **SEO et partage (2026-12-14)** : favicons, manifeste, aperçu des liens (og-ccnt.jpg, Open Graph, Twitter / X), une description
  par page, « Partage du lien » sur les offres ; noindex conservé, pas de sitemap (CLAUDE.md §11).
  Vérifié en production : X-Robots-Tag, image et icônes en 200, sitemaps en 404, balises og/twitter absolues sur ccnt. Reste à tester l’aperçu sur opengraph.xyz et le Post Inspector de LinkedIn.
- [x] **À propos, « Ma candidature » (2026-12-14)** : CV et lettre de motivation (aperçu, « Voir » en grand, « Télécharger (PDF) ») ;
  chapeau « Mon lien avec la danse » ; Reels à coins de 8 px, Danser sans son (case « Proposer le son »).
- [x] **Commentaires de Lise sur le plan (2026-12-09)** : 5 plié · 12 À la rencontre de (Michèle Murray) · 19 Coulisses ·
  23 À voir, à entendre · 25 Avant de venir · 26 Jour J (story infos pratiques) · 27 Je repars avec un geste (image de la vidéo de Lise).
  Les angles de Regarder servent directement au calendrier (champs « Jour » et « Titre » renseignés sur ces publications).
  Mention sous la fiche (champ `note` des fiches format) ; carte de l'œuvre arrondie ; photo « À voir, à entendre » (149:972).
  Puis (16h24) : pas de « Ensuite » le dernier jour, texte de l'aperçu justifié jusqu'au bord droit (texte du 5 inchangé), champ `planImage` (image propre au calendrier,
  utilisée le 19), recadrage de Michèle Murray, autre image de Lise le 27, titre « Danse noire ».
- [x] **Retouches (2026-12-09, suite)** : points limités à la zone fiche, hero ≈ 2/3 d'écran, toutes les pages dans le pied de page, jour du plan réinitialisé au chargement.
- [x] **Grille et espacements (2026-12-09)** : tokens de rythme vertical appliqués à toutes les sections, pied de page complet
  (contact, CV, « Continuer la lecture »), titres h2 identiques, étiquettes « Proposition de contenu » supprimées, alignement optique
  des heros, infobulle sur les liens internes. Contenu Sanity modifié avec `sanity exec --with-user-token` (connecteur MCP indisponible).
- [x] **Ouverture des pages (2026-12-08, demande de Louison)** : hero plein écran, dégradé qui se dissout en blanc, 1re section
  blanche, 2e section rose pâle ; Danser reçoit « Mon expérience des stages au CCNT » (même texte que sur À propos) ;
  lien de l'accueil signalé par la couleur au survol ; menu mobile à 5 liens sur une ligne.
- [x] **v2 du 2026-12-08** (Figma 189:327) :
  - **Fiches format** = cartes blanches (rayon 8, ombre, trou) : se soulèvent au survol, se détachent au clic (`Fiche.astro`).
  - **À propos** (`page-a-propos`) : hero Aube + surtitre, frise « La pratiquante » (copie de celle de Danser), section `texte`
    « Mes stages au CCNT » (italiques et gras de la maquette) + carte CV. **CV non déposé** : l'aperçu de la maquette contient les
    coordonnées de Lise ; la carte s'affiche dès que l'image ou le PDF est ajouté dans Sanity.
  - **Danser** : frise retirée ; capsule sous le hero, fond rose puis crème (champ « Fond du bas »), fiche à gauche, nouveau Reel
    (légende reprise de « Je repars avec » dans la maquette, à remplacer).
  - **Regarder** : 3 angles (publications de démo inchangées) ; coulisses avec la photo du ballet ; fiches élargies (débordent à droite).
  - **Raconter** : capsule sans œuvre (Reel au centre, fiche à droite) ; carrousel : fiche à gauche, pile 280 × 350 à droite.
  - **Plan** : bandeau, case « BALLET », légende « Jour J · Jeune ballet · 20h », J-14 « élan » sur la photo (titre en grand).
  - **Accueil** : bouton « À propos » (pastille de verre) ; lien interne vers le plan dans le texte.
  - Sanity : `page.visible` (page masquée = absente de la nav, du pied de page et du build) ; annotation « Lien vers une page ».
- [x] **Pied de page** (Figma 69:468) : nom + page suivante (dans l'ordre du menu), pages intérieures.
- Récit partagé : `TellTitle`, `TellText`, `styles/storytelling.css`, `lib/storytelling.ts`, `lib/reveal.ts`.
- **Contenus provisoires repris tels quels des maquettes** : même photo pour 12 / 22 / 26 ans (la photo de 12 ans et un nouveau placement sont dans Figma 114:318, pas encore intégrés) ; « Pourquoi dansez-vous ? » × 3 ; chapeau
  de Regarder (copie de Danser) ; 4 angles identiques ; fiche format de Regarder (copie de Danser).

### Supabase (branché le 2026-12-14)
- [x] Migrations SQL `supabase/migrations/` : table `visits`
      (id, created_at, version_slug, page, referrer, user_agent_hash), RLS activé sans policy ; six pages suivies (2026-12-14).
- [x] Endpoint `POST /api/visit` : ne fait rien tant que `VISITS_TRACKING_ENABLED` n'est pas à `true`.
      Offre lue dans le sous-domaine (`ccnt`). Pas d'IP, pas de cookie, user agent haché, referrer réduit au domaine.
- [x] Appel depuis les pages publiques (`VisitBeacon`), présent seulement si le suivi est activé au build.
- [x] Projet Supabase `lise-site` (organisation lise-site, offre gratuite : pause après une semaine sans activité, à relancer avec « Restore »), table `visits` créée (les deux migrations), variables `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `VISITS_TRACKING_ENABLED` dans Vercel (Production) et en local.
- [ ] Mention du suivi dans les mentions légales.

## En cours / bloquants

- **Lise pas encore invitée** dans le projet Sanity (rôle Editor).
- Variables Vercel définies pour Production uniquement (les déploiements de branche n'ont pas la prévisualisation).
- **Polices Kalice** : licence web pas encore achetée (prévu). Les visiteurs sans Kalice installée voient Newsreader.
  Après achat : déposer `Kalice-Regular.woff2`, `Kalice-Italic.woff2`, `Kalice-Medium.woff2` et `Kalice-Bold.woff2` dans
  `public/fonts/kalice/` (rien d'autre à changer). Aucun fichier Trial n'est publié.
- **Offres** : le type « Offre » (`version`) existe (sous-domaine, offre par défaut) ; pas encore de contenu propre à une offre
  (sections masquées, textes surchargés) ; « Page visible » reste un réglage global.

## Prochaines étapes

1. Intégrer les sections une par une, page par page (méthode CLAUDE.md §9) :
   lire la section dans Figma → schéma Sanity + contenu de démo → composant Astro + requête GROQ →
   animation → vérifications (desktop/mobile, contraste, clavier, `prefers-reduced-motion`, Lighthouse) → commit.
   Prochaine étape : suite de **Regarder**, puis **Raconter** (dégradé à définir), au fil des maquettes.
2. Plus tard : contenu propre à chaque offre (sections masquées, textes surchargés) ; activation du suivi Supabase.

## Questions ouvertes

- Achat de la licence web Kalice (prévu par Louison).
- Textes et photos définitifs (liste « Contenus provisoires » ci-dessus) ; photos en plus haute définition (celles-ci font 543 et 664 px de large).
- Photo de survol pour Raconter. Dégradé du hero de Raconter.
- Panneau à points : couleur alignée sur l'encre (question posée dans le style guide), à confirmer.

## Arborescence clé

```
astro.config.mjs                Config Astro (adapter Vercel, Sanity, variables d'environnement)
sanity.config.ts                Config du Studio (structure, Aperçu en direct, français)
src/lib/routes.ts               Les pages (source unique) : accueil, danser, regarder, raconter, plan, à propos
src/sanity/schemaTypes/         Schémas Sanity
src/sanity/lib/                 Chargement des données (published / brouillons), requêtes GROQ
src/pages/[...slug].astro       Pages publiques (pré-rendues)
src/pages/preview/[...slug].astro  Prévisualisation (SSR)
src/pages/api/                  draft-mode (enable/disable), visit
src/layouts/BaseLayout.astro    Gabarit HTML commun
src/components/                 Nav, PageView, SectionView, Backdrop, GradientBackground, FilmGrain, Fiche, DotPanel, PageFooter…
src/components/sections/        Sections (HeroPage, HeroInner, Frise, Capsule, Onglets, Coulisses, Carrousel, PlanDeCom, Texte)
src/styles/                     tokens, polices, reset, styles de base
supabase/migrations/            SQL
```

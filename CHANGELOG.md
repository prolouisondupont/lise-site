# Changelog

Toutes les évolutions notables du site sont consignées ici.
Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) ; dates au format AAAA-MM-JJ.

## [Non publié]

### SEO et partage (2026-12-14)
- Favicons et icônes du site (favicon, icône Apple, manifeste, couleur encre de la barre du navigateur sur mobile), à la place de
  l'icône par défaut d'Astro.
- Aperçu des liens partagés : image `og-ccnt.jpg` (1200 × 630), nom du site « Lise Oudda », adresse de la page, balises Twitter / X ;
  une description par page (Accueil, Danser, Regarder, Raconter, Plan de communication, À propos).
- Sanity : « Partage du lien » sur les offres (titre de l'accueil, description, image) ; priorité : la page, puis l'offre, puis les
  valeurs par défaut. Toujours aucune indexation, aucun sitemap.
- CV et lettre de motivation : titre des PDF « Lise Oudda · CV » et « Lise Oudda · Lettre de motivation » (au lieu du nom du calque
  Figma), autrice Lise Oudda.

### Retouches (2026-12-14, suite)
- **À propos, « Ma candidature »** : CV et lettre de motivation (maquettes Figma 278:533 et 274:365) en cartes blanches sur le panneau
  à points : aperçu de la page, taille du PDF, « Voir » (le document en grand dans une fenêtre, fermeture par la croix, Échap ou clic
  à côté ; plein écran sur téléphone) et « Télécharger (PDF) » (« Lise-Oudda-CV.pdf », « Lise-Oudda-Lettre-de-motivation.pdf »).
  Sans JavaScript, « Voir » ouvre le PDF. Section Texte : l'ancienne carte CV devient une liste de documents.
- Le bouton « Télécharger le CV (PDF) » du pied de page apparaît (CV déposé dans Réglages).
- À propos : chapeau du hero « Mon lien avec la danse ».
- Reels : coins de 8 px. Nouvelle case « Proposer le son » sur les publications : Danser n'a plus de bouton son (la vidéo n'est pas
  la bonne), Raconter le garde.

### Domaine personnalisé et offres (2026-12-14)
- **Un sous-domaine par offre d'emploi** : `ccnt.liseoudda.com` montre la version CCNT ; nouveau type « Offre » dans le Studio
  (« Offres (sous-domaines) ») : nom interne, sous-domaine, offre ciblée, offre par défaut. Un sous-domaine sans offre publiée
  (ex. `test.liseoudda.com`) renvoie une page 404 sobre. Aiguillage : intégration `offres-routing` (règles ajoutées au routage
  Vercel en fin de build ; détail et marche à suivre dans CLAUDE.md §10).
- **Jamais indexé** : en-tête `X-Robots-Tag: noindex, nofollow` et balise meta robots sur toutes les pages ; `robots.txt` sans
  aucune adresse.
- **Adresses** : canonical et `og:url` sur le sous-domaine de l'offre (`https://ccnt.liseoudda.com/danser`) ;
  `PUBLIC_SITE_URL` = `https://ccnt.liseoudda.com`.
- **Studio** : l'Aperçu en direct s'ouvre sur le sous-domaine de l'offre ; CORS Sanity `https://liseoudda.com` et
  `https://*.liseoudda.com`.
- **Suivi des consultations** : l'offre est lue dans le sous-domaine (`ccnt`), les pages publiques appellent `/api/visit`
  quand le suivi est activé ; migration Supabase pour suivre les six pages. Projet Supabase branché (variables Vercel) ; l'endpoint accepte aussi une adresse de projet saisie avec /rest/v1/.

### Correctif (2026-12-12)
- Reels (Danser, Raconter) : vidéos plus longues avec le son (Raconter : les deux premières questions et leurs réponses, 25,6 s ; Danser : 17,6 s), toujours lancées sans le son à l'arrivée à l'écran (règle des navigateurs). Bouton « Activer le son » en haut à droite du téléphone : reprend la vidéo au début avec le son, coupe le son des autres Reels ; une fois actif, il devient une simple icône « Couper le son ». Avec prefers-reduced-motion, la vidéo ne démarre qu'au clic.
- À propos, frise : sur les écrans intermédiaires (≈ 1024 à 1400 px, ou navigateur zoomé), la seconde photo des 26 ans passait sur la fin du texte, la photo des 12 ans sur son texte et le texte des 22 ans collait au repère. Repère, texte et photos qui les suivent sont désormais dans le flux : un texte plus long pousse ce qui est dessous. Rendu identique à la maquette en 1440 px et au-delà.

### Retouches (2026-12-10)
- Plan de com, 23 février (« À voir, à entendre ») : photo des danseur·euse·s sur le ponton (Figma 251:395, Blandine Soulage) en « Image dans le plan de communication » ; la carte de Regarder garde la photo de Danse noire.
- Passe mobile (390 et 360 px, toutes les pages) : aucun débordement horizontal. Liens du pied de page et de la nav plus faciles à toucher (zones d'environ 40 px). Titres en une ligne des cartes (« CNSMD de Lyon ») réduits pour ne plus toucher le bord. Plan de com : texte de l'aperçu aligné à gauche sur téléphone (justifié dès la tablette), étiquette du visuel qui ne passe plus sous la pastille. Espace insécable avant « : » (et fine avant ; ! ?) dans les titres du navigateur et du plan ().
- Plan de com, 12 février : « À la rencontre de Zoé Lakhnati » (photo Figma 222:747), nouvelle publication propre au plan ; Michèle Murray reste sur Regarder mais sort du calendrier.
- Danser, La scène aux amateur.rice.s : le Reel est centré entre la fiche et le bord droit de la grille (marges égales, 151 px en 1440) au lieu d'être calé à droite.
- Raconter, Histoires de danse : la pile de cartes est centrée dans l'espace à droite de la fiche, en largeur et en hauteur (au lieu d'être calée en haut à droite). Les cartes reprennent leur taille d'origine (400 × 500 au lieu de 280 × 350) ; la pile reste dans le panneau à points, et sur mobile elle est moins décalée pour ne pas déborder de l'écran.
- À propos : chapeau sans point final ; photo des 12 ans remplacée (Studio Jan, Limoges 2012, Figma 192:492) ; photo des 26 ans : sur scène en tutu vert (Figma 192:481) ; section « Les stages pratiqués au CCNT » supprimée (place réservée au CV et à la lettre de motivation, en cours).

### Retouches (2026-12-09, retours de Lise 16h24)
- Plan de com : texte de l'aperçu justifié et sans « pretty » : sur écran étroit (≈ 1024 px), la première ligne va jusqu'au bord droit au lieu de s'arrêter tôt (texte du 5 février inchangé, « Aborder la danse sous différentes facettes. »).
- Plan de com : plus de lien « Ensuite… » le dernier jour (27 février) ; photo de Michèle Murray recadrée plus haut (tête moins coupée) ; le 19 février montre la répétition des danseur·euse·s ; image de Lise pour le 27 : première image de la vidéo fournie par Lise, tête centrée.
- Nouveau champ « Image dans le plan de communication » sur les publications : remplace le premier visuel dans le calendrier seulement (le carrousel de Regarder garde le sien).
- « À voir, à entendre » : titre « Danse noire » (Figma 149:972).

### Retouches (2026-12-09, commentaires de Lise)
- Plan de com, d'après les commentaires Figma : le 12 février devient « À la rencontre de Michèle Murray », le 23 « À voir, à entendre », le 25 « Avant de venir » (ce sont les publications de Regarder, une seule source) ; le 27, le Reel « Je repars avec un geste » montre une image de la vidéo de Lise. Le 5 (le plié) et le 19 (Coulisses) ne changent pas. « 1 mot pour entrer dans l'œuvre » (élan + page web) et « 1 élément à observer » sortent du calendrier. Intro : « Sept publications ».
- Plan de com : le titre du visuel n'est en très grand que pour un seul mot court ; les noms longs restent dans la carte.
- Regarder, « À voir, à entendre » : photo du danseur sur un banc (Figma 149:972), crédit ©Delphine Perrin.
- Danser : mention « *Autorisation droit à l'image requise » sous la fiche format, en Kalice italique (nouveau champ « Mention sous la fiche » des fiches format). La mention reste posée quand la carte se soulève.
- Raconter : coins arrondis (8 px) sur la carte « Suspended Chorus ».

### Retouches (2026-12-09, suite)
- Plan de com : story du Jour J (26 février, infos pratiques) cliquable dans le calendrier, intro « Huit publications » ; plus de surlignage dans la phrase du spectacle.
- Regarder, Coulisses : nouvelles petites photos de la page web (répétition ©Jackie Kopcsak à l'extérieur, partition chorégraphique légendée à l'intérieur) ; champ « Légende ou crédit » sur la petite photo.
- Reel de Danser : légende de la maquette 192:386 (« *La scène aux amateur.rice.s* #2 : Pratiquante de danses depuis plus de 15 ans… »). Bandeaux rouges des Reels sur une seule ligne.
- **Vidéo dans les Reels** (nouveau champ « Vidéo » des publications) : muette, en boucle, lancée quand le téléphone est visible, photo d'attente, fixe avec prefers-reduced-motion. Danser : 5 s sans sous-titres ; Raconter : les 7 premières secondes (questions incrustées).
- Plan de com : fond rose très pâle derrière le calendrier.
- **Polices : Apfel Grotezk (titres, Regular + Fett) et Kalice (texte) partout**, sauf les maquettes de téléphone. Host Grotesk retirée ; Newsreader ne sert plus que de remplaçante de Kalice tant que sa licence n'est pas achetée. Échelle des titres et alignement optique des heros recalés pour Apfel.
- À propos : le surtitre du hero ne touche plus l'accent du « À ».
- Reel « Je repars avec » : légende de la maquette (« *Je repars avec* » en italique, retour à la ligne, texte justifié, « Lise repart »). Légendes : *mots* en italique.
- Tirets cadratins « — » retirés de tous les textes (Sanity et site) ; titre d'onglet « Page · Lise Oudda · Candidature CCNT ».
- Cartes calées sur les bords de la grille sur toutes les pages (fiches, Reels, pile, œuvre) ; titre des fiches à 40 px.
- Pied de page : « Continuer la lecture » retiré.
- Plan de com refait dans la DA du site : phrase pour le spectacle mis en avant, panneau à points, aperçu en carte blanche, intitulés surlignés, bas de casse (dates, onglets, légende, boutons), cases blanches.
- Raconter, « Je repars avec » : la carte de l'œuvre (Suspended Chorus, ©Andrea Macchia) revient à gauche du Reel (Figma 189:787), crédit dans la photo.
- Coulisses : panneau à points derrière la bascule et tout ce qui suit (page web, carrousel, fiche).
- Rythme vertical resserré : --section-space ≈ 64 px (au lieu de 80), bord granuleux 104 px (au lieu de 136).
- Fiches format : petit trou retiré.
- Accueil : les verbes Danser / Regarder / Raconter arrivent dès le chargement (160 ms d'écart), sans attendre le texte.
- Panneaux à points limités à la zone fiche + maquettes de leur section.
- Hero moins haut (≈ deux tiers d'écran) et moins de blanc avant la première section.
- Pied de page : toutes les pages, dont le plan de communication.
- Plan de com : le 5 février (J-21, première publication du calendrier) est toujours ouvert à l'arrivée, même si le navigateur avait gardé le dernier jour cliqué ; jour sélectionné entouré de blanc puis de violet (visible sur les cases foncées).

### Grille, espacements, pied de page (2026-12-09)
- **Rythme vertical commun** à toutes les sections (`--section-space` ≈ 80 px, `--space-heading` ≈ 32 px, `--space-block` ≈ 64 px) ;
  un fond granuleux commence sous son grain (espace blanc après le contenu, puis la couleur).
- **Pied de page** : téléphone, e-mail, bouton « Télécharger le CV (PDF) » (dès que le PDF est dans Réglages), « Continuer la lecture : » ;
  il prend la couleur de la dernière section.
- **Heros** : titre aligné optiquement sur la grille, chapeau sous les jambages (le « g » de Regarder ne le touche plus).
- **Titres de section** identiques partout (Danser et À propos : « Les stages pratiqués au CCNT »).
- **Étiquette « Proposition de contenu » supprimée** (contenu, composants et schémas).
- Danser : les 4 questions en une rangée sur toute la largeur. Paragraphes sur toute la largeur de la colonne.
- Accueil : bouton « À propos » retiré ; photo du ballet de Lyon au survol de « Raconter » ; lien violet, violet clair au survol,
  infobulle « Découvrir le plan de communication → » (nouveau champ « Infobulle » sur les liens).
- Regarder : visuels « À voir, à entendre » et « Avant de venir » (Figma 202:390) ; la carte des coulisses descend pour laisser voir la page web.
- Texte courant en Kalice quand elle est installée, sinon Newsreader. Menu un peu plus petit (18 px).

### Ouverture des pages, Danser, lien de l'accueil (2026-12-08)
- **Heros plein écran** (100svh) sur Danser, Regarder, Raconter et À propos : titre et chapeau centrés, le dégradé se dissout en blanc ;
  1re section sur blanc, la suivante sur rose pâle (réglages Sanity mis à jour).
- **Danser** : nouveau texte « Mon expérience des stages au CCNT » sous la capsule (Figma 186:404).
- Cartes questions : une carte de la couleur du fond passe en blanc (ou lilas sur fond blanc) ; la 3e carte ne se fond plus.
- Lien dans un texte (accueil → plan de com) : plus de soulignement, la couleur passe au violet au survol, curseur main.
- Menu mobile : les 5 liens tiennent sur une ligne.

### v2 après les commentaires de Lise (Figma 189:327, 2026-12-08)
- **Polices** : Host Grotesk (titres) et Newsreader (texte) remplacent Apfel Grotezk et Kalice en attendant les licences.
  Bascule en deux lignes dans `src/styles/tokens.css` (`--font-display`, `--font-text`) ; titres un peu réduits sur mobile.
- **Fiches format** : carte blanche arrondie avec ombre et petit trou ; elle se soulève au survol et se détache au clic.
- **Nouvelle page À propos** (/a-propos) : hero Aube, frise « La pratiquante » (déplacée de Danser), section « Mes stages au CCNT »
  (nouveau type `texte`) avec une carte CV (aperçu + bouton PDF, affichée dès que Lise dépose l'image ou le PDF dans Sanity).
- **Accueil** : bouton « À propos » en haut à droite ; le passage en gras du texte mène au plan de communication.
- **Danser** : la frise part sur À propos ; « La scène aux amateur.rice.s » remonte sous le hero (rose, puis crème sous le Reel),
  fiche à gauche, nouveau Reel.
- **Regarder** : nouveau chapeau, 3 angles ; Coulisses « Vues de l'extérieur / de l'intérieur » avec le Jeune ballet du CNSMD de Lyon ; fiches élargies.
- **Raconter** : « Je repars avec » sans carte d'œuvre (Reel + fiche) ; « Histoires de danse » : fiche à gauche, pile à 70 % à droite.
- **Plan de com** : le spectacle mis en avant devient le Jeune ballet du CNSMD de Lyon (26 février 2027, 20h, date fictive) ;
  bandeau « Spectacle mis en avant », case « BALLET », pastille « Jour J · Jeune ballet · 20h », mot de J-14 « élan » sur la photo du ballet.
- **Sanity** : document « Spectacle mis en avant » (titre, titre court, mot du calendrier, lieu, mention, date, heure) dont les dates
  de publication découlent ; interrupteur « Page visible » par page (À propos) ; lien interne dans les textes ; surtitre de hero ;
  fond de fin pour les capsules ; fiche sur les carrousels.

### Retouches (2026-12-05)
- Mentions « Proposition — maquette » retirées partout (téléphone, Reels, carrousels, navigateur, plan de com).
- Listes à puces : les puces apparaissent avec le premier mot de leur ligne au lieu d'être visibles dès le chargement.

### Plan de communication (Figma 155:309, 2026-12-05)
- Nouvelle page /plan-de-communication, hors de la nav : on y arrive par le pied de page de Raconter (puis Accueil).
- Calendrier de février 2027 autour du Jour J de MUE : chaque jour de publication ouvre son aperçu (date, titre, visuel,
  description, canal, objectif, « Voir le format », publication suivante) ; deux publications le même jour = onglets.
  Fonctionne au clavier et sans JavaScript (boutons radio).
- Sanity : document `piece` (MUE, 26/02/2027, 20h), section `planDeCom`, champs « plan » sur les publications ; le lien
  « Voir le format » retrouve tout seul la section qui présente la fiche ; dégradé « Scène ».

### Danser, Regarder, Raconter — maquettes du 2026-12-05 (Figma 114:318, 108:2070, 112:2795)
- **Raconter** : hero « Rose mauve » ; section « Je repars avec » (carte de l'œuvre, Reel, fiche) ; section « Histoires de danse »
  (nouveau type `carrousel` : pile de visuels à faire glisser, clic, flèches du clavier).
- **Danser** : nouvelles photos (12 et 22 ans), positions et courbe de la frise reprises ; « La scène aux amateur.ices » :
  questions en ligne, Reel et fiche sur le panneau à points.
- **Regarder** : nouveaux angles et post « Michèle Murray » dans le téléphone, étiquettes « Proposition de contenu »,
  textes à 20 px, fiches à jour.
- Composants `Reel`, `Deck`, `SectionHeading` ; crédit photo sur les visuels ; fiches : tous les intitulés surlignés.
- Chapeaux des heros justifiés. Sanity : capsule avec œuvre et Reel, publication avec crédit, étiquette sur les angles et coulisses.

### Textes (2026-12-03)
- Danser, « La pratiquante » : textes de 22 et 26 ans (Figma 114:318).
- Danser, « La scène aux amateur.ices » : nouveau texte sur toute la largeur, étiquette « Proposition de contenu ».
- Regarder : nouveaux textes des « Clés d'un spectacle » et de « Coulisses en scène », avec gras et liste à puces.
- Sanity : les présentations de section deviennent du texte riche (gras, italique, puces) ; champ « Étiquette » sur les capsules.

### Regarder — test des onglets et du téléphone (Figma 108:2070, 2026-12-03)
- « Les clés d'un spectacle » : les cartes à ouvrir deviennent quatre angles à choisir ; la publication s'affiche dans un
  téléphone Instagram (simulé) dont le fil défile ; fond lilas qui glisse avec rebond.
- Nouvelle section « Coulisses en scène » (`coulisses`) : bascule entre deux regards, page web du spectacle, carrousel à faire glisser.
- Sanity : document `post` (publications, source unique), type `coulisses` ; un angle pointe vers une publication.
- Fonds : deux sections de même couleur s'enchaînent sans bord granuleux ; un second fond peut arriver au milieu d'une section.

### Corrigé (2026-12-02)
- Rechargement : la page revient exactement à sa position (Chrome se recalait 50 à 150 px trop bas sur un texte en cours d'animation).
- Angles éditoriaux : la carte ouverte reste en place pendant que l'autre se referme.

### Modifié (2026-12-02)
- Heros : les textes apparaissent en fondu de gauche à droite, sans déplacement ni flou ; verbes de l'Accueil balayés de gauche à droite.

### Direction artistique v2 (Figma, Style Guide v2, 2026-12-02)
- Typographie : Apfel Grotezk Regular (OFL, woff2) remplace Mango Grotesque ; Kalice Medium ajoutée (règle `local()`).
- Palette et échelle v2 ; une seule couleur de texte (encre `#2B095C`).
- **Rythme des fonds** : composant `Backdrop` (rose pâle, lilas, blanc, crème) au bord granuleux (`scripts/grain-edge.mjs`),
  qui monte sur le fond précédent au scroll. Le dégradé du hero descend sous la première section.
- `GradientBackground` : variante **Rose** ; flou non étiré (écart avec Figma ≤ 3/255, contre 15 avant) ; cercle voyageur déplacé
  derrière la photo.
- Nav centrée, page active en pastille de verre ; toute la nav passe sur verre au scroll.
- **Accueil V4** : signature et texte à gauche, verbes empilés à droite, photo centrale en multiplication, qui change au survol.
- **Danser** : frise sans cartouches, courbes-fil exactes de la maquette, fonds rose pâle puis blanc ; section
  **La scène aux amateur.ices** (cartes questions, fiche format) ; pied de page avec page suivante.
- **Regarder** : hero Rose, section **Les clés d'un spectacle** (angles éditoriaux à ouvrir, fiche format).
- Sanity : types de section `capsule` et `onglets`, document `format` (fiches), champ « Fond » par section et par étape de frise,
  fond Rose ; couleur « Indigo » retirée (= encre).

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

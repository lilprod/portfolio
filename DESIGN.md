# Direction artistique : « Plein midi »

Le portfolio d’un ingénieur logiciel qui vit et travaille à Lomé. Plutôt qu’une métaphore de métier,
on part d’une chose que seul ce site peut montrer : **la lumière de Lomé, à l’heure exacte de la visite**.

- **Le nom porte une ombre réelle.** Dans le hero, « Prodige Kossigan » est composé en très grand et projette
  une ombre orange extrudée. Sa direction et sa longueur sont calculées à partir de la position du soleil
  au-dessus de Lomé, maintenant (`src/lib/sun.ts`) : le matin elle part vers la droite, le soir vers la gauche,
  à midi elle est courte, la nuit un « réverbère » prend le relais. Une phrase le dit en clair
  (« Il est 13 h 50 à Lomé. Le soleil y est à 48° au-dessus de l’horizon… »), avec un petit cadran.
- **La souris devient le soleil.** Sur ordinateur, le disque solaire suit le pointeur et l’ombre pivote et s’allonge
  à l’opposé. C’est le moment dont on se souvient.
- **Tout le site obéit au même soleil.** La direction de l’ombre est posée en variables CSS (`--cast-x`, `--cast-y`) :
  titres, cartes, boutons, panneaux projettent leur ombre dans le même sens. Un recruteur qui revient à 9 h ou
  à 17 h ne voit pas exactement le même site.
- **La journée se lit au défilement** : le soleil se couche quand on quitte le hero (l’ombre s’allonge),
  la lumière parcourt la phrase d’introduction mot à mot, et la page se termine à la tombée du jour :
  la section Contact et le pied de page passent en couleurs inversées, un soleil orange descend derrière le nom.

Un blanc et un orange sourd, comme une affiche : un soleil abricot sur fond blanc ;
les couvertures générées reprennent les **claustras** et **persiennes** des façades modernistes de Lomé
plutôt que des motifs de pagne.

## Ce qui a été écarté (et pourquoi)

| Rejeté | Raison | Choix retenu |
| --- | --- | --- |
| « Le Grand Livre » (fond indigo #0E1030, souci, réglures comptables) | Refusé par le propriétaire : l’indigo n’accroche pas, la métaphore comptable enferme dans Sage X3 | Plus aucune réglure, colonne débit/crédit ni total ; seule la plomberie (routes, transitions, formulaire) est conservée |
| Fond indigo, marine ou violet ; dégradés violets | Interdit par le brief, déjà vu | Blanc et orange sourd le jour, brun-noir profond la nuit (palette révisée à la demande du propriétaire) |
| Quasi-noir + vert acide | Cliché « dev portfolio » | Le vert est une couleur de fond profonde, l’accent est chaud |
| Crème + serif + terracotta | Cliché éditorial généré | Une grotesque expressive (Bricolage), fond blanc, orange réservé aux ombres, au soleil et aux boutons |
| Verre dépoli, flou | Illisible, générique | Aplats opaques, bordures de 2 px, ombres dures |
| Grille de cartes identiques à ombre grise floue | Kit SaaS | Ombre dure orientée par le soleil, carte phare pleine largeur avec capture écran + mobile |
| Surtitres en capitales espacées, numérotation 01/02/03 | Tics de page générée | Titres énormes sans surtitre ; seuls les années du parcours sont des chiffres (c’est une séquence) |
| Fondu-montée sur chaque section | Bruit | Un seul moment orchestré (l’ombre qui pousse au chargement) puis des effets liés au défilement, tous différents |

## Palette (tokens dans `src/index.css`)

Palette **blanc + orange sourd** (abricot, orange brûlé), jamais vif. Deux jeux : **jour** (thème clair, par défaut)
et **nuit** (thème sombre). `.dusk` inverse localement le jeu (Contact + pied de page : brun-noir, un soleil orange
brûlé se couche derrière le nom) ; `.night` impose la nuit (visionneuse de captures). Plus aucun rouge, vert ni jaune.

| Token | Jour | Nuit | Rôle |
| --- | --- | --- | --- |
| `--bg` | `#FFFFFF` blanc | `#17100B` brun-noir | fond de page |
| `--surface` | `#FFF6EE` | `#241810` | cartes, panneaux, champs |
| `--surface-2` | `#FCE6D4` | `#302016` | survol discret |
| `--line` | `#F0CDB0` | `#4A3322` | séparateurs décoratifs |
| `--line-strong` | `#8A6A55` | `#A08060` | bordures de champs (≥ 3:1) |
| `--ink` | `#1A0F0E` noir chaud | `#FFF4EA` crème | texte, bordures 2 px, contours |
| `--muted` | `#5A4538` | `#D9C0A8` | texte secondaire |
| `--accent` | `#9C4A1A` orange brûlé foncé | `#F2A066` abricot | liens d’accent (e-mail, code, démo) |
| `--signal` / `--on-signal` | `#B4551F` / `#FFFFFF` | `#F2A066` / `#17100B` | bouton principal, filtre actif, navigation active |
| `--cast` | `#D9733B` orange brûlé | `#A9521F` | **ombres portées** (décor uniquement, jamais du texte) |
| `--drop` | `#1A0F0E` | `#A9521F` | ombre dure sous les cartes et panneaux |
| `--sun` | `#EE9A5C` abricot | `#B8602E` | disque du hero, 404 |
| `--danger` | `#9B1C1C` | `#FF9C85` | erreurs de formulaire |

Contrastes vérifiés (WCAG 2.x) :

| Paire | Jour | Nuit |
| --- | --- | --- |
| `ink` sur `bg` | 18,8:1 | 17,4:1 |
| `ink` sur `surface` | 17,6:1 | 16,0:1 |
| `muted` sur `bg` | 9,0:1 | 10,8:1 |
| `muted` sur `surface` | 8,4:1 | 9,9:1 |
| `accent` sur `bg` | 6,2:1 | 9,0:1 |
| `accent` sur `surface` | 5,8:1 | 8,2:1 |
| `on-signal` sur `signal` | 4,9:1 | 9,0:1 |
| `line-strong` sur `bg` (UI) | 4,9:1 | 5,2:1 |
| `ink` sur `sun` (grand titre) | 8,4:1 | — |
| `danger` sur `surface` | 7,6:1 | 8,5:1 |

`--cast` (`#D9733B`) n’est jamais utilisé pour du texte : seulement pour les extrusions, le trait de
progression et les puces. Tout texte orange passe par `--accent`. Le soleil (`#EE9A5C`) et l’ombre (`#D9733B`)
sont deux oranges distincts : le disque est clair, l’extrusion plus saturée et plus sombre.

### Planches de projet

Chaque projet a une « planche » de couleur fixe (identique dans les deux thèmes, comme une affiche) :
ERP noir `#1A0F0E` (texte `#F2A066`), Web orange `#D9733B`, API brun `#7A3A16`, Mobile crème-pêche `#FCE6D4`, IA abricot `#EE9A5C`.
- **Avec captures réelles** (`cover.src`, `media[]` de type image) : la capture est posée sur la planche,
  cadrée selon ses proportions détectées au chargement : **écran** (bord supérieur épais façon barre de fenêtre,
  sans faux boutons) ou **téléphone** (≥ 1,6:1, coins arrondis). Sur la carte phare et la page projet,
  une capture mobile de la galerie vient chevaucher la capture principale, en parallaxe.
  Chargement différé (`loading="lazy"`), fondu à l’apparition, `alt` localisé.
- **Sans capture** : couverture SVG générée : aplat, motif de façade tiré du slug (claustra, persiennes,
  losanges, lever de soleil), initiales du titre avec leur propre ombre extrudée.

## Typographie

Une seule famille, **Bricolage Grotesque Variable** (`@fontsource-variable/bricolage-grotesque@5.2.10`,
axes graisse 200–800, chasse 75–100 %, taille optique 12–96). Elle a de la personnalité en grand
(contreformes serrées, pièges à encre à la taille optique 96) et reste calme en texte courant (taille optique 12–14).
Le contraste vient de la chasse et de la graisse, pas d’une seconde famille.

| Rôle | Réglage | Taille |
| --- | --- | --- |
| Display (nom du hero) | 800, chasse 75 %, interlignage 0,8, approche −0,018em | `clamp(4.25rem, 29vw, 19rem)`, `min(19vw, 32svh)` dès 1024 px |
| Titre de section (H2) | 780, chasse 78 %, ombre extrudée | `clamp(3.5rem, 15vw, 10rem)` |
| H1 page projet | 780, chasse 78 % | `clamp(2.75rem, 9.5vw, 7.5rem)` |
| Phrase épinglée | 700, chasse 82 % | `clamp(1.875rem, 6vw, 4rem)` |
| H3 | 680, chasse 90 % | 23–44 px selon le contexte |
| Corps | 400 | 17 px, interlignage 1,6, ≤ 62 caractères |
| Petit | 400–700 | 14–15 px |
| Chiffres | `tabular-nums` (années, métriques, heure) | — |

## Grille, espacements, formes

- Conteneur `max-width: 90rem` ; gouttières **16 px** (mobile), 24 px dès 640 px, 40 px dès 1024 px.
- Grille 12 colonnes dès 1024 px ; galerie projet en 6 colonnes (paysage 4 + portrait 2, ou 3 + 3).
- Rythme en multiples de 4/8 px ; sections 96 → 128 px de marge verticale.
- Rayons : 10 px (champs, captures écran), 18–22 px (cartes, planches, panneaux), plein (boutons, filtres, logo).
- Profondeur : **pas d’ombre floue**. Une seule ombre dure, orientée par le soleil (`.drop`, calque `bg-drop`),
  sauf sous les captures (ombre douce noir chaud, pour les détacher de la planche).
- Bordures : 2 px `--ink` pour tout ce qui est un objet (cartes, panneaux, boutons secondaires).

## Composants

- **Bouton principal** : pilule pleine `signal`, ombre dure orange ; il « s’enfonce dans son ombre » au clic.
- **Bouton secondaire** : pilule contour 2 px `ink`, se remplit au survol.
- **Filtres** : pilules contour, actif plein `ink` ; `aria-pressed`, compteur.
- **Navigation** : pastille pleine qui glisse vers la section active (`layoutId`), `aria-current`.
- **Carte projet** : objet posé au soleil ; son ombre reste au sol pendant que la carte se soulève au survol
  (seul `translate` bouge). Lien étiré, liens Code/Démo au-dessus.
- **Galerie** : planches cliquables → visionneuse plein écran (`role="dialog"`, Échap, flèches, focus rendu).
- **Icônes** : un seul jeu, trait 1,75 px, `currentColor`.

## Mouvement

Principe : **un seul soleil**. Tout ce qui bouge raconte la course du soleil ; seules `transform` et `opacity` sont animées.

1. **Chargement** (le seul moment orchestré) : les deux lignes du nom montent, puis l’ombre pousse depuis zéro
   jusqu’à sa longueur réelle (ressort), puis le texte et le cadran apparaissent.
2. **Pointeur** (souris uniquement) : le disque suit le curseur (ressort lent), l’ombre pivote à l’opposé et
   s’allonge avec la distance. En quittant le hero, elle revient à l’heure de Lomé.
3. **Défilement** : le soleil se couche (disque qui descend, ombre ×2,6), les lignes du nom s’écartent ;
   les titres de section arrivent grands et se resserrent ; la phrase d’introduction s’éclaire mot à mot
   (épinglée) ; la frise du parcours se trace en orange ; les captures glissent dans leur planche (parallaxe) ;
   le soleil orange se couche derrière « Kossigan » dans le pied de page ; trait de progression sous l’en-tête.
4. **Transitions de page** : View Transitions natives (`<Link viewTransition>`) ; la planche de la carte
   devient la grande planche de la page projet (même `view-transition-name`).
5. **Réponses aux actions** : réarrangement animé des filtres, menu mobile plein écran, visionneuse.

### `prefers-reduced-motion: reduce`
Tout est débranché : pas de ressort, de pointeur, de parallaxe ni de défilement narratif ; l’ombre du nom est
dessinée d’emblée à l’heure de Lomé (elle reste juste et informative, mais immobile) ; la phrase d’introduction
est un paragraphe normal ; pas de trait de progression ; transitions de page sans animation ;
`MotionConfig reducedMotion="user"` neutralise le reste ; transitions CSS à ~0 ms.

## Accessibilité et qualité

- Le nom du hero est lu une fois (`sr-only`), les couches d’ombre sont `aria-hidden`.
- Focus visible 2 px `ink` décalé de 3 px ; lien d’évitement ; cibles ≥ 44 px.
- Aucun défilement horizontal de 320 à 1920 px (vérifié à 320, 390, 768, 1440, 1920).

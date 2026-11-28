# Direction artistique : « Le Grand Livre »

Ce portfolio est celui d’un ingénieur logiciel qui est aussi consultant Sage X3 Finance.
Son quotidien, c’est de faire **tomber juste** : une écriture comptable où le débit égale le crédit,
une intégration où le système tiers et l’ERP disent la même chose. La direction visuelle part de là.

- **Le grand livre** comme structure : réglures horizontales, colonnes, totaux, chiffres tabulaires.
  La page se lit comme un journal bien tenu, pas comme un template de SaaS.
- **L’encre indigo** comme matière : l’encre des registres et l’indigo teint, très présent en Afrique de l’Ouest.
  C’est le fond du mode sombre (thème principal) et l’encre du mode clair.
- **Le souci (marigold)** comme seul accent : la couleur du surligneur sur un listing, utilisée
  pour ce qui doit attirer l’œil (action principale, état « équilibré », progression).

Le moment mémorable du chargement : dans le hero, une **écriture de journal** s’inscrit ligne par ligne
(« besoin » au débit, « livré » au crédit) et l’écart descend jusqu’à 0,00, puis la ligne se marque
« Équilibré ». Ensuite, c’est le défilement qui raconte (voir « Mouvement ») : profondeur, titres qui se resserrent,
phrase épinglée qui s’encre, transition partagée vers chaque projet.

## Ce qui a été écarté (et pourquoi)

| Réflexe générique | Choix retenu |
| --- | --- |
| Fond quasi noir + accent vert acide | Fond indigo profond (#0E1030), une vraie couleur, accent souci chaud |
| Crème + serif + terracotta | Une seule famille grotesque (Archivo) jouée sur sa **largeur** |
| Grille de cartes arrondies identiques, ombre grise | Grille asymétrique : projet phare en double largeur, couvertures générées, aucune ombre |
| Étiquettes en capitales espacées au-dessus des titres | Titres de section en condensé gras, sans surtitre ; compteurs seulement quand ils informent |
| Pastilles autour de chaque techno | Technologies en texte courant séparé par des virgules ; seuls les filtres sont des contrôles |
| Flou « glass » sur l’en-tête | En-tête opaque, filet inférieur qui apparaît au défilement |
| Fondu-montée générique sur chaque section | Des effets liés au défilement qui ont un sens comptable (écrire, reporter, totaliser), jamais le même partout |

## Palette (tokens CSS dans `src/index.css`)

| Token | Sombre (défaut) | Clair | Usage |
| --- | --- | --- | --- |
| `--bg` | `#0E1030` encre indigo | `#F5F5FA` papier froid | fond de page |
| `--surface` | `#161A42` | `#FFFFFF` | panneaux, champs |
| `--surface-2` | `#1E2356` | `#ECECF6` | survol, couvertures en relief |
| `--line` | `#2B3170` | `#DADAEA` | réglures, séparateurs (décoratifs) |
| `--line-strong` | `#6A71B8` | `#8487B3` | bordures de champs, contrôles (≥ 3:1) |
| `--ink` | `#F1EEF9` | `#15173D` | texte principal |
| `--muted` | `#AEB0D3` | `#4D5079` | texte secondaire |
| `--accent` | `#FFB547` | `#8F5200` | texte/trait d’accent (le souci foncé en clair pour le contraste) |
| `--signal` | `#FFB547` | `#FFB547` | fonds d’accent (bouton principal, sélection) |
| `--on-signal` | `#14122B` | `#14122B` | texte sur `--signal` |
| `--danger` | `#FF8F7A` | `#B42318` | erreurs de formulaire |

Contrastes vérifiés (WCAG AA) :
texte principal 16,2:1 (sombre) / 15,8:1 (clair) ; secondaire 8,8:1 / 7,1:1 ;
accent texte 10,5:1 / 5,7:1 ; texte sur bouton souci 10,4:1 ; bordures de champs ≥ 3,2:1.

### Couvertures de projets générées

Aucune capture n’est disponible : chaque projet reçoit une couverture SVG générée (`ProjectCover`).
- **Teinte** selon la catégorie (ERP indigo/souci, Web sarcelle, API prune, Mobile terre, IA bleu nuit),
  ou `project.accent` s’il est renseigné.
- **Motif** choisi par hachage du slug : réglure de grand livre, tissage en bandes (clin d’œil au pagne),
  arcs concentriques, trame de points. Deux projets de même catégorie ne se ressemblent donc pas.
- **Monogramme** : initiales du titre en Archivo très condensé, en grand, comme une lettrine.
- Les couvertures gardent leur propre palette sombre dans les deux thèmes (comme un objet imprimé).
- Dès qu’une vraie image remplace `placeholder.svg`, elle est affichée à la place.

## Typographie

Une seule famille : **Archivo Variable** (poids 100–900, largeur 62–125 %). Le contraste vient de la largeur :

| Rôle | Réglage | Taille |
| --- | --- | --- |
| Display (nom du hero) | 800, largeur 68 %, interlignage 0,86, approche −0,02em | `clamp(4rem, 21vw, 13rem)` |
| H1 page projet | 750, largeur 72 % | `clamp(2.6rem, 8vw, 6rem)` |
| H2 section | 750, largeur 75 % | `clamp(2.25rem, 6vw, 4.5rem)` |
| H3 | 650, largeur 90 % | 1.3125rem (21 px) |
| Corps | 400, largeur 100 % | 1.0625rem (17 px), interlignage 1,6 |
| Chapeau | 400, largeur 100 % | 1.3125–1.5rem |
| Petit | 500 | 0.875rem (14 px) |
| Chiffres | `font-variant-numeric: tabular-nums` partout où l’on aligne (années, compteurs, écart) |

Échelle inspirée de Bringhurst : 14 · 17 · 21 · 24 · 36 · 48 · 72 px, puis le display fluide.
Longueur de ligne ≤ 65 caractères pour le corps.

## Grille et espacements

- Conteneur : `max-width: 90rem` (1440 px), gouttières **16 px** sur mobile, 24 px dès 640 px, 40 px dès 1024 px.
- Grille 12 colonnes au-delà de 1024 px. Les titres de section occupent une colonne de « libellé »
  à gauche (3/12), le contenu les 9/12 restants : comme le libellé d’un compte en marge du grand livre.
- Rythme vertical en multiples de 8 px ; sections : 96 px (mobile) → 160 px (desktop).
- Rayons : 2 px pour les surfaces (registres), 999 px uniquement pour les contrôles de filtre.

## Mouvement : immersion maîtrisée

Principe : **le défilement raconte**. Chaque effet traduit une idée du grand livre (écrire, reporter,
totaliser) et n’anime que `transform` et `opacity` (aucune propriété qui déclenche une mise en page).

1. **Hero plein écran, en profondeur** (`min-height: 100svh`) : trois plans qui défilent à des vitesses
   différentes : grande grille de colonnes (lente), réglure de grand livre (plus rapide), nom au premier plan.
   Une **lueur indigo** suit le curseur (disque flou déplacé en `transform`, amorti par un ressort ; souris uniquement).
2. **Moment orchestré au chargement** : les lignes du nom montent l’une après l’autre derrière un masque,
   puis l’écriture de journal se remplit (crédit après crédit) et l’écart descend jusqu’à 0 → « Équilibré ».
3. **Défilement narratif** :
   - les deux lignes du nom s’écartent (gauche / droite) et s’estompent en quittant le hero ;
   - chaque **titre de section arrive large et pâle puis se resserre** à sa taille (`scale` 1,22 → 1) ;
   - le **filet sous chaque titre se trace** comme un total qu’on souligne ;
   - **moment épinglé** (À propos) : la phrase d’introduction reste à l’écran (`position: sticky`)
     et **s’encre mot à mot** au fil de la lecture ;
   - la **frise du parcours** se remplit, les années restent épinglées à gauche sur grand écran.
4. **Indicateur « Total lu »** : filet d’accent sous l’en-tête (progression de lecture) et, sur grand écran,
   un petit total doublement souligné (convention comptable) en bas à droite.
5. **Cartes projets** : inclinaison 3D légère (≤ 4°, 1,5° pour la carte phare) qui suit la souris + lueur
   souci sous le pointeur + léger zoom de la couverture.
6. **Transition partagée carte → page projet** : API native View Transitions (`<Link viewTransition>`
   de React Router, routeur « data »). La couverture de la carte se transforme en bandeau de la page
   détail (même `view-transition-name`), le reste fait un fondu-glissé ; l’en-tête ne bouge pas.
   La page détail est préchargée pendant un temps mort pour que la capture soit immédiate.
   Navigateurs sans l’API : fondu Framer Motion classique.
7. **Réponse aux actions** : réarrangement animé des filtres, menu mobile plein écran, marque active
   dans la navigation (suivi de section).

### `prefers-reduced-motion: reduce`
- `MotionConfig reducedMotion="user"` neutralise les transformations Framer Motion.
- Tous les effets liés au défilement et au pointeur sont **débranchés** via `useReducedMotion`
  (parallaxe, écartement du nom, titres, encrage mot à mot qui devient un paragraphe normal sans épinglage,
  frise, inclinaison, lueurs, filet de progression).
- L’écriture du journal s’affiche directement équilibrée.
- Les pseudo-éléments `::view-transition-*` n’ont plus d’animation ; transitions et animations CSS à ~0 ms ;
  `scroll-behavior: auto`.
- Le grain reste (texture statique, pas une animation).

## Accessibilité et qualité

- Focus visible (2 px souci, décalé), lien d’évitement, `aria-pressed` sur les filtres, `aria-current` sur la navigation.
- Le panneau d’écriture est décoratif pour les lecteurs d’écran (`aria-hidden`) : son contenu reprend la bio.
- Aucune barre de défilement horizontale de 320 à 1920 px.

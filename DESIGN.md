# Direction artistique : « Topologie »

Le portfolio d’un ingénieur logiciel de Lomé qui construit des SaaS métier multi-tenant, des intégrations
ERP (Sage X3, L4G, SOAP), des API et des paiements mobile money (Flooz, T-Money). Le site ne joue pas au
« hacker » : il montre **un système en production, celui qu’il construit**, dessiné avec la précision
d’un schéma d’architecture.

- **Le nom est la passerelle.** Dans le hero, « Prodige Kossigan » est au centre d’un schéma vivant :
  à gauche les clients (web, mobile, back-office), à droite les services (tenants, payments, realtime, ledger)
  et leurs dépendances (PostgreSQL, Flooz · T-Money, Redis, Sage X3). Toutes les requêtes **traversent le nom**,
  comme une passerelle d’API : c’est littéralement le métier d’intégrateur.
- **Le trafic est de la lumière.** Des paquets orange suivent les connecteurs orthogonaux, passent derrière
  les lettres (la lueur apparaît entre les glyphes), allument chaque nœud à leur arrivée, et laissent une ligne
  dans un petit journal (« POST /payments/flooz 202 84 ms »), clairement étiqueté « Trafic simulé ».
- **On peut lui parler.** Survoler (ou toucher) un nœud envoie une requête vers lui et affiche ce qu’il fait
  dans les projets réels. ⌘K / Ctrl+K ouvre une palette de commandes : sections, projets, thème, langue,
  copie de l’e-mail, CV.
- **La page est le parcours d’une requête.** Un rail dans la gouttière gauche porte un paquet lumineux qui
  descend au fil de la lecture ; chaque titre de section est une étape qui s’allume à son passage.
  Le parcours professionnel est un **graphe de commits** (carrière sur `main`, études sur une branche qui la
  rejoint, `HEAD` sur le poste actuel). Chaque carte projet **révèle son architecture** (client → API → données,
  lue dans sa pile) et un paquet parcourt son bus au survol. La 404 est une route qui ne mène nulle part.
- **Fin du parcours** : Contact et pied de page passent en couleurs inversées ; le nom se pose sur une ligne
  d’horizon d’où monte une lueur orange, la même lumière que les paquets.

Inspirations, pour la couleur et la rigueur seulement : **Vercel / Geist** (blanc pur, encre précise, gris
calibrés, filets d’un pixel, un seul accent rare) et **Apple** (retenue, beaucoup de lumière, des orangés qui
ressemblent à de la lumière plutôt qu’à de la peinture, halos radiaux très doux).

## Ce qui a été écarté (et pourquoi)

| Rejeté | Raison | Choix retenu |
| --- | --- | --- |
| « Plein midi » (soleil de Lomé, ombre extrudée orientée par l’heure) | Remplacé à la demande du propriétaire : un concept lié à l’informatique, plus immersif | L’heure de Lomé reste, discrète (journal du hero, pied de page) ; l’orange devient la lumière du trafic |
| Pluie de code façon Matrix, terminal vert sur noir, frappe « hacking », glitch, fonds binaires, néon cyberpunk | Clichés interdits par le brief, sans rapport avec ce qu’il construit | Un schéma d’architecture exact, avec ses vrais services et ses vraies technologies |
| WebGL / three.js | Ne gagne rien ici : un schéma net se dessine mieux en SVG, plus léger, plus lisible, thémable par variables CSS | SVG + `requestAnimationFrame` impératif (aucun rendu React par image) |
| Indigo, rouge vif, orange « cône de chantier » | Refusés lors des itérations précédentes | Orange abricot lumineux, utilisé comme lumière et en petite surface |
| Verre dépoli, flous | Illisible, générique | Aplats opaques, filets d’un pixel, halos radiaux d’une seule teinte |
| Ombres dures, bordures 2 px (concept précédent) | Appartenaient au soleil | Filets `line`, élévation par une lueur orange très douce au survol |

## Palette (tokens dans `src/index.css`)

Neutres nets (gris presque sans teinte, à peine chauds) + **un seul accent : la lumière orange**.
`.inverse` inverse localement le jeu (Contact + pied de page, carte « Projet suivant »).
`.night` impose la nuit (visionneuse de captures).

| Token | Jour | Nuit | Rôle |
| --- | --- | --- | --- |
| `--bg` | `#FFFFFF` | `#0B0A09` quasi-noir à peine chaud | fond |
| `--surface` | `#F6F6F5` | `#151413` | panneaux, compétences, formulaire |
| `--surface-2` | `#EFEFED` | `#1D1C1A` | survol, option active (palette, navigation) |
| `--line` | `#E7E7E5` | `#272624` | filets d’un pixel, bordures de cartes et de nœuds |
| `--line-strong` | `#8D8D8A` | `#73716D` | bordures de champs, connecteurs (≥ 3:1) |
| `--ink` | `#1C1C1B` | `#EDEDEC` | texte, bouton principal |
| `--muted` | `#62625F` | `#A3A19D` | texte secondaire |
| `--accent` | `#B4500B` | `#FFAD66` | **texte** orange : liens, statuts HTTP, confirmations |
| `--signal` / `--on-signal` | `#1C1C1B` / `#FFFFFF` | `#EDEDEC` / `#0B0A09` | bouton plein (encre, comme Vercel) |
| `--glow` | `#FF9A3D` | `#FF9A3D` | **lumière** : paquets, nœud touché, rail, puces, statut |
| `--glow-deep` | `#F07A1F` | `#E8711C` | contour d’un nœud touché, bas des halos |
| `--glow-soft` | `#FFE3C7` | `#3A2414` | fonds très légers |
| `--danger` | `#B42318` | `#FF8A7A` | erreurs de formulaire |

Contrastes mesurés (WCAG 2.x, script de luminance relative) :

| Paire | Jour | Nuit |
| --- | --- | --- |
| `ink` sur `bg` | 17,06:1 | 16,89:1 |
| `ink` sur `surface` | 15,77:1 | 15,71:1 |
| `muted` sur `bg` | 6,12:1 | 7,67:1 |
| `muted` sur `surface` | 5,66:1 | 7,13:1 |
| `muted` sur `surface-2` | 5,32:1 | 6,60:1 |
| `accent` sur `bg` | 5,13:1 | 10,76:1 |
| `accent` sur `surface` | 4,74:1 | 10,01:1 |
| `on-signal` sur `signal` | 17,06:1 | 16,89:1 |
| `line-strong` sur `bg` (UI) | 3,33:1 | 4,06:1 |
| `danger` sur `surface` | 6,08:1 | 8,03:1 |
| `glow` sur `bg` (décor) | 2,11:1 | 9,36:1 |

Règles : `--glow` n’est **jamais** du texte ni la seule indication d’un état en thème clair (2,1:1) ; c’est
de la lumière. Tout texte orange passe par `--accent` (jamais sur `surface-2`, 4,46:1). Le bouton plein est
en encre : l’orange ne devient pas de la peinture. Les halos (`.halo`) sont des dégradés radiaux d’une seule
teinte, statiques, toujours **sous** le texte.

### Planches de projet

Fixes dans les deux thèmes (`src/lib/projectVisual.ts`) : ERP graphite `#1C1C1B` (texte `#FFAD66`),
API `#2A2826`, Web gris clair `#ECECEA`, Mobile abricot pâle `#FFE9D4`, IA pêche `#FFD2A6`.
Trame de points (plan de travail d’un schéma) et lumière zénithale blanche très douce.

- **Avec captures réelles** : la capture est posée sur la planche dans un cadre fin d’écran (barre supérieure
  sans faux boutons) ou de téléphone (≥ 1,6:1), ombre douce en deux couches. Sur la carte phare et la page
  projet, une capture mobile chevauche la capture principale, en parallaxe. Chargement différé, fondu.
- **Sans capture** : couverture SVG générée = **l’architecture du projet** (jusqu’à trois nœuds par étage,
  bus orthogonaux, un paquet lumineux figé par liaison, position tirée du slug).

## Typographie

**Geist** (`@fontsource-variable/geist@5.2.8`) pour tout, **Geist Mono** (`@fontsource-variable/geist-mono@5.2.7`)
uniquement pour ce qui est réellement un identifiant technique : noms de services, routes HTTP, technologies
des schémas, touches. Le contraste vient de la taille et de l’approche serrée, pas d’une seconde famille.

| Rôle | Réglage | Taille |
| --- | --- | --- |
| Display (nom du hero, pied de page, 404) | 640, interlignage 0,86, approche −0,065em | `min(22,5cqi, 23svh)` (requête de conteneur) |
| Titre de section (H2) | 620, approche −0,06em | `clamp(3.5rem, 14vw, 9.5rem)` |
| H1 page projet | 620, approche −0,05em | `clamp(2.75rem, 8.5vw, 7rem)` |
| Phrase épinglée | 600, approche −0,045em | `clamp(1.875rem, 5.4vw, 3.75rem)` |
| H3 | 580, approche −0,025em | 22–44 px |
| Corps | 400 | 17 px, interlignage 1,6, ≤ 62 caractères |
| Mono (nœuds, journal, architecture) | 400 | 11–13 px |

## Grille, espacements, formes

- Conteneur `max-width: 90rem` ; gouttières 16 / 24 / 40 px. Hero : grille `clients | nom | services | dépendances`
  dès 1280 px, sans la colonne dépendances de 1024 à 1279 px, en colonne (puces en ligne au-dessus et
  au-dessous du nom) en dessous de 1024 px.
- Rayons : 10 px (nœuds, champs, captures), 16 px (cartes, panneaux), 22 px (grandes planches), plein (boutons).
- Profondeur : pas d’ombre grise générique. Une lueur orange douce monte sous une carte survolée ; les captures
  ont leur ombre douce.

## Composants

- **Bouton principal** : pilule encre ; au survol un anneau de lumière orange. **Secondaire** : filet `line`.
- **Nœud** : filet `line` (pointillé pour un service externe), point d’état ; touché par un paquet,
  contour `glow-deep` + halo.
- **Carte projet** : capture sur planche, métadonnées, architecture (client → API → données, outillage à part),
  liens Code/Démo. Lien étiré, survol : soulèvement de 4 px + lueur + paquet sur le bus.
- **Palette de commandes** : combobox ARIA (`aria-activedescendant`), groupes, recherche sans accents,
  ↑ ↓ ↵ Échap, focus rendu à la fermeture, voile opaque sans flou.
- **Graphe de commits** : voies `main` / études mesurées dans le DOM, tracées au défilement.
- **Icônes** : un seul jeu, trait 1,75 px, `currentColor`.

## Mouvement

Principe : **un seul trafic**. Ce qui bouge raconte une requête qui circule.

1. **Chargement** : le nom est là d’emblée (LCP sans attente) ; les connecteurs se tracent, les nœuds
   apparaissent par colonne, puis le premier paquet part (~1,1 s).
2. **Trafic continu** : 4 paquets au plus (2 en colonne/mobile), moteur impératif sur un pool d’éléments SVG,
   en pause hors écran (IntersectionObserver) et onglet masqué. Pointeur : survol d’un nœud = requête vers lui.
3. **Défilement** : le schéma s’efface et remonte, le nom reste net ; les titres arrivent grands et se resserrent ;
   la phrase d’introduction s’éclaire mot à mot ; le rail et son paquet descendent ; le graphe de commits se trace ;
   les captures glissent dans leur planche ; la lueur du pied de page monte.
4. **Transitions de page** : View Transitions natives ; la planche de la carte devient celle de la page projet.
5. **Réponses aux actions** : filtres, menu mobile, palette, visionneuse.

Seules `transform` et `opacity` sont animées, sauf le tracé initial des connecteurs (`stroke-dashoffset`, une fois).

### `prefers-reduced-motion: reduce`
Aucun paquet en mouvement : le schéma est dessiné d’emblée avec trois paquets figés et un journal statique ;
pas de rail, de parallaxe, de tracé au défilement ni de lecture mot à mot ; transitions de page sans animation ;
`MotionConfig reducedMotion="user"` ; transitions CSS à ~0 ms.

## Accessibilité et qualité

- Le nom du hero est lu une fois (`sr-only`) ; le schéma a une description textuelle ; journal et décor `aria-hidden`.
- Architecture des cartes : texte complet pour les lecteurs d’écran.
- Focus visible 2 px `ink` décalé de 3 px ; lien d’évitement ; cibles ≥ 44 px.
- Aucun défilement horizontal de 320 à 1920 px (vérifié à 320, 390, 768, 1024, 1280, 1920).
- Mesures (build de production, `vite preview`) : LCP 0,32 s sur ordinateur, 1,05 s en mobile avec CPU ×4 ;
  60 i/s pendant le trafic du hero, 0 image > 33 ms sur 4 s, dans les deux cas.

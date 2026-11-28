# Portfolio

Portfolio React (Vite + TypeScript) : Tailwind CSS v4, Framer Motion, React Router, react-hook-form + zod, FR/EN, mode clair/sombre.

## Démarrer

```bash
npm install
cp .env.example .env      # renseigner VITE_FORMSPREE_ID
npm run dev
npm run build             # vérifie les types puis compile
```

## Personnaliser (dans cet ordre)

1. `index.html` : titre, description, URL canonique, JSON-LD (nom, liens).
2. `src/data/profile.ts` : nom, titre, bio, e-mail, liens, `siteUrl`.
3. `src/data/projects.ts` : vos projets. Images dans `public/projects/`.
   Projet sous NDA : `confidential: true` et laisser `links` vide.
4. `src/data/experience.ts` et `src/data/skills.ts`.
5. `public/` : ajouter `cv.pdf` et `og-image.png` (1200×630), mettre à jour `sitemap.xml` et `robots.txt`.
6. Couleurs : variables `--bg`, `--ink`, `--accent`… en haut de `src/index.css`.

Tous les textes des données sont bilingues via `L('français', 'english')`.
Les textes d'interface sont dans `src/i18n/fr.ts` et `en.ts`.

## Structure

```
src/
  components/
    layout/    Header, Footer, Layout, ThemeToggle, LangToggle
    sections/  Hero, About, Projects, Experience, Contact
    projects/  ProjectCard, ProjectFilter
    ui/        Button, Badge, Container, Section, icons
    Seo.tsx    <title> et meta par page
  pages/       Home, ProjectDetail (chargée à la demande), NotFound
  data/        profile, projects, experience, skills
  hooks/       useTheme
  i18n/        fr, en, provider
```

## Choix à connaître

- **Détail projet** : page dédiée `/projects/:slug` (partageable, indexable) plutôt qu'une modale.
- **Mode sombre** : classe `.dark` sur `<html>`, posée par un script inline avant le rendu (pas de flash). Suit le système tant que vous n'avez pas cliqué sur le bouton.
- **Design et animations** : voir `DESIGN.md` (direction « Topologie » : le nom comme passerelle d’un schéma d’architecture vivant, palette ⌘K, tokens, mouvement). Transitions de page via l’API View Transitions (`<Link viewTransition>`, d’où le routeur `createBrowserRouter` défini dans `App.tsx`). Tout est coupé sous `prefers-reduced-motion`.
- **Couvertures** : tant qu’un projet garde `placeholder.svg`, une couverture SVG est générée (teinte de catégorie, motif tiré du slug, initiales). Champs optionnels de `Project` : `status`, `highlights`, `metrics`, `featured`, `accent`.
- **Formulaire** : envoi via Formspree, champ piège (honeypot) contre le spam. Sans `VITE_FORMSPREE_ID`, le formulaire affiche l'erreur d'envoi.

## SEO : limite actuelle

Le site est une SPA : `Seo.tsx` met à jour les meta côté client, mais les robots qui n'exécutent pas JavaScript ne voient que `index.html`. Pour un vrai référencement des pages projets, ajouter du pré-rendu, par exemple `vite-react-ssg`, ou migrer vers Astro.

## Déploiement

Vercel, Netlify ou Cloudflare Pages. Sur une SPA, activer la redirection de toutes les routes vers `index.html` (ex. Netlify : `/* /index.html 200` dans `public/_redirects`).

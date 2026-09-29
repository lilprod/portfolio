import type { Project } from '../types'
import { L } from './l'

const cover = (alt: string, altEn: string) => ({ src: '/projects/placeholder.svg', alt: L(alt, altEn) })

// ⚠️ Projets d'exemple : remplacez-les (images dans public/projects/).
export const projects: Project[] = [
  {
    slug: 'import-reglements-erp',
    title: 'Import de règlements vers l’ERP',
    category: 'erp',
    year: 2026,
    summary: L(
      'Service web qui insère automatiquement des règlements dans Sage X3 depuis une application tierce.',
      'Web service that automatically posts payments into Sage X3 from a third-party application.',
    ),
    context: L(
      'Les règlements étaient saisis à la main, avec des retards et des erreurs de comptabilisation.',
      'Payments were keyed in manually, causing delays and posting errors.',
    ),
    role: L('Conception de l’API, développement du connecteur et de la validation des données.', 'API design, connector development and data validation.'),
    result: L('À compléter : temps gagné, erreurs évitées, volume traité.', 'To fill in: time saved, errors avoided, volume processed.'),
    stack: ['Sage X3', 'L4G', '.NET', 'SOAP'],
    cover: cover('Aperçu du connecteur de règlements', 'Payment connector preview'),
    links: {},
    confidential: true,
  },
  {
    slug: 'his-chu-campus',
    title: 'HIS CHU Campus+ — système d’information hospitalier',
    category: 'web',
    year: 2026,
    summary: L(
      'Système d’information hospitalier : dossiers patients, RBAC dynamique et téléconsultation (chat, appels) en temps réel.',
      'Hospital information system: patient records, dynamic RBAC and real-time teleconsultation (chat, calls).',
    ),
    context: L(
      'Projet pour un CHU : dématérialiser les parcours patients (admission, consultations, ordonnances, pharmacie, laboratoire, facturation) avec des droits fins par rôle et un canal de téléconsultation à distance.',
      'Project for a university hospital: digitize patient journeys (admission, consultations, prescriptions, pharmacy, lab, billing) with fine-grained role-based access and a remote teleconsultation channel.',
    ),
    role: L(
      'Architecture et développement, seul : backend .NET 8 Clean Architecture + CQRS (MediatR), RBAC dynamique (Rôles → Permissions), auth JWT avec refresh token, 3 hubs SignalR (notifications, chat texte/image/audio/vidéo, signaling WebRTC pour la téléconsultation), frontend Angular.',
      'Architecture and development, solo: .NET 8 Clean Architecture + CQRS (MediatR) backend, dynamic RBAC (Roles → Permissions), JWT auth with refresh token, 3 SignalR hubs (notifications, text/image/audio/video chat, WebRTC signaling for teleconsultation), Angular frontend.',
    ),
    result: L(
      'Socle technique livré (auth, RBAC, hubs temps réel, endpoint public site vitrine) ; modules métier (RDV, admission, consultations, pharmacie, laboratoire, facturation) en cours de développement selon le même pattern CQRS.',
      'Technical foundation delivered (auth, RBAC, real-time hubs, public showcase endpoint); business modules (appointments, admission, consultations, pharmacy, lab, billing) in progress following the same CQRS pattern.',
    ),
    stack: ['.NET 8', 'CQRS', 'MediatR', 'Angular', 'SQL Server', 'SignalR', 'WebRTC', 'JWT'],
    cover: cover('Aperçu de HIS CHU Campus+', 'HIS CHU Campus+ preview'),
    links: {},
    confidential: true,
  },
  {
    slug: 'fastbill-gestion-utilisateurs',
    title: 'FastBill — gestion des utilisateurs et facturation',
    category: 'web',
    year: 2026,
    summary: L(
      'Application de gestion des utilisateurs, contrats, lignes et facturation avec RBAC, pour un opérateur télécom.',
      'User, contract, line and billing management application with RBAC, for a telecom operator.',
    ),
    context: L(
      'Modéliser un cycle contrat → lignes → services/options avec des comptes créés automatiquement selon le rôle (Commercial, Payeur, Utilisateur de ligne) et un historique des avenants/résiliations.',
      'Model a contract → lines → services/options lifecycle with accounts auto-created per role (Commercial, Payer, Line user) and a history of amendments/terminations.',
    ),
    role: L(
      'Architecture et développement, seul : backend .NET 8 Clean Architecture (Domain/Application/Infrastructure/API), migrations EF Core, import CSV de lignes, frontend Angular 17 / AdminLTE 3.',
      'Architecture and development, solo: .NET 8 Clean Architecture backend (Domain/Application/Infrastructure/API), EF Core migrations, CSV line import, Angular 17 / AdminLTE 3 frontend.',
    ),
    result: L(
      'Modules livrés : utilisateurs/rôles/permissions, cycles, catégories, formules, services/options, commercial, contrats et lignes (avec historique et résiliation en cascade, import CSV).',
      'Delivered modules: users/roles/permissions, cycles, categories, formulas, services/options, commercial, contracts and lines (with history, cascading termination, CSV import).',
    ),
    stack: ['.NET 8', 'Clean Architecture', 'EF Core', 'Angular 17', 'AdminLTE', 'SQL Server'],
    cover: cover('Aperçu de FastBill', 'FastBill preview'),
    links: {},
    confidential: true,
  },
  {
    slug: 'site-vitrine-back-office',
    title: 'Site vitrine avec back-office',
    category: 'web',
    year: 2023,
    summary: L(
      'Site institutionnel et espace d’administration pour gérer le contenu sans développeur.',
      'Marketing site with an admin area so non-developers can manage the content.',
    ),
    context: L('À compléter.', 'To fill in.'),
    role: L('À compléter.', 'To fill in.'),
    result: L('À compléter.', 'To fill in.'),
    stack: ['Laravel', 'PHP', 'WordPress', 'MySQL'],
    cover: cover('Aperçu du site vitrine', 'Marketing site preview'),
    links: { github: 'https://github.com/votre-pseudo/site-vitrine', demo: 'https://exemple.com' },
  },
  {
    slug: 'tableaux-de-bord-achats',
    title: 'Tableaux de bord Achats & Commercial',
    category: 'api',
    year: 2025,
    summary: L(
      'Tableaux de bord alimentés par les données Sage X3 pour suivre commandes et engagements.',
      'Dashboards fed by Sage X3 data to track orders and commitments.',
    ),
    context: L('À compléter.', 'To fill in.'),
    role: L('À compléter.', 'To fill in.'),
    result: L('À compléter.', 'To fill in.'),
    stack: ['Sage X3', 'Vue', 'REST'],
    cover: cover('Aperçu des tableaux de bord', 'Dashboards preview'),
    links: { demo: 'https://exemple.com/dashboard' },
  },
  {
    slug: 'assistant-ia-demo',
    title: 'Assistant IA (démo)',
    category: 'ai',
    year: 2026,
    summary: L(
      'Petite application qui répond à des questions sur un jeu de documents.',
      'Small application that answers questions about a set of documents.',
    ),
    context: L('À compléter.', 'To fill in.'),
    role: L('À compléter.', 'To fill in.'),
    result: L('À compléter.', 'To fill in.'),
    stack: ['React', 'TypeScript', 'API LLM'],
    cover: cover('Aperçu de l’assistant IA', 'AI assistant preview'),
    links: { github: 'https://github.com/votre-pseudo/assistant-ia', demo: 'https://exemple.com/ia' },
  },
  {
    slug: 'gestion-boutique-pagnes',
    title: 'Pagnes de Lomé — gestion de boutique',
    category: 'web',
    year: 2026,
    summary: L(
      'Application de caisse et de stock pour une boutique de pagnes : coloris, tickets, clients, tableau de bord.',
      'Point-of-sale and stock application for a fabric shop: color variants, receipts, customers, dashboard.',
    ),
    context: L(
      'Projet personnel : gérer une boutique de pagnes (stock par coloris en yards, caisse tablette, remises encadrées, paiements Flooz/T-Money) avec des règles métier fiables plutôt qu’un tableur.',
      'Personal project: run a fabric shop (stock by color variant in yards, tablet-first checkout, capped discounts, Flooz/T-Money payments) with reliable business rules instead of a spreadsheet.',
    ),
    role: L(
      'Conception et développement complets, seul : API Laravel (règles métier, droits vendeur/administrateur, verrouillage transactionnel des ventes) et frontend React en PWA pour tablette.',
      'Full design and development, solo: Laravel API (business rules, seller/admin permissions, transactional locking on sales) and a tablet-first React PWA frontend.',
    ),
    result: L(
      'Fonctionnel de bout en bout (caisse, stock, clients, tableau de bord) et testé côté API ; en cours d’usage réel, phase 2 (crédit client, fournisseurs) à venir.',
      'Functional end to end (checkout, stock, customers, dashboard) with API tests; in real use, phase 2 (customer credit, suppliers) planned next.',
    ),
    stack: ['React', 'TypeScript', 'Vite', 'PWA', 'Laravel', 'Sanctum', 'MySQL'],
    cover: cover('Aperçu de la caisse Pagnes de Lomé', 'Pagnes de Lomé checkout preview'),
    links: { github: 'https://github.com/lilprod/boutique' },
  },
  {
    slug: 'gestion-pressing-multi-agences',
    title: 'Pressing Manager — gestion multi-agences',
    category: 'web',
    year: 2026,
    summary: L(
      'Système multi-agences pour un pressing : commandes, suivi par QR code, facturation, paiements, abonnements et licence logicielle.',
      'Multi-branch system for a dry-cleaning business: orders, QR-code tracking, invoicing, payments, subscriptions and software licensing.',
    ),
    context: L(
      'Projet personnel, mené en étapes documentées : modéliser un pressing à plusieurs agences, avec droits par agence, mode caisse hors-ligne et facturation/paiements (espèces, carte, Flooz, T-Money) idempotents.',
      'Personal project, built in documented stages: model a multi-branch dry-cleaning business, with per-branch permissions, an offline-capable counter and idempotent invoicing/payments (cash, card, Flooz, T-Money).',
    ),
    role: L(
      'Architecture et développement complets, seul : schéma PostgreSQL, API Laravel (RBAC par agence, webhooks de paiement, contrôle de licence), interface web React avec file hors-ligne IndexedDB.',
      'Full architecture and development, solo: PostgreSQL schema, Laravel API (per-branch RBAC, payment webhooks, license gating), React web interface with an offline IndexedDB queue.',
    ),
    result: L(
      '3 étapes sur 7 livrées (architecture, API du MVP, interface web) ; documentation OpenAPI générée et 30 tests automatisés. Abonnements clients et licence déjà en place.',
      '3 of 7 stages delivered (architecture, MVP API, web interface); generated OpenAPI docs and 30 automated tests. Customer subscriptions and licensing already in place.',
    ),
    stack: ['Laravel', 'PostgreSQL', 'Sanctum', 'React', 'TypeScript', 'IndexedDB', 'OpenAPI'],
    cover: cover('Aperçu de Pressing Manager', 'Pressing Manager preview'),
    links: { github: 'https://github.com/lilprod/pressing_manager' },
  },
]

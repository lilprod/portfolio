import type { Project } from '../types'
import { L } from './l'

const cover = (alt: string, altEn: string) => ({ src: '/projects/placeholder.svg', alt: L(alt, altEn) })

export const projects: Project[] = [
  {
    slug: 'saas-gestion-hoteliere',
    title: 'Hotel & Resort Management — SaaS multi-tenant',
    category: 'erp',
    year: 2026,
    status: 'in-progress',
    featured: true,
    summary: L(
      'Plateforme SaaS multi-tenant pour complexes hôteliers : espaces Super Admin, personnel et portail client, adaptée au Togo.',
      'Multi-tenant SaaS platform for hotels and resorts: Super Admin, staff and guest portal spaces, tailored to Togo.',
    ),
    context: L(
      'Les complexes hôteliers togolais jonglent entre hébergement, restauration, spa et activités sans outil unifié (XOF, paiements Mixx/Moov Money, fiscalité OTR). Chaque établissement dispose ici d’un espace isolé et d’un abonnement à plans paramétrables.',
      'Togolese resorts juggle lodging, dining, spa and activities with no unified tool (XOF, Mixx/Moov Money payments, OTR taxation). Each property gets an isolated space and a subscription with configurable plans.',
    ),
    role: L(
      'Conception et développement : monorepo pnpm/Turborepo, trois fronts React + TypeScript, API Express modulaire, PostgreSQL + Prisma avec isolation des tenants par RLS, RBAC et fonctionnalités par plan, Redis/BullMQ/Socket.io. Développé avec une orchestration d’agents de développement.',
      'Design and development: pnpm/Turborepo monorepo, three React + TypeScript fronts, modular Express API, PostgreSQL + Prisma with RLS tenant isolation, RBAC and plan-based features, Redis/BullMQ/Socket.io. Built with an AI-agent development workflow.',
    ),
    result: L(
      'Back-end déjà riche (31 modules : réservations, tarifs, folio, facturation, caisse, audit de nuit, abonnements…), 11 documents de spécification et une CI Postgres/Redis. Pas de démo en ligne ; restaurant, spa et activités restent à venir.',
      'Already substantial back end (31 modules: reservations, rates, folio, invoicing, cashier, night audit, subscriptions…), 11 specification documents and a Postgres/Redis CI. No live demo; restaurant, spa and activities are still to come.',
    ),
    highlights: [
      L('Multi-tenancy par RLS PostgreSQL, tenant_id imposé par le contexte serveur', 'Multi-tenancy with PostgreSQL RLS, tenant_id enforced from server context'),
      L('Trois espaces (Super Admin, personnel, portail client) et trois plans d’abonnement', 'Three spaces (Super Admin, staff, guest portal) and three subscription plans'),
      L('Cœur PMS : réservations, tarifs, folio, facturation, caisse, city ledger, audit de nuit', 'PMS core: reservations, rates, folio, invoicing, cashier, city ledger, night audit'),
      L('Adaptation au Togo : XOF, Mixx/Moov Money, règles fiscales paramétrables', 'Togo localisation: XOF, Mixx/Moov Money, configurable tax rules'),
      L('Tests métier, cross-tenant et permissions refusées, exécutés en CI', 'Business-rule, cross-tenant and permission-denied tests run in CI'),
    ],
    metrics: [
      { value: '157', label: L('modèles de données', 'data models') },
      { value: '727', label: L('cas de test', 'test cases') },
      { value: '31', label: L('modules serveur', 'server modules') },
    ],
    stack: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Turborepo'],
    cover: { src: '/projects/saas-gestion-hoteliere/01-planification-chambres.webp', alt: L('Planning des chambres sur 31 jours avec réservations colorées par statut', '31-day room planning grid with reservations colored by status') },
    media: [
      { type: 'image', src: '/projects/saas-gestion-hoteliere/03-portail-mobile.webp', alt: L('Accueil du portail client en version mobile', 'Guest portal homepage on mobile') },
      { type: 'image', src: '/projects/saas-gestion-hoteliere/02-portail-accueil.webp', alt: L('Page d’accueil publique de l’hôtel : hébergements, spa, restaurant et activités', 'Public hotel homepage: rooms, spa, restaurant and activities') },
      { type: 'image', src: '/projects/saas-gestion-hoteliere/04-administration-tableau-de-bord.webp', alt: L('Tableau de bord super administrateur : revenus, établissements et encaissements', 'Super admin dashboard: revenue, establishments and payments') },
      { type: 'image', src: '/projects/saas-gestion-hoteliere/05-roles-matrice.webp', alt: L('Matrice des rôles et permissions par module, actions sensibles signalées', 'Role and permission matrix per module, sensitive actions flagged') },
    ],
    links: { github: 'https://github.com/lilprod/hotel-management' },
  },
  {
    slug: 'streetwear-africain-ecommerce',
    title: 'Streetwear App — t-shirts personnalisés pagne',
    category: 'mobile',
    year: 2026,
    status: 'in-progress',
    summary: L(
      'App mobile et back-office pour une marque streetwear togolaise : le client compose un t-shirt aux motifs pagne, la marque l’imprime et le livre.',
      'Mobile app and back-office for a Togolese streetwear brand: customers design a pagne-pattern t-shirt, pay, and the brand prints and delivers it.',
    ),
    context: L(
      'Vendre des t-shirts personnalisés payables en T-Money, Flooz, carte ou à la livraison (acompte), et gérer impression DTF, stock et livraison à Lomé ou retrait en boutique.',
      'Sell customised t-shirts payable via T-Money, Flooz, card or cash on delivery (deposit), and manage DTF printing, stock and delivery in Lomé or in-store pickup.',
    ),
    role: L(
      'Monorepo TypeScript : API NestJS + worker BullMQ (PostgreSQL, Redis, Prisma), app mobile Expo/React Native avec studio de design, back-office React/Vite, package partagé (schémas Zod, machine à états des commandes, calcul des prix).',
      'TypeScript monorepo: NestJS API + BullMQ worker (PostgreSQL, Redis, Prisma), Expo/React Native app with a design studio, React/Vite back-office, shared package (Zod schemas, order state machine, price calculation).',
    ),
    result: L(
      'Sous-projets SP00 à SP11 fusionnés, recette en cours (13 anomalies sur 14 corrigées), CI GitHub Actions. Paiement, SMS et notifications restent à brancher en réel ; l’app n’a pas été vérifiée sur un vrai téléphone et n’est pas en production.',
      'Sub-projects SP00 to SP11 merged, acceptance testing under way (13 of 14 defects fixed), GitHub Actions CI. Payment, SMS and push remain to be wired up; the app has not been verified on a real phone and is not in production.',
    ),
    highlights: [
      L('API NestJS complète : comptes et OTP, catalogue, panier, commandes, stock, paiement, livraison, production', 'Full NestJS API: accounts and OTP, catalogue, cart, orders, stock, payment, delivery, production'),
      L('Studio de design mobile : le design est un JSON validé par un schéma Zod partagé', 'Mobile design studio: the design is a JSON document validated by a shared Zod schema'),
      L('Montants XOF entiers, prix calculés uniquement dans le package partagé, production après webhook de paiement', 'Integer XOF amounts, prices computed only in the shared package, production after payment webhook'),
      L('Back-office React : commandes, production, livraisons, stock, catalogue, paiements, équipe', 'React back-office: orders, production, deliveries, stock, catalogue, payments, team'),
      L('Modes mock et adaptateurs factices pour développer sans fournisseurs réels', 'Mock modes and fake adapters to develop without real providers'),
    ],
    metrics: [
      { value: '700+', label: L('tests (API, admin, mobile, partagé)', 'tests (API, admin, mobile, shared)') },
      { value: '415', label: L('tests côté API', 'API tests') },
      { value: '4', label: L('applications et packages testés', 'tested workspaces') },
    ],
    stack: ['TypeScript', 'NestJS', 'PostgreSQL', 'Prisma', 'Expo', 'React Native', 'React', 'Zod'],
    cover: { src: '/projects/streetwear-africain-ecommerce/01-admin-tableau-de-bord.webp', alt: L('Tableau de bord du back-office : commandes, chiffre d’affaires et motifs les plus vendus', 'Back-office dashboard: orders, revenue and best-selling patterns') },
    media: [
      { type: 'image', src: '/projects/streetwear-africain-ecommerce/06-admin-mobile-dashboard.webp', alt: L('Tableau de bord du back-office sur mobile', 'Back-office dashboard on mobile') },
      { type: 'image', src: '/projects/streetwear-africain-ecommerce/02-admin-commandes.webp', alt: L('Commandes avec statuts, modes de réception et paiements T-Money/Flooz', 'Orders with statuses, fulfilment modes and T-Money/Flooz payments') },
      { type: 'image', src: '/projects/streetwear-africain-ecommerce/03-admin-production.webp', alt: L('File de production : commandes à affecter et fichiers HD', 'Production queue: orders to assign and HD print files') },
      { type: 'image', src: '/projects/streetwear-africain-ecommerce/04-admin-livraisons.webp', alt: L('Courses du jour et affectation des livreurs à Lomé', 'Daily delivery runs and courier assignment in Lomé') },
      { type: 'image', src: '/projects/streetwear-africain-ecommerce/05-admin-stock.webp', alt: L('Matrice de stock par couleur et taille avec seuils d’alerte', 'Stock matrix by colour and size with alert thresholds') },
    ],
    links: { github: 'https://github.com/lilprod/streetwear_app' },
  },
  {
    slug: 'gestion-restaurant',
    title: 'Gestion de restaurant — SaaS multi-restaurants',
    category: 'erp',
    year: 2026,
    status: 'in-progress',
    summary: L(
      'SaaS de gestion de restaurant (salle, cuisine, stock, personnel, rapports) avec un espace plateforme et un espace isolé par restaurant.',
      'Restaurant management SaaS (floor, kitchen, stock, staff, reports) with a platform space and an isolated space per restaurant.',
    ),
    context: L(
      'Faire tourner plusieurs restaurants sur une même plateforme sans mélange de données, avec la gestion quotidienne (commandes, encaissement, stock, planning, paie) et la facturation de la licence.',
      'Run several restaurants on one platform without mixing their data, covering daily operations (orders, payments, stock, scheduling, payroll) and licence billing.',
    ),
    role: L(
      'Monorepo pnpm/Turborepo : API NestJS + Prisma sur PostgreSQL avec isolation par Row Level Security, Socket.io, files BullMQ ; web React en PWA ; déploiement Docker + nginx avec sauvegardes chiffrées.',
      'pnpm/Turborepo monorepo: NestJS + Prisma API on PostgreSQL with Row Level Security isolation, Socket.io, BullMQ queues; React PWA; Docker + nginx deployment with encrypted backups.',
    ),
    result: L(
      'Phases 0 à 2+ livrées (salle, cuisine, réservations, stock, personnel, rapports, hors-ligne, impression). Restent les notifications push, le paiement en ligne et l’application mobile optionnelle.',
      'Phases 0 to 2+ delivered (floor, kitchen, reservations, stock, staff, reports, offline, printing). Push notifications, online payment and the optional mobile app remain.',
    ),
    highlights: [
      L('Isolation multi-tenant au niveau base (RLS) avec rôle applicatif sans superuser', 'Database-level multi-tenant isolation (RLS) with a non-superuser application role'),
      L('Aucune double réservation, garantie par une contrainte en base', 'No double booking, enforced by a database constraint'),
      L('Prise de commande hors ligne sans doublon grâce à l’idempotence', 'Offline order taking without duplicates thanks to idempotency'),
      L('2FA TOTP, journal d’audit et test anti-IDOR sur les routes', 'TOTP 2FA, audit log and anti-IDOR test on routes'),
    ],
    metrics: [
      { value: '623', label: L('cas de test (comptage statique)', 'test cases (static count)') },
      { value: '59', label: L('fichiers de test', 'test files') },
      { value: '6', label: L('jobs de CI', 'CI jobs') },
    ],
    stack: ['TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Redis', 'React', 'Playwright', 'Docker'],
    cover: { src: '/projects/gestion-restaurant/01-ecran-cuisine-temps-reel.webp', alt: L('Écran cuisine en temps réel avec les tickets par table', 'Real-time kitchen display with order tickets per table') },
    media: [
      { type: 'image', src: '/projects/gestion-restaurant/05-cuisine-mobile.webp', alt: L('Écran cuisine sur mobile', 'Kitchen display on mobile') },
      { type: 'image', src: '/projects/gestion-restaurant/02-tableau-de-bord-sombre.webp', alt: L('Tableau de bord : encaissements, commandes et plats les plus vendus', 'Dashboard: takings, orders and best-selling dishes') },
      { type: 'image', src: '/projects/gestion-restaurant/03-commandes-en-cours.webp', alt: L('Commandes en cours avec statuts de préparation et de paiement', 'Live orders with preparation and payment statuses') },
      { type: 'image', src: '/projects/gestion-restaurant/04-rapports-ventes.webp', alt: L('Rapports de ventes par jour, moyen de paiement et catégorie', 'Sales reports by day, payment method and category') },
      { type: 'image', src: '/projects/gestion-restaurant/06-tableau-de-bord-mobile.webp', alt: L('Tableau de bord sur mobile', 'Dashboard on mobile') },
    ],
    links: { github: 'https://github.com/lilprod/restaurant' },
  },
  {
    slug: 'saas-rh',
    title: 'RH Manager — SaaS RH multi-tenant',
    category: 'erp',
    year: 2026,
    status: 'in-progress',
    summary: L(
      'SaaS RH multi-tenant pour les PME togolaises (50 à 500 salariés) : congés, paie, recrutement, performance. Bilingue FR/EN, en FCFA.',
      'Multi-tenant HR SaaS for Togolese SMEs (50 to 500 employees): leave, payroll, recruitment, performance. Bilingual FR/EN, in FCFA.',
    ),
    context: L(
      'Les PME togolaises gèrent salariés, congés, paie et recrutement avec des outils disparates ou manuels. Le projet offre une plateforme unique, isolée par tenant, avec un espace Super Admin.',
      'Togolese SMEs manage employees, leave, payroll and recruitment with scattered or manual tools. The project provides a single tenant-isolated platform with a Super Admin space.',
    ),
    role: L(
      'Monorepo pnpm/Turborepo : deux applications Next.js, un worker asynchrone et une vingtaine de packages métier. Isolation par RLS PostgreSQL, permissions côté serveur, moteur de paie dédié avec pack Togo.',
      'pnpm/Turborepo monorepo: two Next.js apps, an async worker and about twenty business packages. PostgreSQL RLS isolation, server-side permissions, dedicated payroll engine with a Togo pack.',
    ),
    result: L(
      'Les 17 sous-projets sont documentés et la plupart livrés « avec réserves ». Le projet n’est pas déployé : hébergement reporté, règles de paie et de congés à valider avec un client.',
      'All 17 sub-projects are documented and most delivered “with reservations”. Not deployed: hosting is postponed, and payroll and leave rules still need client validation.',
    ),
    highlights: [
      L('Isolation multi-tenant en PostgreSQL (RLS testée, withTenant())', 'Multi-tenant isolation in PostgreSQL (tested RLS, withTenant())'),
      L('Moteur de paie dédié : arithmétique rationnelle, formules, pack Togo', 'Dedicated payroll engine: rational arithmetic, formulas, Togo pack'),
      L('Permissions serveur centralisées, utilisateurs plateforme et tenant séparés', 'Centralized server-side permissions, platform and tenant users kept apart'),
      L('Bilinguisme FR/EN contrôlé en CI et montants en FCFA entiers', 'FR/EN bilingualism checked in CI and integer FCFA amounts'),
    ],
    metrics: [
      { value: '17', label: L('sous-projets documentés', 'documented sub-projects') },
      { value: '~516', label: L('cas de test', 'test cases') },
      { value: '32', label: L('migrations de base de données', 'database migrations') },
    ],
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Turborepo', 'Zod', 'Vitest', 'Playwright', 'Docker'],
    cover: { src: '/projects/saas-rh/02-planning-equipes-sombre.webp', alt: L('Planning des équipes en mode sombre, horaires par salarié sur deux semaines', 'Dark-mode team schedule with per-employee shifts over two weeks') },
    media: [
      { type: 'image', src: '/projects/saas-rh/03-pointage-mobile.webp', alt: L('Pointage d’arrivée sur mobile avec l’heure enregistrée par le serveur', 'Mobile clock-in showing the server-recorded time') },
      { type: 'image', src: '/projects/saas-rh/01-accueil-rh.webp', alt: L('Accueil RH : effectif, recrutements, évaluations et demandes en attente', 'HR home: headcount, recruitment, evaluations and pending requests') },
      { type: 'image', src: '/projects/saas-rh/04-organigramme.webp', alt: L('Organigramme interactif avec départements et responsables', 'Interactive org chart with departments and managers') },
    ],
    links: {},
    confidential: true,
  },
  {
    slug: 'gestion-boutique-pagnes',
    title: 'Pagnes de Lomé — SaaS de gestion de boutique',
    category: 'web',
    year: 2026,
    status: 'in-progress',
    summary: L(
      'SaaS multi-entreprises de caisse et de stock pour boutiques de pagnes : abonnements, licences, caisse hors ligne, 4 rôles.',
      'Multi-company point-of-sale and stock SaaS for fabric shops: subscriptions, licences, offline checkout, 4 roles.',
    ),
    context: L(
      'Projet personnel : gérer des boutiques de pagnes (stock au yard, au pagne ou au mètre, remises encadrées, paiements Flooz/T-Money) avec des règles métier fiables plutôt qu’un tableur, pour plusieurs entreprises clientes sous abonnement.',
      'Personal project: run fabric shops (stock by the yard, piece or metre, capped discounts, Flooz/T-Money payments) with reliable business rules instead of a spreadsheet, for several subscribing companies.',
    ),
    role: L(
      'Conception et développement complets, seul : API Laravel (règles métier, abonnements et licences, 4 rôles, verrouillage transactionnel du stock) et frontend React en PWA pour tablette avec caisse hors ligne.',
      'Full design and development, solo: Laravel API (business rules, subscriptions and licences, 4 roles, transactional stock locking) and a tablet-first React PWA with offline checkout.',
    ),
    result: L(
      'Fonctionnel de bout en bout : caisse hors ligne, stock jamais négatif, clients, promotions, fidélité, rapports et exports CSV, FR/EN. Restent la mise en production (procédure documentée, non vérifiée) et la phase 2 (crédit client, fournisseurs, retours partiels).',
      'Functional end to end: offline checkout, stock that never goes negative, customers, promotions, loyalty, reports and CSV exports, FR/EN. Production deployment (documented, not verified) and phase 2 (customer credit, suppliers, partial returns) remain.',
    ),
    highlights: [
      L('Caisse hors ligne : la vente est gardée sur la tablette avec un identifiant unique, sans doublon au renvoi', 'Offline checkout: the sale is kept on the tablet with a unique ID, no duplicate when resent'),
      L('Stock jamais négatif : verrouillage des lignes en transaction et contrainte CHECK en base', 'Stock never negative: row locking in a transaction plus a database CHECK constraint'),
      L('Isolation entre entreprises et boutiques ; un abonnement expiré ferme l’accès', 'Isolation between companies and shops; an expired subscription closes access'),
      L('Prix d’achat et marge masqués aux vendeurs', 'Purchase price and margin hidden from sellers'),
      L('Rapports et exports CSV pour le comptable, en français ou en anglais', 'Reports and CSV exports for the accountant, in French or English'),
    ],
    metrics: [
      { value: '150', label: L('tests automatisés (PHPUnit)', 'automated tests (PHPUnit)') },
      { value: '4', label: L('rôles aux droits distincts', 'roles with distinct permissions') },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'PWA', 'Laravel', 'Sanctum', 'MySQL', 'PHPUnit'],
    cover: { src: '/projects/gestion-boutique-pagnes/01-caisse-tablette-sombre.webp', alt: L('Caisse tactile : catalogue de pagnes par coloris et panier en cours', 'Touch checkout: wax-print catalogue by colourway with the cart in progress') },
    media: [
      { type: 'image', src: '/projects/gestion-boutique-pagnes/02-tableau-de-bord-sombre.webp', alt: L('Tableau de bord : ventes du jour, marge, alertes de stock et meilleurs pagnes', 'Dashboard: daily sales, margin, stock alerts and top-selling fabrics') },
      { type: 'image', src: '/projects/gestion-boutique-pagnes/03-stock-pagnes-coloris.webp', alt: L('Stock par pagne et coloris, en yards, avec prix, marge et statut', 'Stock by fabric and colourway in yards with price, margin and status') },
      { type: 'image', src: '/projects/gestion-boutique-pagnes/04-historique-des-ventes.webp', alt: L('Historique des ventes avec vendeur, client, moyen de paiement et statut', 'Sales history with seller, customer, payment method and status') },
      { type: 'image', src: '/projects/gestion-boutique-pagnes/05-rapports-boutique.webp', alt: L('Rapports : chiffre d’affaires, marge et répartition par moyen de paiement', 'Reports: revenue, margin and breakdown by payment method') },
    ],
    links: { github: 'https://github.com/lilprod/boutique' },
  },
  {
    slug: 'gestion-pressing-multi-agences',
    title: 'Pressing Manager — gestion multi-agences',
    category: 'web',
    year: 2026,
    status: 'in-progress',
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
  {
    slug: 'his-chu-campus',
    title: 'HIS CHU Campus+ — système d’information hospitalier',
    category: 'web',
    year: 2026,
    status: 'in-progress',
    summary: L(
      'Système d’information hospitalier complet : parcours patient de l’accueil à la caisse, portails métier, téléconsultation WebRTC et traçabilité inviolable des accès aux dossiers.',
      'Full hospital information system: patient journey from reception to cashier, role-based portals, WebRTC teleconsultation and tamper-evident tracing of record access.',
    ),
    context: L(
      'Projet pour un CHU au Togo : dématérialiser rendez-vous, admissions, consultations, ordonnances, laboratoire, pharmacie et facturation, en protégeant des données de santé consultées par de nombreux profils (médecins, infirmiers, accueil, caisse, laboratoire, pharmacie, patients).',
      'Project for a university hospital in Togo: digitize appointments, admissions, consultations, prescriptions, lab, pharmacy and billing, while protecting health data accessed by many profiles (doctors, nurses, reception, cashier, lab, pharmacy, patients).',
    ),
    role: L(
      'Architecture et développement, seul : backend .NET 8 en Clean Architecture + CQRS (MediatR), EF Core et SQL Server, 4 hubs SignalR ; frontend Angular 18 avec portails par métier et site public.',
      'Architecture and development, solo: .NET 8 backend with Clean Architecture + CQRS (MediatR), EF Core and SQL Server, 4 SignalR hubs; Angular 18 frontend with role-based portals and a public website.',
    ),
    result: L(
      'Modules métier livrés de bout en bout (rendez-vous, admissions et journal ADT, consultations structurées, ordonnances, laboratoire, pharmacie et stock, facturation, gardes, site public). Le travail se poursuit sur l’expérience des portails et le durcissement de la sécurité.',
      'Business modules delivered end to end (appointments, admissions and ADT log, structured consultations, prescriptions, lab, pharmacy and stock, billing, on-call rota, public website). Work continues on portal UX and security hardening.',
    ),
    highlights: [
      L('Journal d’audit chaîné par SHA-256 : chaque ligne scelle la précédente, intégrité vérifiable', 'SHA-256 chained audit log: each entry seals the previous one, verifiable integrity'),
      L('Lectures de dossier tracées, RBAC contextuel (un médecin ne voit que ses patients) et accès « bris de glace » motivé et supervisé', 'Record reads traced, contextual RBAC (doctors only see their own patients) and justified, supervised break-glass access'),
      L('Téléconsultation WebRTC, chat multimédia et notifications en temps réel via SignalR, avec outbox et reprises', 'WebRTC teleconsultation, multimedia chat and real-time notifications over SignalR, with outbox and retries'),
      L('Factures numérotées et immuables (corrections par avoir), clôture de caisse et export comptable', 'Numbered, immutable invoices (corrections via credit notes), cash closing and accounting export'),
      L('Ordonnances scellées par HMAC, détection de vol de refresh token et révocation des sessions', 'HMAC-sealed prescriptions, refresh-token theft detection and session revocation'),
    ],
    metrics: [
      { value: '150', label: L('handlers CQRS', 'CQRS handlers') },
      { value: '79', label: L('permissions RBAC', 'RBAC permissions') },
      { value: '27', label: L('modules d’API', 'API modules') },
    ],
    stack: ['.NET 8', 'CQRS', 'MediatR', 'EF Core', 'SQL Server', 'SignalR', 'WebRTC', 'Angular 18'],
    cover: { src: '/projects/his-chu-campus/01-site-public.webp', alt: L('Page d’accueil du site public du CHU Campus+ à Lomé, avec prise de rendez-vous et accès aux urgences', 'Public home page of the CHU Campus+ hospital website in Lomé, with appointment booking and emergency access') },
    media: [
      { type: 'image', src: '/projects/his-chu-campus/02-dossier-patient.webp', alt: L('Dossier patient côté médecin : constantes vitales, historique des mesures, antécédents et consultations', 'Doctor’s view of a patient record: vital signs, measurement history, medical history and consultations') },
      { type: 'image', src: '/projects/his-chu-campus/07-mobile.webp', alt: L('Site du CHU Campus+ en affichage mobile, avec accès direct aux urgences et aux rendez-vous', 'CHU Campus+ website on mobile, with direct access to emergencies and appointments') },
      { type: 'image', src: '/projects/his-chu-campus/04-pharmacie.webp', alt: L('File de dispensation de la pharmacie : ordonnances à délivrer et niveaux de stock', 'Pharmacy dispensing queue: prescriptions to fill and stock levels') },
      { type: 'image', src: '/projects/his-chu-campus/03-caisse.webp', alt: L('Tableau de bord de la caisse : montants à recouvrer en FCFA et factures à encaisser', 'Cashier dashboard: amounts due in FCFA and invoices awaiting payment') },
      { type: 'image', src: '/projects/his-chu-campus/05-consultation.webp', alt: L('Consultation structurée : interrogatoire, éditeur de compte rendu et signature', 'Structured consultation: patient interview, report editor and signing') },
    ],
    links: {},
    confidential: true,
  },
  {
    slug: 'fastbill-gestion-utilisateurs',
    title: 'FastBill — gestion des utilisateurs et facturation',
    category: 'web',
    year: 2026,
    status: 'in-progress',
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
    slug: 'gestion-ecole',
    title: 'Gestion d’école — SaaS multi-écoles',
    category: 'erp',
    year: 2026,
    status: 'in-progress',
    summary: L(
      'Système de gestion scolaire multi-écoles : élèves, notes, bulletins, présences, examens, finance et messagerie.',
      'Multi-school management system: students, grades, report cards, attendance, exams, finance and messaging.',
    ),
    context: L(
      'Gérer plusieurs établissements sur une même plateforme, avec séparation stricte des données par école, des rôles (super-admin, administrateur, enseignant, élève, parent) et le suivi des frais de scolarité.',
      'Run several schools on one platform, with strict per-school data separation, roles (super admin, admin, teacher, student, parent) and tuition fee tracking.',
    ),
    role: L(
      'Backend NestJS + Prisma sur PostgreSQL (scoping par schoolId, JWT à refresh rotatifs, RBAC, PDF des bulletins, Swagger) et frontend React 19 + Vite + Tailwind bilingue FR/EN.',
      'NestJS + Prisma backend on PostgreSQL (schoolId scoping, rotating-refresh JWT, RBAC, PDF report cards, Swagger) and a bilingual FR/EN React 19 + Vite + Tailwind frontend.',
    ),
    result: L(
      'Phases 1 et 1.5 livrées (bulletins, examens, plans et abonnements, parents multi-écoles, finance, rapports). Peu de tests, pas de CI et Docker Compose jamais exécuté ; quotas, PWA mobile, bibliothèque et transport restent à faire.',
      'Phases 1 and 1.5 delivered (report cards, exams, plans and subscriptions, multi-school parents, finance, reports). Few tests, no CI and Docker Compose never run; quotas, mobile PWA, library and transport remain.',
    ),
    highlights: [
      L('Isolation multi-écoles par schoolId, avec accès parent inter-écoles contrôlé', 'Multi-school isolation via schoolId, with controlled cross-school parent access'),
      L('Refresh tokens rotatifs hachés et intercepteur qui retire les secrets des réponses', 'Hashed rotating refresh tokens and an interceptor stripping secrets from responses'),
      L('Bulletin complet : coefficients, rang avec ex æquo, mentions réglables, export PDF', 'Full report card: coefficients, rank with ties, configurable mentions, PDF export'),
      L('Détection de conflits d’examens et d’emploi du temps (enseignant, salle, classe)', 'Conflict detection for exams and timetable (teacher, room, class)'),
    ],
    metrics: [
      { value: '41', label: L('modèles Prisma', 'Prisma models') },
      { value: '35', label: L('contrôleurs NestJS', 'NestJS controllers') },
    ],
    stack: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'React', 'Vite', 'Tailwind CSS', 'Zod'],
    cover: { src: '/projects/gestion-ecole/02-tableau-de-bord-ecole.webp', alt: L('Tableau de bord de l’école : effectifs, taux de présence, factures', 'School dashboard: headcount, attendance rate, invoices') },
    media: [
      { type: 'image', src: '/projects/gestion-ecole/01-liste-des-eleves.webp', alt: L('Liste des élèves avec classe, numéro et actions', 'Student list with class, ID number and actions') },
    ],
    links: { github: 'https://github.com/lilprod/school_manager' },
  },
  {
    slug: 'import-reglements-erp',
    title: 'Import de règlements vers l’ERP',
    category: 'erp',
    year: 2026,
    status: 'in-progress',
    summary: L(
      'Service web qui insère automatiquement des règlements dans Sage X3 depuis une application tierce.',
      'Web service that automatically posts payments into Sage X3 from a third-party application.',
    ),
    context: L(
      'Les règlements étaient saisis à la main, avec des retards et des erreurs de comptabilisation.',
      'Payments were keyed in manually, causing delays and posting errors.',
    ),
    role: L('Conception de l’API, développement du connecteur et de la validation des données.', 'API design, connector development and data validation.'),
    result: L(
      'Connecteur développé pour remplacer la saisie manuelle des règlements par une insertion automatique et validée dans Sage X3.',
      'Connector built to replace manual payment entry with automatic, validated posting into Sage X3.',
    ),
    stack: ['Sage X3', 'L4G', '.NET', 'SOAP'],
    cover: cover('Aperçu du connecteur de règlements', 'Payment connector preview'),
    links: {},
    confidential: true,
  },
]

import type { ExperienceItem } from '../types'
import { L } from './l'

export const experience: ExperienceItem[] = [
  {
    id: 'moov',
    period: L('Juillet 2021 — aujourd’hui', 'July 2021 — present'),
    title: L('Développeur Full-Stack & Responsable Application ERP', 'Full-Stack Developer & ERP Application Manager'),
    org: 'Moov Africa Togo',
    place: 'Lomé',
    points: [
      L(
        'Développement de fonctionnalités de bout en bout, de l’analyse du besoin à la mise en production, sur des applications métiers utilisées quotidiennement.',
        'End-to-end feature development, from requirements to production, on business applications used daily.',
      ),
      L(
        'Conception d’API REST/SOAP pour interfacer des systèmes tiers avec Sage X3 (ex. webservice de règlements Mobile Money).',
        'Design of REST/SOAP APIs connecting third-party systems to Sage X3 (e.g. a Mobile Money payments web service).',
      ),
      L(
        'Module de gestion des utilisateurs, rôles et permissions en .NET 8 + Angular pour un ERP de facturation télécom.',
        'User, role and permission management module in .NET 8 + Angular for a telecom billing ERP.',
      ),
      L(
        'Fiabilisation de scripts de facturation traitant des milliers d’abonnés postpayés ; correctifs durables sur des applications en production.',
        'Hardening of billing scripts handling thousands of postpaid subscribers; lasting fixes on production applications.',
      ),
      L(
        'Flux ETL (Talend) et tableaux de bord KPI (Power BI) pour le pilotage décisionnel.',
        'ETL flows (Talend) and KPI dashboards (Power BI) for decision-making.',
      ),
      L(
        'Consultation fonctionnelle Sage X3 (Achats, Commercial, Comptabilité & Finance, Immobilisations), Sage Paie et XRT Trésorerie, support niveaux 1 à 3.',
        'Sage X3 functional consulting (Purchasing, Sales, Accounting & Finance, Fixed assets), Sage Payroll and XRT Treasury, L1–L3 support.',
      ),
    ],
  },
  {
    id: 'spark',
    period: L('Avril 2018 — juin 2021', 'April 2018 — June 2021'),
    title: L('Ingénieur Développeur Web & API Full-Stack', 'Full-Stack Web & API Engineer'),
    org: 'Spark Corporation',
    place: 'Lomé',
    points: [
      L(
        'Applications web et API REST sécurisées en PHP/Laravel (API de gestion pour pressing en ligne, plateforme de mise en relation B2B/B2C).',
        'Web applications and secure REST APIs in PHP/Laravel (online laundry management API, B2B/B2C matchmaking platform).',
      ),
      L('Sites institutionnels WordPress pour des clients variés.', 'WordPress corporate websites for a range of clients.'),
      L(
        'Intégration de passerelles de paiement : Stripe, PayPal, T-Money, Flooz.',
        'Payment gateway integration: Stripe, PayPal, T-Money, Flooz.',
      ),
      L(
        'Conception UML, Agile/Scrum, versioning et revue de code sous Git.',
        'UML design, Agile/Scrum, Git versioning and code review.',
      ),
    ],
  },
  {
    id: 'utbm',
    period: L('2017 — 2019', '2017 — 2019'),
    title: L('Master en Génie Logiciel / Informatique', 'Master’s degree in Software Engineering / Computer Science'),
    org: 'Université de Technologie de Belfort-Montbéliard (UTBM)',
    place: 'Belfort-Montbéliard',
    points: [],
  },
  {
    id: 'iai',
    period: L('2012 — 2015', '2012 — 2015'),
    title: L('Cycle d’Ingénieurs de Travaux (Licence Analyse & Programmation)', 'Engineering cycle (Bachelor in Analysis & Programming)'),
    org: 'Institut Africain d’Informatique (IAI-Togo)',
    points: [],
  },
]

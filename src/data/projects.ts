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
    slug: 'plateforme-teleconsultation',
    title: 'Plateforme de gestion hospitalière et de téléconsultation',
    category: 'web',
    year: 2024,
    summary: L(
      'Application web pour gérer les dossiers patients et les consultations à distance.',
      'Web application to manage patient records and remote consultations.',
    ),
    context: L('À compléter : établissement, besoin, contraintes.', 'To fill in: facility, need, constraints.'),
    role: L('À compléter : périmètre et responsabilités.', 'To fill in: scope and responsibilities.'),
    result: L('À compléter : résultat mesurable.', 'To fill in: measurable outcome.'),
    stack: ['Angular', '.NET', 'SQL Server'],
    cover: cover('Aperçu de la plateforme de téléconsultation', 'Teleconsultation platform preview'),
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
]

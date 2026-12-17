import { L } from './l'

// ⚠️ Contenu d'exemple : à remplacer par le vôtre.
export const profile = {
  name: 'Prodige Kossi KOSSIGAN',
  title: L(
    'Développeur logiciel & consultant fonctionnel Sage X3 Finance',
    'Software engineer & Sage X3 Finance functional consultant',
  ),
  tagline: L(
    'Des intégrations fiables entre l’ERP, la comptabilité et le web.',
    'Reliable integrations between ERP, accounting and the web.',
  ),
  bio: [
    L(
      'Je suis développeur logiciel chez Moov Africa Togo depuis juillet 2021, à Lomé. Je conçois des applications web et des intégrations d’API, de la conception à la mise en production.',
      'I have been a software engineer at Moov Africa Togo since July 2021, based in Lomé. I build web applications and API integrations, from design to production.',
    ),
    L(
      'J’interviens aussi comme consultant fonctionnel Sage X3 (Achats, Commercial, Comptabilité et Finance, Immobilisations) et je développe en L4G pour adapter l’ERP aux besoins réels des équipes finance.',
      'I also work as a Sage X3 functional consultant (Purchasing, Sales, Accounting & Finance, Fixed assets) and write L4G to fit the ERP to what finance teams actually need.',
    ),
    L(
      'J’ai également participé à des plateformes de gestion hospitalière et de téléconsultation.',
      'I have also worked on hospital management and teleconsultation platforms.',
    ),
  ],
  location: 'Lomé, Togo',
  email: 'kkossigan93@gmail.com',
  /** Numéro WhatsApp au format international, sans + ni espaces (lien wa.me) */
  whatsapp: '22899990218',
  cvUrl: L('/cv.pdf', '/cv-en.pdf'),
  siteUrl: 'https://prodige-kossigan.netlify.app',
  socials: {
    github: 'https://github.com/lilprod',
    linkedin: 'https://www.linkedin.com/in/prodige-kossigan-693505161',
  },
}

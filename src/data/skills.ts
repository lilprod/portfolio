import type { SkillGroup } from '../types'
import { L } from './l'

export const skillGroups: SkillGroup[] = [
  {
    label: L('ERP & finance', 'ERP & finance'),
    items: ['Sage X3', 'L4G', 'Achats', 'Commercial', 'Comptabilité & Finance', 'Immobilisations', 'Sage Paie', 'XRT Trésorerie'],
  },
  {
    label: L('Back-end & intégration', 'Back-end & integration'),
    items: ['C# / .NET', 'Node.js', 'PHP', 'Laravel', 'Symfony', 'REST', 'SOAP', 'XML / JSON'],
  },
  {
    label: L('Front-end', 'Front-end'),
    items: ['TypeScript', 'JavaScript', 'Angular', 'Vue', 'React', 'HTML / CSS', 'Tailwind CSS', 'WordPress'],
  },
  {
    label: L('Données & BI', 'Data & BI'),
    items: ['MSSQL Server', 'MySQL', 'PostgreSQL', 'Oracle', 'Talend (ETL)', 'Power BI'],
  },
  {
    label: L('Pratiques', 'Practices'),
    items: ['Git', 'Agile / Scrum', 'Tests automatisés', 'Revue de code', 'UML', 'DevOps'],
  },
]

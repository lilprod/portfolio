export type Lang = 'fr' | 'en'
export type Localized = Record<Lang, string>
export type Category = 'web' | 'erp' | 'api' | 'mobile' | 'ai'

export interface MediaItem {
  type: 'image' | 'video'
  src: string
  alt: Localized
  poster?: string
}

export interface Project {
  slug: string
  title: Localized
  category: Category
  year: number
  summary: Localized
  context: Localized
  role: Localized
  result: Localized
  stack: string[]
  cover: { src: string; alt: Localized }
  media?: MediaItem[]
  links: { github?: string; demo?: string }
  /** Projet sous NDA : pas de code ni de démo publics */
  confidential?: boolean
  /** État du projet, affiché sur la carte et la page détail */
  status?: ProjectStatus
  /** Points clés (puces) affichés sur la page détail */
  highlights?: Localized[]
  /** Chiffres clés : { value: '3', label: L('hubs temps réel', 'real-time hubs') } */
  metrics?: { value: string; label: Localized }[]
  /** Mis en avant : carte en double largeur */
  featured?: boolean
  /** Couleur de motif de la couverture générée (hex), remplace la teinte de catégorie */
  accent?: string
}

export type ProjectStatus = 'live' | 'in-progress' | 'done'

export interface ExperienceItem {
  id: string
  period: Localized
  title: Localized
  org: string
  place?: string
  points: Localized[]
}

export interface SkillGroup {
  label: Localized
  items: string[]
}

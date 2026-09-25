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
  title: string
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
}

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

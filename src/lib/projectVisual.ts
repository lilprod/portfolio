import type { Category, Project } from '../types'

/**
 * Palettes des « planches » de projet (fond des captures ou couverture générée).
 * Neutres nets + orange lumineux ; identiques dans les deux thèmes, comme un objet posé sur la page.
 * `line` trace les connecteurs de la couverture générée, `tone` choisit la trame de points.
 */
export const coverPalettes: Record<Category, { bg: string; fg: string; line: string; packet: string; tone: 'dark' | 'light' }> = {
  erp: { bg: '#1c1c1b', fg: '#ffad66', line: '#5c5a57', packet: '#ff9a3d', tone: 'dark' },
  web: { bg: '#ececea', fg: '#1c1c1b', line: '#b4b3af', packet: '#f07a1f', tone: 'light' },
  api: { bg: '#2a2826', fg: '#ffad66', line: '#6b6864', packet: '#ff9a3d', tone: 'dark' },
  mobile: { bg: '#ffe9d4', fg: '#1c1c1b', line: '#e0a575', packet: '#f07a1f', tone: 'light' },
  ai: { bg: '#ffd2a6', fg: '#1c1c1b', line: '#d9792c', packet: '#ffffff', tone: 'light' },
}

/** Hachage FNV-1a : stable, pour que chaque slug garde son motif */
export function hash(input: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

export function paletteFor(project: Project) {
  const base = coverPalettes[project.category] ?? coverPalettes.web
  return project.accent ? { ...base, fg: project.accent } : base
}

/** Une vraie image a remplacé le placeholder ? */
export function hasRealCover(project: Project): boolean {
  return !!project.cover.src && !/placeholder\.svg$/.test(project.cover.src)
}

/** Captures réelles du projet : la couverture d'abord, puis les images de la galerie (sans doublon) */
export function screenshotsOf(project: Project): { src: string; alt: Project['cover']['alt'] }[] {
  const list: { src: string; alt: Project['cover']['alt'] }[] = []
  if (hasRealCover(project)) list.push({ src: project.cover.src, alt: project.cover.alt })
  for (const m of project.media ?? []) {
    if (m.type === 'image' && !list.some((x) => x.src === m.src)) list.push({ src: m.src, alt: m.alt })
  }
  return list
}

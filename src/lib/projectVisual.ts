import type { Category, Project } from '../types'

/**
 * Palettes des « planches » de projet (fond des captures ou couverture générée).
 * Elles restent identiques dans les deux thèmes, comme une affiche imprimée.
 */
export const coverPalettes: Record<Category, { bg: string; fg: string; cast: string }> = {
  erp: { bg: '#10291e', fg: '#ffc93c', cast: '#d9481f' },
  web: { bg: '#d9481f', fg: '#fff3cc', cast: '#7a240a' },
  api: { bg: '#0f5e5a', fg: '#ffe79a', cast: '#06302d' },
  mobile: { bg: '#f2728c', fg: '#10291e', cast: '#a3243f' },
  ai: { bg: '#ffc93c', fg: '#10291e', cast: '#d9481f' },
}

/** Motifs inspirés des façades de Lomé : claustras, persiennes, losanges, lever de soleil */
export type Pattern = 'claustra' | 'louvers' | 'diamonds' | 'sunrise'
const patterns: Pattern[] = ['claustra', 'louvers', 'diamonds', 'sunrise']

/** Hachage FNV-1a : stable, pour que chaque slug garde son motif */
export function hash(input: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

export function patternFor(slug: string): Pattern {
  return patterns[hash(slug) % patterns.length]
}

/** Initiales du titre : deux premiers mots porteurs (« HIS CHU Campus+ » → HC) */
export function monogram(title: string): string {
  const words = title
    .split(/[\s—–\-:,/]+/)
    .map((w) => w.replace(/[^\p{L}\p{N}]/gu, ''))
    .filter((w) => w.length > 1 && !/^(de|des|du|la|le|les|et|of|the|and|for|vers|avec)$/i.test(w))
  const letters = words.slice(0, 2).map((w) => w[0]!.toUpperCase())
  return letters.join('') || title.slice(0, 2).toUpperCase()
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

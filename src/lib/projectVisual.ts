import type { Category, Project } from '../types'

/** Palettes des couvertures générées : elles restent sombres dans les deux thèmes */
export const coverPalettes: Record<Category, { bg: string; deep: string; fg: string }> = {
  erp: { bg: '#1b1e52', deep: '#11133a', fg: '#ffb547' },
  web: { bg: '#0f3433', deep: '#0a2322', fg: '#7fe0c4' },
  api: { bg: '#34163f', deep: '#230d2b', fg: '#f6a6d6' },
  mobile: { bg: '#3a2210', deep: '#26150a', fg: '#ffb27a' },
  ai: { bg: '#0f2747', deep: '#091a31', fg: '#9ccbff' },
}

export type Pattern = 'ledger' | 'weave' | 'arcs' | 'dots'
const patterns: Pattern[] = ['ledger', 'weave', 'arcs', 'dots']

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

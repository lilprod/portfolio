import sizes from 'virtual:image-sizes'

/** Dimensions connues d'une image de public/projects, pour les attributs width/height */
export function sizeOf(src: string): { width: number; height: number } | undefined {
  const s = sizes[src]
  return s ? { width: s[0], height: s[1] } : undefined
}

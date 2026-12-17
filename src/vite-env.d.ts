/// <reference types="vite/client" />

declare module 'virtual:image-sizes' {
  /** Dimensions [largeur, hauteur] des captures de public/projects, par chemin public */
  const sizes: Record<string, [number, number]>
  export default sizes
}

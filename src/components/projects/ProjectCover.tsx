import type { Project } from '../../types'
import { useI18n } from '../../i18n'
import { hasRealCover, hash, monogram, paletteFor, patternFor } from '../../lib/projectVisual'

interface Props {
  project: Project
  className?: string
  /** Taille du monogramme (fraction de la hauteur) */
  scale?: number
  eager?: boolean
  /** Force la couverture générée, même si une vraie image existe */
  generated?: boolean
}

const W = 800
const H = 500
/** Couches de l'extrusion du monogramme (même principe que le nom du hero) */
const LAYERS = 22

/**
 * Couverture d'un projet. Sans capture réelle, on génère une affiche SVG :
 * aplat de catégorie, motif de façade tiré du slug, initiales du titre qui portent leur ombre.
 */
export function ProjectCover({ project, className = '', scale = 1, eager = false, generated = false }: Props) {
  const { l } = useI18n()

  if (!generated && hasRealCover(project)) {
    return (
      <img
        src={project.cover.src}
        alt={l(project.cover.alt)}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover object-top ${className}`}
      />
    )
  }

  const { bg, fg, cast } = paletteFor(project)
  const pattern = patternFor(project.slug)
  const h = hash(project.slug)
  const mono = monogram(project.title)
  const size = 380 * scale
  // Ombre vers le bas, à gauche ou à droite selon le slug (deux projets voisins ne se ressemblent pas)
  const dir = h % 2 === 0 ? 1 : -1
  const step = size * 0.0055

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={l(project.cover.alt)}
      className={`block h-full w-full ${className}`}
    >
      <rect width={W} height={H} fill={bg} />
      <Pattern kind={pattern} seed={h} fg={fg} />
      <g
        style={{
          fontFamily: 'var(--font-sans)',
          fontWeight: 800,
          fontStretch: '75%',
          fontSize: size,
          letterSpacing: '-0.03em',
        }}
        textAnchor="middle"
      >
        {Array.from({ length: LAYERS }, (_, i) => {
          const k = LAYERS - i
          return (
            <text key={k} x={W / 2 + dir * k * step * 0.7} y={H / 2 + size * 0.36 + k * step} fill={cast}>
              {mono}
            </text>
          )
        })}
        <text x={W / 2} y={H / 2 + size * 0.36} fill={fg}>
          {mono}
        </text>
      </g>
    </svg>
  )
}

function Pattern({ kind, seed, fg }: { kind: string; seed: number; fg: string }) {
  switch (kind) {
    case 'claustra': {
      // Bloc de claustra : cercle inscrit dans un carré, en trame
      const cells = []
      for (let y = 0; y < H; y += 64) for (let x = (seed % 64) - 64; x < W; x += 64) cells.push([x, y])
      return (
        <g fill="none" stroke={fg} strokeOpacity="0.2" strokeWidth="2">
          {cells.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <rect x={x} y={y} width="64" height="64" />
              <circle cx={x + 32} cy={y + 32} r="24" />
            </g>
          ))}
        </g>
      )
    }
    case 'louvers': {
      // Persiennes : lames horizontales, une bande plus claire tirée du slug
      const rows = Array.from({ length: Math.ceil(H / 22) }, (_, i) => i * 22)
      const lit = 4 + (seed % 10)
      return (
        <g fill={fg}>
          {rows.map((y, i) => (
            <rect key={y} x="0" y={y} width={W} height="9" opacity={i >= lit && i < lit + 4 ? 0.3 : 0.1} />
          ))}
        </g>
      )
    }
    case 'diamonds': {
      // Claustra en losanges
      const pts = []
      for (let y = -40; y < H + 40; y += 56) for (let x = -40; x < W + 40; x += 56) pts.push([x + ((y / 56) % 2 ? 28 : 0), y])
      return (
        <g fill="none" stroke={fg} strokeOpacity="0.22" strokeWidth="2">
          {pts.map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x} ${y - 24}L${x + 24} ${y}L${x} ${y + 24}L${x - 24} ${y}Z`} />
          ))}
        </g>
      )
    }
    default: {
      // Lever de soleil : demi-cercles concentriques posés sur l'horizon
      const cx = 160 + (seed % 480)
      return (
        <g fill="none" stroke={fg} strokeWidth="10">
          {Array.from({ length: 12 }, (_, i) => (
            <circle key={i} cx={cx} cy={H} r={50 + i * 46} strokeOpacity={0.24 - i * 0.015} />
          ))}
        </g>
      )
    }
  }
}

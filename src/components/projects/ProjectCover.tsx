import { useId } from 'react'
import type { Project } from '../../types'
import { useI18n } from '../../i18n'
import { hasRealCover, hash, monogram, paletteFor, patternFor } from '../../lib/projectVisual'

interface Props {
  project: Project
  className?: string
  /** Taille du monogramme (fraction de la hauteur) */
  scale?: number
  eager?: boolean
}

const W = 800
const H = 500

/**
 * Couverture d'un projet. Tant que la couverture est placeholder.svg, on génère
 * une « lettrine » SVG : teinte de catégorie, motif tiré du slug, initiales du titre.
 */
export function ProjectCover({ project, className = '', scale = 1, eager = false }: Props) {
  const { l } = useI18n()
  const uid = useId().replace(/:/g, '')

  if (hasRealCover(project)) {
    return (
      <img
        src={project.cover.src}
        alt={l(project.cover.alt)}
        width={1280}
        height={800}
        loading={eager ? 'eager' : 'lazy'}
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }

  const { bg, deep, fg } = paletteFor(project)
  const pattern = patternFor(project.slug)
  const h = hash(project.slug)
  const mono = monogram(project.title)

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMaxYMax slice"
      role="img"
      aria-label={l(project.cover.alt)}
      className={`block h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={bg} />
          <stop offset="1" stopColor={deep} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#g${uid})`} />
      <Pattern kind={pattern} seed={h} fg={fg} />
      <text
        x={W - 36}
        y={H + 40 * scale}
        textAnchor="end"
        fill={fg}
        style={{
          fontFamily: 'var(--font-sans)',
          fontWeight: 800,
          fontStretch: '62%',
          fontSize: 440 * scale,
          letterSpacing: '-0.03em',
        }}
      >
        {mono}
      </text>
    </svg>
  )
}

function Pattern({ kind, seed, fg }: { kind: string; seed: number; fg: string }) {
  switch (kind) {
    case 'ledger': {
      // Réglure de grand livre, une ligne surlignée
      const rows = Array.from({ length: Math.ceil(H / 32) }, (_, i) => i * 32 + 16)
      const mark = rows[2 + (seed % 6)]
      return (
        <g>
          <rect x="0" y={mark - 16} width={W} height="32" fill={fg} opacity="0.14" />
          <g stroke={fg} strokeOpacity="0.22" strokeWidth="1">
            {rows.map((y) => (
              <path key={y} d={`M0 ${y}H${W}`} />
            ))}
          </g>
          <g stroke={fg} strokeOpacity="0.4" strokeWidth="1.5">
            <path d={`M96 0V${H}M104 0V${H}M${W - 200} 0V${H}M${W - 100} 0V${H}`} />
          </g>
        </g>
      )
    }
    case 'weave': {
      // Tissage en bandes (pagne) : largeurs et intensités tirées du slug
      const strips: { x: number; w: number; o: number }[] = []
      let x = 0
      let s = seed
      while (x < W) {
        s = (Math.imul(s, 1103515245) + 12345) >>> 0
        const w = 18 + (s % 5) * 14
        strips.push({ x, w, o: [0.04, 0.08, 0.13, 0.2][(s >>> 8) % 4] })
        x += w
      }
      return (
        <g>
          {strips.map((st) => (
            <rect key={st.x} x={st.x} y="0" width={st.w - 3} height={H} fill={fg} opacity={st.o} />
          ))}
          <g fill={fg} opacity="0.18">
            <rect x="0" y="120" width={W} height="10" />
            <rect x="0" y="140" width={W} height="4" />
            <rect x="0" y="330" width={W} height="4" />
          </g>
        </g>
      )
    }
    case 'arcs': {
      // Arcs concentriques depuis un coin
      const corners = [
        [0, 0],
        [W, 0],
        [0, H],
      ] as const
      const [cx, cy] = corners[seed % corners.length]
      return (
        <g fill="none" stroke={fg} strokeOpacity="0.28" strokeWidth="1.5">
          {Array.from({ length: 22 }, (_, i) => (
            <circle key={i} cx={cx} cy={cy} r={40 + i * 34} strokeOpacity={i % 4 === 0 ? 0.5 : 0.22} />
          ))}
        </g>
      )
    }
    default: {
      // Trame de points coupée d'une diagonale
      const dots = []
      for (let y = 20; y < H; y += 26) for (let x = 20; x < W; x += 26) dots.push([x, y])
      return (
        <g>
          <g fill={fg} opacity="0.3">
            {dots.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />
            ))}
          </g>
          <path d={`M${-100 + (seed % 200)} ${H}L${300 + (seed % 200)} 0h70L${-30 + (seed % 200)} ${H}z`} fill={fg} opacity="0.16" />
        </g>
      )
    }
  }
}

import type { Project } from '../../types'
import { useI18n } from '../../i18n'
import { flowOf } from '../../lib/architecture'
import { hasRealCover, hash, paletteFor } from '../../lib/projectVisual'
import { sizeOf } from '../../lib/imageSize'

interface Props {
  project: Project
  className?: string
  /** Échelle du schéma */
  scale?: number
  eager?: boolean
  /** Force la couverture générée, même si une vraie image existe */
  generated?: boolean
}

const W = 800
const H = 500
const NW = 204
const NH = 54
const GAP = 18

/**
 * Couverture d'un projet. Sans capture réelle, on dessine son architecture :
 * les étages client → API → données tirés de sa pile technique, reliés par des bus,
 * avec un paquet lumineux figé en transit (position tirée du slug).
 */
export function ProjectCover({ project, className = '', scale = 1, eager = false, generated = false }: Props) {
  const { l } = useI18n()

  if (!generated && hasRealCover(project)) {
    return (
      <img
        src={project.cover.src}
        alt={l(project.cover.alt)}
        {...sizeOf(project.cover.src)}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover object-top ${className}`}
      />
    )
  }

  const { bg, fg, line, packet, tone } = paletteFor(project)
  const flow = flowOf(project.stack)
  const h = hash(project.slug)
  const cols = flow.length
  const span = Math.min(540, (cols - 1) * 270)
  const colX = (i: number) => (cols === 1 ? W / 2 : W / 2 - span / 2 + (span / (cols - 1)) * i)
  const tiers = flow.map((tier, i) => {
    const items = tier.items.slice(0, 3)
    const total = items.length * NH + (items.length - 1) * GAP
    const top = H / 2 - total / 2
    return { x: colX(i), items: items.map((label, k) => ({ label, y: top + k * (NH + GAP) + NH / 2 })) }
  })
  const dot = tone === 'dark' ? 'rgb(255 255 255 / 0.12)' : 'rgb(28 28 27 / 0.12)'
  const nodeFill = tone === 'dark' ? 'rgb(255 255 255 / 0.04)' : 'rgb(255 255 255 / 0.55)'
  const id = `c-${project.slug}`
  // Un paquet par liaison, à une position stable
  const packets = tiers.slice(0, -1).map((tier, i) => {
    const next = tiers[i + 1]!
    const a = tier.items[h % tier.items.length]!
    const b = next.items[(h >> 3) % next.items.length]!
    const mid = (tier.x + NW / 2 + next.x - NW / 2) / 2
    const t = 0.35 + ((h >> (i * 4)) % 30) / 100
    return { x: mid, y: a.y + (b.y - a.y) * t }
  })

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={l(project.cover.alt)}
      className={`block h-full w-full ${className}`}
    >
      <defs>
        <pattern id={`${id}-dots`} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill={dot} />
        </pattern>
        <radialGradient id={`${id}-light`} cx="50%" cy="0%" r="80%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={tone === 'dark' ? 0.08 : 0.3} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" stopColor={packet} stopOpacity="0.95" />
          <stop offset="40%" stopColor={packet} stopOpacity="0.3" />
          <stop offset="100%" stopColor={packet} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={bg} />
      <rect width={W} height={H} fill={`url(#${id}-dots)`} />
      <rect width={W} height={H} fill={`url(#${id}-light)`} />
      <g transform={`translate(${W / 2} ${H / 2}) scale(${scale}) translate(${-W / 2} ${-H / 2})`}>
        {/* Bus entre étages */}
        {tiers.slice(0, -1).map((tier, i) => {
          const next = tiers[i + 1]!
          const x1 = tier.x + NW / 2
          const x2 = next.x - NW / 2
          const mid = (x1 + x2) / 2
          const ys = [...tier.items.map((n) => n.y), ...next.items.map((n) => n.y)]
          return (
            <g key={i} stroke={line} strokeWidth={1.5} fill="none">
              {tier.items.map((n) => (
                <path key={`a${n.label}`} d={`M${x1} ${n.y}H${mid}`} />
              ))}
              <path d={`M${mid} ${Math.min(...ys)}V${Math.max(...ys)}`} />
              {next.items.map((n) => (
                <path key={`b${n.label}`} d={`M${mid} ${n.y}H${x2}`} />
              ))}
            </g>
          )
        })}
        {tiers.map((tier) =>
          tier.items.map((n) => (
            <g key={`${tier.x}-${n.label}`}>
              <rect x={tier.x - NW / 2} y={n.y - NH / 2} width={NW} height={NH} rx={10} fill={nodeFill} stroke={line} strokeWidth={1.5} />
              <circle cx={tier.x - NW / 2 + 18} cy={n.y} r={3.5} fill={fg} />
              <text
                x={tier.x - NW / 2 + 34}
                y={n.y + 6.5}
                fill={fg}
                style={{ fontFamily: 'var(--font-mono)', fontSize: 19, letterSpacing: '-0.01em' }}
              >
                {n.label.length > 14 ? `${n.label.slice(0, 13)}…` : n.label}
              </text>
            </g>
          )),
        )}
        {packets.map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <circle r={26} fill={`url(#${id}-glow)`} />
            <circle r={4} fill={packet} />
          </g>
        ))}
      </g>
      {/* Pas de schéma possible (pile vide) : le nom du projet suffit */}
      {cols === 0 && (
        <text x={W / 2} y={H / 2} textAnchor="middle" fill={fg} style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 56 }}>
          {l(project.title)}
        </text>
      )}
    </svg>
  )
}

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../../data/profile'
import { useI18n } from '../../i18n'
import { useLomeTime } from '../../lib/clock'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { ArrowDownIcon } from '../ui/icons'
import { calls, clients, services, storeOf, stores, type Call, type NodeId, type TopologyNode } from './topology'

/* ——— Géométrie : on mesure la mise en page CSS, puis on trace des connecteurs orthogonaux ——— */

interface Pt {
  x: number
  y: number
}
interface Edge {
  id: string
  d: string
  /** Segment caché derrière le nom */
  through?: boolean
}
interface Geometry {
  w: number
  h: number
  edges: Edge[]
  name: { x: number; y: number; w: number; h: number }
}

/** Polyligne aux angles arrondis (rayon borné par la longueur des segments) */
function rounded(points: Pt[], r = 14): string {
  const pts = points.filter((p, i) => i === 0 || Math.hypot(p.x - points[i - 1]!.x, p.y - points[i - 1]!.y) > 0.5)
  const f = (n: number) => n.toFixed(1)
  let d = `M${f(pts[0]!.x)} ${f(pts[0]!.y)}`
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[i - 1]!
    const c = pts[i]!
    const b = pts[i + 1]!
    const l1 = Math.hypot(c.x - a.x, c.y - a.y)
    const l2 = Math.hypot(b.x - c.x, b.y - c.y)
    const rr = Math.min(r, l1 / 2, l2 / 2)
    const p1 = { x: c.x - ((c.x - a.x) / l1) * rr, y: c.y - ((c.y - a.y) / l1) * rr }
    const p2 = { x: c.x + ((b.x - c.x) / l2) * rr, y: c.y + ((b.y - c.y) / l2) * rr }
    d += ` L${f(p1.x)} ${f(p1.y)} Q${f(c.x)} ${f(c.y)} ${f(p2.x)} ${f(p2.y)}`
  }
  const last = pts[pts.length - 1]!
  return `${d} L${f(last.x)} ${f(last.y)}`
}

/** Connecteur orthogonal : horizontal (bus vertical au milieu) ou vertical (bus horizontal) */
function orth(a: Pt, b: Pt, horizontal: boolean, trunk: number): string {
  return horizontal
    ? rounded([a, { x: trunk, y: a.y }, { x: trunk, y: b.y }, b])
    : rounded([a, { x: a.x, y: trunk }, { x: b.x, y: trunk }, b])
}

function boxOf(el: Element, root: DOMRect) {
  const r = el.getBoundingClientRect()
  return { x: r.left - root.left, y: r.top - root.top, w: r.width, h: r.height, r: r.right - root.left, b: r.bottom - root.top }
}

function measure(root: HTMLElement): Geometry | null {
  const rootBox = root.getBoundingClientRect()
  const lines = Array.from(root.querySelectorAll('[data-name-line]'))
  if (lines.length === 0) return null
  const boxes = lines.map((l) => boxOf(l, rootBox))
  const nx = Math.min(...boxes.map((b) => b.x))
  const ny = Math.min(...boxes.map((b) => b.y))
  const nr = Math.max(...boxes.map((b) => b.r))
  const nb = Math.max(...boxes.map((b) => b.b))
  const horizontal = root.dataset.mode === 'row'
  const node = (id: string) => {
    const el = root.querySelector<HTMLElement>(`[data-node="${id}"]`)
    return el && el.offsetParent !== null ? boxOf(el, rootBox) : null
  }
  const edges: Edge[] = []
  const cy = ny + (nb - ny) * 0.5
  const cx = nx + (nr - nx) * 0.5
  const entry: Pt = horizontal ? { x: nx - 6, y: cy } : { x: cx, y: ny - 4 }
  const exit: Pt = horizontal ? { x: nr + 6, y: cy } : { x: cx, y: nb + 4 }

  for (const c of clients) {
    const b = node(c.id)
    if (!b) continue
    const a: Pt = horizontal ? { x: b.r, y: b.y + b.h / 2 } : { x: b.x + b.w / 2, y: b.b }
    const trunk = horizontal ? a.x + (entry.x - a.x) * 0.55 : a.y + (entry.y - a.y) * 0.5
    edges.push({ id: `in-${c.id}`, d: orth(a, entry, horizontal, trunk) })
  }
  edges.push({ id: 'through', d: rounded([entry, exit]), through: true })
  for (const s of services) {
    const b = node(s.id)
    if (!b) continue
    const z: Pt = horizontal ? { x: b.x, y: b.y + b.h / 2 } : { x: b.x + b.w / 2, y: b.y }
    const trunk = horizontal ? exit.x + (z.x - exit.x) * 0.45 : exit.y + (z.y - exit.y) * 0.5
    edges.push({ id: `out-${s.id}`, d: orth(exit, z, horizontal, trunk) })
    const st = node(storeOf[s.id]!)
    if (st && horizontal) {
      const a: Pt = { x: b.r, y: b.y + b.h / 2 }
      const z2: Pt = { x: st.x, y: st.y + st.h / 2 }
      edges.push({ id: `store-${s.id}`, d: orth(a, z2, true, a.x + (z2.x - a.x) / 2) })
    }
  }
  return { w: rootBox.width, h: rootBox.height, edges, name: { x: nx, y: ny, w: nr - nx, h: nb - ny } }
}

/* ——— Le trafic : impulsions de lumière qui suivent les connecteurs (DOM impératif, pas de rendu React par image) ——— */

interface LogEntry {
  key: number
  call: Call
  ms: number
}

const POOL = 5
const TAIL = 90

function Node({ node, compact, onEnter }: { node: TopologyNode; compact?: boolean; onEnter: (id: NodeId) => void }) {
  return (
    <div
      data-node={node.id}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onEnter(node.id)}
      onClick={() => onEnter(node.id)}
      className={`topo-node relative z-10 rounded-[10px] border bg-bg transition-[border-color,box-shadow] duration-300 ${
        node.external ? 'border-dashed border-line-strong' : 'border-line'
      } ${compact ? 'px-1.5 py-2' : 'px-3 py-2.5'}`}
    >
      <p className={`flex items-center gap-2 font-mono leading-none text-ink ${compact ? 'justify-center text-[0.6875rem]' : 'text-[0.75rem]'}`}>
        <span aria-hidden="true" className={`topo-dot size-1.5 shrink-0 rounded-full bg-line-strong transition-colors duration-300 ${compact ? 'max-[420px]:hidden' : ''}`} />
        <span className="truncate">{node.label}</span>
      </p>
      {!compact && <p className="mt-1.5 truncate pl-3.5 text-[0.75rem] leading-none text-muted">{node.sub}</p>}
    </div>
  )
}

export function Hero() {
  const { t, l, lang } = useI18n()
  const reduce = !!useReducedMotion()
  const time = useLomeTime(lang)
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const haloRef = useRef<HTMLDivElement>(null)
  const [geom, setGeom] = useState<Geometry | null>(null)
  const [row, setRow] = useState(true)
  const [log, setLog] = useState<LogEntry[]>(() =>
    calls.slice(0, 3).map((call, i) => ({ key: -i - 1, call, ms: [38, 84, 112][i]! })),
  )
  const [focus, setFocus] = useState<NodeId | null>(null)
  const [finePointer, setFinePointer] = useState(false)
  const spawnRef = useRef<(id?: NodeId) => void>(() => {})

  // Disposition : en ligne dès 1024 px (clients | nom | services | dépendances), en colonne en dessous
  useLayoutEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setRow(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    setFinePointer(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const update = () => setGeom(measure(stage))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(stage)
    void document.fonts?.ready.then(update)
    return () => ro.disconnect()
  }, [row])

  // Le moteur de trafic
  useEffect(() => {
    const svg = svgRef.current
    const section = sectionRef.current
    if (reduce || !geom || !svg || !section) return

    const lengths = new Map<string, number>()
    const edgeD = new Map<string, string>()
    for (const e of geom.edges) {
      const el = svg.querySelector<SVGPathElement>(`[data-edge="${e.id}"]`)
      if (!el) continue
      lengths.set(e.id, el.getTotalLength())
      edgeD.set(e.id, e.d)
    }
    const slots = Array.from(svg.querySelectorAll<SVGGElement>('[data-pulse]')).map((g) => ({
      g,
      comet: g.querySelector<SVGPathElement>('[data-comet]')!,
      head: g.querySelector<SVGGElement>('[data-head]')!,
      busy: false,
    }))
    const maxLive = row ? 4 : 2
    const stage = stageRef.current!

    interface Pulse {
      slot: (typeof slots)[number]
      hops: string[]
      arrive: (string | null)[]
      hop: number
      d: number
      speed: number
      call: Call
      started: number
    }
    let live: Pulse[] = []
    let raf = 0
    let last = 0
    let nextSpawn = 0
    let running = false
    let counter = 0

    const flash = (id: string | null) => {
      if (!id) return
      const el = id === 'name' ? haloRef.current : stage.querySelector<HTMLElement>(`[data-node="${id}"]`)
      if (!el) return
      el.dataset.hit = ''
      window.setTimeout(() => delete el.dataset.hit, 520)
    }

    const setHop = (p: Pulse) => {
      const id = p.hops[p.hop]!
      p.slot.comet.setAttribute('d', edgeD.get(id)!)
      const len = lengths.get(id)!
      p.slot.comet.style.strokeDasharray = `${TAIL} ${len + TAIL * 2}`
    }

    const spawn = (call: Call) => {
      const slot = slots.find((s) => !s.busy)
      if (!slot || live.length >= maxLive + 1) return
      const store = storeOf[call.to]!
      const hops = [`in-${call.from}`, 'through', `out-${call.to}`]
      const arrive: (string | null)[] = [null, 'name', call.to]
      if (lengths.has(`store-${call.to}`)) {
        hops.push(`store-${call.to}`)
        arrive.push(store)
      }
      if (!hops.every((h) => lengths.has(h))) return
      slot.busy = true
      slot.g.style.opacity = '1'
      const p: Pulse = { slot, hops, arrive, hop: 0, d: 0, speed: row ? 0.52 : 0.36, call, started: performance.now() }
      flash(call.from)
      setHop(p)
      live.push(p)
    }

    const finish = (p: Pulse) => {
      p.slot.busy = false
      p.slot.g.style.opacity = '0'
      const ms = Math.round(18 + Math.random() * 110)
      setLog((prev) => [{ key: counter++, call: p.call, ms }, ...prev].slice(0, 3))
    }

    spawnRef.current = (id?: NodeId) => {
      const options = id
        ? calls.filter((c) => c.from === id || c.to === id || storeOf[c.to] === id)
        : calls
      const call = options[Math.floor(Math.random() * options.length)]
      if (call) spawn(call)
    }

    const tick = (now: number) => {
      const dt = Math.min(48, now - (last || now))
      last = now
      if (now > nextSpawn && live.length < maxLive) {
        spawnRef.current()
        nextSpawn = now + 650 + Math.random() * 900
      }
      live = live.filter((p) => {
        p.d += p.speed * dt
        let len = lengths.get(p.hops[p.hop]!)!
        while (p.d > len) {
          p.d -= len
          flash(p.arrive[p.hop] ?? null)
          p.hop++
          if (p.hop >= p.hops.length) {
            finish(p)
            return false
          }
          setHop(p)
          len = lengths.get(p.hops[p.hop]!)!
        }
        p.slot.comet.style.strokeDashoffset = `${TAIL - p.d}`
        const pt = p.slot.comet.getPointAtLength(p.d)
        p.slot.head.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`)
        return true
      })
      raf = requestAnimationFrame(tick)
    }

    const start = () => {
      if (running) return
      running = true
      last = 0
      raf = requestAnimationFrame(tick)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    // Pause hors écran et onglet masqué
    let onScreen = true
    const io = new IntersectionObserver(([e]) => {
      onScreen = !!e?.isIntersecting
      if (onScreen && !document.hidden) start()
      else stop()
    })
    io.observe(section)
    const onVis = () => (document.hidden || !onScreen ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    // Laisse le schéma se tracer avant le premier paquet
    nextSpawn = performance.now() + 1100
    start()

    return () => {
      stop()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      for (const s of slots) {
        s.busy = false
        s.g.style.opacity = '0'
      }
      spawnRef.current = () => {}
    }
  }, [geom, reduce, row])

  const onEnter = useCallback((id: NodeId) => {
    setFocus(id)
    spawnRef.current(id)
  }, [])

  // Défilement : le schéma s'efface et remonte, le nom reste net
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const layerY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const layerOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const desc = focus ? t.topology[focus] : t.hero.hint

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden"
      onPointerLeave={() => setFocus(null)}
    >
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_50%_40%,black,transparent_75%)]" />

      <Container className="flex flex-1 flex-col justify-center gap-10 pb-8 pt-8 sm:gap-14 lg:pb-14 lg:pt-8">
        <div
          ref={stageRef}
          data-mode={row ? 'row' : 'col'}
          className="relative grid items-center gap-y-12 lg:grid-cols-[10rem_minmax(0,1fr)_10.5rem] lg:gap-x-[clamp(2.5rem,5vw,4.5rem)] xl:grid-cols-[10.5rem_minmax(0,1fr)_12rem_11rem]"
        >
          {/* Calque du schéma : connecteurs, halo et paquets (sous le nom) */}
          <motion.div aria-hidden="true" style={reduce ? undefined : { y: layerY, opacity: layerOpacity }} className="pointer-events-none absolute inset-0">
            {geom && (
              <div
                ref={haloRef}
                className="halo absolute opacity-60 transition-opacity duration-500 data-[hit]:opacity-100"
                style={{
                  left: geom.name.x - geom.name.w * 0.2,
                  top: geom.name.y - geom.name.h * 0.35,
                  width: geom.name.w * 1.4,
                  height: geom.name.h * 1.7,
                }}
              />
            )}
            {geom && (
              <svg ref={svgRef} width={geom.w} height={geom.h} viewBox={`0 0 ${geom.w} ${geom.h}`} className="absolute left-0 top-0 overflow-visible">
                <defs>
                  <radialGradient id="pulse-halo">
                    <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.9" />
                    <stop offset="45%" stopColor="var(--glow)" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {geom.edges.map((e, i) => (
                  <path
                    key={`${e.id}-${e.d}`}
                    data-edge={e.id}
                    d={e.d}
                    pathLength={1}
                    fill="none"
                    stroke="var(--line-strong)"
                    strokeOpacity={e.through ? 0.25 : 0.55}
                    strokeWidth={1}
                    strokeDasharray={e.through ? '0.006 0.012' : undefined}
                    className={e.through ? undefined : 'edge-boot'}
                    style={{ '--delay': `${120 + i * 55}ms` } as CSSProperties}
                  />
                ))}
                {Array.from({ length: POOL }, (_, i) => (
                  <g key={i} data-pulse style={{ opacity: 0 }}>
                    <path data-comet fill="none" stroke="var(--glow)" strokeWidth={2} strokeLinecap="round" />
                    <g data-head>
                      <circle r={16} fill="url(#pulse-halo)" />
                      <circle r={2.75} fill="var(--glow)" />
                    </g>
                  </g>
                ))}
                {/* Sans animation : trois paquets figés, pour que le schéma reste lisible */}
                {reduce &&
                  geom.edges
                    .filter((e) => /^out-(payments|ledger)$|^in-web$/.test(e.id))
                    .map((e) => (
                      <path key={`s-${e.id}`} d={e.d} fill="none" stroke="var(--glow)" strokeWidth={2} strokeLinecap="round" pathLength={1} strokeDasharray="0.22 1" strokeDashoffset={-0.45} />
                    ))}
              </svg>
            )}
          </motion.div>

          {/* Clients */}
          <div className="topo-boot relative z-10 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-1 lg:gap-7">
            {clients.map((n) => (
              <Node key={n.id} node={n} compact={!row} onEnter={onEnter} />
            ))}
          </div>

          {/* Le nom est la passerelle : tout le trafic le traverse */}
          <h1 id="hero-title" className="type-display relative z-10 @container">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true" className="block text-[min(22.5cqi,23svh)]">
              <span data-name-line className="block w-max">
                Prodige
              </span>
              <span data-name-line className="block w-max">
                Kossigan
              </span>
            </span>
          </h1>

          {/* Services */}
          <div className="topo-boot relative z-10 grid grid-cols-4 gap-1.5 [--boot:300ms] sm:gap-3 lg:grid-cols-1 lg:gap-6">
            {services.map((n) => (
              <Node key={n.id} node={n} compact={!row} onEnter={onEnter} />
            ))}
          </div>

          {/* Dépendances (bases, files, services externes) : grand écran uniquement */}
          <div className="topo-boot relative z-10 hidden gap-6 [--boot:450ms] xl:grid">
            {stores.map((n) => (
              <Node key={n.id} node={n} onEnter={onEnter} />
            ))}
          </div>
        </div>

        <p className="sr-only">{t.hero.diagram}</p>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7 xl:col-span-6">
            <p className="text-balance text-[1.375rem] font-semibold leading-[1.2] tracking-[-0.025em] sm:text-[1.75rem]">{l(profile.title)}</p>
            <p className="mt-3 max-w-[44ch] text-lg text-muted">{l(profile.tagline)}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/#projects">
                {t.hero.work}
                <ArrowDownIcon className="size-[18px] transition-transform group-hover/btn:translate-y-0.5" />
              </Button>
              <Button to="/#contact" variant="outline">
                {t.hero.contact}
              </Button>
            </div>
          </div>

          {/* Journal du trafic simulé : chaque paquet arrivé laisse une ligne */}
          <div aria-hidden="true" className="w-full max-w-[26rem] rounded-xl border border-line bg-bg/80 lg:col-span-5 lg:col-start-8 lg:justify-self-end xl:col-span-4 xl:col-start-9">
            <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5 text-[0.8125rem] text-muted">
              <span className="flex items-center gap-2">
                <span className="relative flex size-2">
                  {!reduce && <span className="absolute inline-flex size-full animate-ping rounded-full bg-glow opacity-60" />}
                  <span className="relative inline-flex size-2 rounded-full bg-glow" />
                </span>
                {t.hero.traffic}
              </span>
              <span className="num font-mono text-[0.75rem]">Lomé {time} GMT</span>
            </div>
            <ol className="space-y-1.5 px-4 py-3 font-mono text-[0.75rem] leading-5">
              {log.map((entry, i) => (
                <li key={entry.key} className="log-line grid grid-cols-[2.75rem_minmax(0,1fr)_auto] gap-3" style={{ opacity: 1 - i * 0.28 }}>
                  <span className="text-muted">{entry.call.method}</span>
                  <span className="truncate text-ink">{entry.call.path}</span>
                  <span className="num text-muted">
                    <span className="text-accent">{entry.call.status}</span> {entry.ms} ms
                  </span>
                </li>
              ))}
            </ol>
            <p className="min-h-[3.25rem] border-t border-line px-4 py-2.5 text-[0.8125rem] leading-snug text-muted">
              {(finePointer && !reduce) || focus ? desc : t.hero.hintTouch}
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

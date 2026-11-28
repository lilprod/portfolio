import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { experience } from '../../data/experience'
import { useI18n } from '../../i18n'
import { Section } from '../ui/Section'

/** Année de début extraite de la période (« Juillet 2021 — aujourd’hui » → 2021) */
function startYear(period: string) {
  return period.match(/\d{4}/)?.[0] ?? ''
}

/** Voies du graphe : la carrière (main) et les études (branche) */
const LANE = [12, 40]

interface Graph {
  w: number
  h: number
  main: string
  branch: string
  fork: string
  head: { x: number; y: number } | null
}

/**
 * Le parcours comme un graphe de commits : la carrière sur la voie principale,
 * les études sur une branche qui la rejoint. Le trait se trace au fil du défilement.
 */
export function Experience() {
  const { t, l } = useI18n()
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const [graph, setGraph] = useState<Graph | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })

  useLayoutEffect(() => {
    const ol = ref.current
    if (!ol) return
    const update = () => {
      const box = ol.getBoundingClientRect()
      const commits = Array.from(ol.querySelectorAll<HTMLElement>('[data-commit]')).map((el) => {
        const r = el.getBoundingClientRect()
        return { lane: Number(el.dataset.lane), y: r.top + r.height / 2 - box.top }
      })
      const work = commits.filter((c) => c.lane === 0)
      const study = commits.filter((c) => c.lane === 1)
      if (work.length === 0) return
      const firstWork = work[0]!
      const lastWork = work[work.length - 1]!
      const firstStudy = study[0]
      const lastStudy = study[study.length - 1]
      const [x0, x1] = LANE as [number, number]
      const fork =
        firstStudy && lastWork
          ? `M${x1} ${firstStudy.y} C${x1} ${firstStudy.y - (firstStudy.y - lastWork.y) * 0.6} ${x0} ${lastWork.y + (firstStudy.y - lastWork.y) * 0.4} ${x0} ${lastWork.y}`
          : ''
      setGraph({
        w: 56,
        h: box.height,
        main: `M${x0} ${firstWork.y - 40} L${x0} ${lastWork.y}`,
        branch: firstStudy && lastStudy ? `M${x1} ${firstStudy.y} L${x1} ${lastStudy.y}` : '',
        fork,
        head: { x: x0, y: firstWork.y },
      })
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(ol)
    return () => ro.disconnect()
  }, [])

  const draw = reduce ? undefined : { pathLength: scrollYProgress }

  return (
    <Section id="experience" title={t.experience.title}>
      <ol ref={ref} className="relative space-y-16 sm:space-y-20">
        {graph && (
          <svg aria-hidden="true" width={graph.w} height={graph.h} className="pointer-events-none absolute left-0 top-0 overflow-visible">
            <path d={graph.main} fill="none" stroke="var(--line)" strokeWidth={2} />
            <path d={graph.branch} fill="none" stroke="var(--line)" strokeWidth={2} />
            <path d={graph.fork} fill="none" stroke="var(--line)" strokeWidth={2} />
            <motion.path d={graph.main} fill="none" stroke="var(--glow)" strokeWidth={2} strokeLinecap="round" style={draw} />
            <motion.path d={graph.branch} fill="none" stroke="var(--line-strong)" strokeWidth={2} strokeLinecap="round" style={draw} />
            <motion.path d={graph.fork} fill="none" stroke="var(--line-strong)" strokeWidth={2} strokeLinecap="round" style={draw} />
          </svg>
        )}

        {experience.map((item, index) => {
          const isEducation = item.points.length === 0
          const lane = isEducation ? 1 : 0
          const isHead = index === 0
          const firstOfBranch = isEducation && (experience[index - 1]?.points.length ?? 1) > 0
          return (
            <li key={item.id} className="relative grid gap-3 pl-[4.5rem] lg:grid-cols-[minmax(0,15rem)_1fr] lg:gap-x-12">
              <span
                aria-hidden="true"
                data-commit
                data-lane={lane}
                style={{ left: LANE[lane]! - 7 }}
                className={`absolute top-[0.55rem] z-10 size-[14px] rounded-full border-2 ${
                  isHead
                    ? 'border-glow bg-glow shadow-[0_0_0_5px_color-mix(in_srgb,var(--glow)_22%,transparent),0_0_22px_var(--glow)]'
                    : isEducation
                      ? 'border-line-strong bg-bg'
                      : 'border-ink bg-ink'
                }`}
              />
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="flex flex-wrap items-center gap-2 font-mono text-[0.75rem] text-muted">
                  {isHead && (
                    <span className="rounded-md border border-glow/60 px-1.5 py-0.5 text-accent">HEAD → {t.experience.main}</span>
                  )}
                  {firstOfBranch && <span className="rounded-md border border-line px-1.5 py-0.5">{t.experience.branch}</span>}
                </p>
                <p aria-hidden="true" className="type-h2 num mt-2 text-[3rem] lg:text-[4.25rem]">
                  {startYear(item.period.fr)}
                </p>
                <p className="mt-1 text-sm text-muted lg:mt-2">{l(item.period)}</p>
              </div>
              <div>
                <h3 className="type-h3 text-balance text-[1.5rem] sm:text-[1.875rem]">{l(item.title)}</h3>
                <p className="mt-1 text-muted">
                  <span className="font-medium text-ink">{item.org}</span>
                  {item.place ? `, ${item.place}` : ''}
                  {isEducation && <span className="ml-2">({t.experience.education})</span>}
                </p>
                {item.points.length > 0 && (
                  <ul className="mt-5 grid max-w-[70ch] gap-3 text-[0.9375rem] leading-relaxed xl:grid-cols-2 xl:gap-x-10">
                    {item.points.map((point, i) => (
                      <li
                        key={i}
                        className="relative pl-5 before:absolute before:left-0 before:top-[0.72em] before:h-px before:w-2.5 before:bg-line-strong"
                      >
                        {l(point)}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

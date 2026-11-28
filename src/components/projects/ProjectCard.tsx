import type { PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useI18n } from '../../i18n'
import type { Project } from '../../types'
import { LockIcon } from '../ui/icons'
import { ProjectCover } from './ProjectCover'
import { StatusMark } from './StatusMark'

/** Nom partagé entre la carte et la page détail (View Transitions API) */
export const coverTransitionName = (slug: string) => `cover-${slug}`

export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const { t, l } = useI18n()
  const reduce = useReducedMotion()
  const { github, demo } = project.links

  // Inclinaison 3D légère qui suit le pointeur (souris uniquement), amortie par un ressort
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 220, damping: 22 })
  const rotateY = useSpring(ry, { stiffness: 220, damping: 22 })
  const max = wide ? 1.5 : 4

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 2 * max)
    rx.set(-(py - 0.5) * 2 * max)
    // Position de la lueur (.spotlight) sur la couverture
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  const onPointerLeave = () => {
    rx.set(0)
    ry.set(0)
  }
  const metrics = wide ? project.metrics?.slice(0, 3) : undefined

  return (
    <motion.article
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
      className={`group relative flex w-full flex-col overflow-hidden rounded-[2px] border border-line bg-surface transition-colors duration-300 focus-within:border-accent hover:border-line-strong ${
        wide ? 'sm:flex-row' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          wide ? 'aspect-[16/10] sm:aspect-auto sm:min-h-[22rem] sm:w-[58%] sm:shrink-0' : 'aspect-[16/10]'
        }`}
      >
        <div
          style={{ viewTransitionName: coverTransitionName(project.slug) }}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        >
          <ProjectCover project={project} scale={wide ? 1.15 : 1} />
        </div>
        {!reduce && (
          <div
            aria-hidden="true"
            className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
      </div>

      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${wide ? 'lg:p-10' : ''}`}>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-muted">
          <p>
            <span className="font-semibold text-ink">{t.categories[project.category]}</span>
            <span className="num ml-3">{project.year}</span>
          </p>
          {project.status && <StatusMark status={project.status} />}
        </div>

        <h3 className={`type-h3 mt-3 text-balance ${wide ? 'text-[1.5rem] sm:text-[1.75rem] lg:text-[2.25rem]' : 'text-[1.3125rem]'}`}>
          {/* Lien étiré : toute la carte est cliquable sans imbriquer de liens */}
          <Link
            to={`/projects/${project.slug}`}
            viewTransition
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            aria-label={`${project.title}, ${t.projects.open}`}
          >
            {project.title}
          </Link>
        </h3>
        <p className={`mt-3 text-muted ${wide ? 'max-w-[52ch] text-[1.0625rem]' : 'text-[0.9375rem]'}`}>{l(project.summary)}</p>

        {metrics && metrics.length > 0 && (
          <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
            {metrics.map((m) => (
              <div key={m.label.en}>
                <dt className="sr-only">{l(m.label)}</dt>
                <dd className="type-h2 num text-[2rem] text-accent">{m.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-muted">{l(m.label)}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto pt-6">
          <p className="border-t border-line pt-4 text-sm leading-relaxed text-muted">
            <span className="sr-only">{t.projects.stack} : </span>
            {project.stack.join(', ')}
          </p>
          {(github || demo || project.confidential) && (
            <div className="relative z-10 mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
              {github && (
                <a href={github} target="_blank" rel="noopener noreferrer" className="link-ink text-accent">
                  {t.projects.code}
                </a>
              )}
              {demo && (
                <a href={demo} target="_blank" rel="noopener noreferrer" className="link-ink text-accent">
                  {t.projects.demo}
                </a>
              )}
              {project.confidential && !github && !demo && (
                <span className="inline-flex items-center gap-1.5 font-medium text-muted">
                  <LockIcon className="size-4" />
                  {t.projects.nda}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}

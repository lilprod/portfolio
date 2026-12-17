import { Link } from 'react-router-dom'
import { useI18n } from '../../i18n'
import type { Project } from '../../types'
import { LockIcon } from '../ui/icons'
import { Architecture } from './Architecture'
import { ProjectVisual } from './Shot'
import { StatusMark } from './StatusMark'

/** Nom partagé entre la carte et la page détail (View Transitions API) */
export const coverTransitionName = (slug: string) => `cover-${slug}`

/**
 * Carte projet : la capture sur sa planche, puis l'architecture lue dans la pile.
 * Au survol, la carte se soulève, une lueur orange monte dessous et un paquet parcourt le bus.
 */
export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const { t, l } = useI18n()
  const { github, demo } = project.links
  const metrics = wide ? project.metrics?.slice(0, 3) : undefined

  return (
    <div className="group relative isolate flex w-full">
      <span
        aria-hidden="true"
        className="halo absolute inset-x-[8%] -bottom-[6%] top-[40%] -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-70 motion-reduce:transition-none"
      />
      <article
        className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-bg transition-[transform,border-color] duration-300 ease-out group-hover:-translate-y-1 group-hover:border-line-strong motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 ${
          wide ? 'lg:flex-row' : ''
        }`}
      >
        <div
          className={`relative overflow-hidden border-b border-line ${
            wide ? 'aspect-[16/11] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[34rem] lg:w-[60%] lg:shrink-0 lg:border-b-0 lg:border-r' : 'aspect-[16/11]'
          }`}
        >
          <div style={{ viewTransitionName: coverTransitionName(project.slug) }} className="h-full w-full">
            <ProjectVisual project={project} variant={wide ? 'wide' : 'card'} />
          </div>
        </div>

        <div className={`flex flex-1 flex-col p-5 sm:p-6 ${wide ? 'lg:p-10' : ''}`}>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-muted">
            <p>
              <span className="font-medium text-ink">{t.categories[project.category]}</span>
              <span className="num ml-3">{project.year}</span>
            </p>
            {project.status && <StatusMark status={project.status} />}
          </div>

          <h3
            className={`type-h3 mt-3 text-balance ${
              wide ? 'text-[1.75rem] sm:text-[2.25rem] lg:text-[2.75rem] lg:leading-[1.02] lg:tracking-[-0.04em]' : 'text-[1.375rem]'
            }`}
          >
            {/* Lien étiré : toute la carte est cliquable sans imbriquer de liens */}
            <Link
              to={`/projects/${project.slug}`}
              viewTransition
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
              aria-label={`${l(project.title)}, ${t.projects.open}`}
            >
              {l(project.title)}
            </Link>
          </h3>
          <p className={`mt-3 text-muted ${wide ? 'max-w-[52ch] text-[1.0625rem]' : 'text-[0.9375rem]'}`}>{l(project.summary)}</p>

          {metrics && metrics.length > 0 && (
            <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-line pt-5">
              {metrics.map((m) => (
                <div key={m.label.en}>
                  <dt className="sr-only">{l(m.label)}</dt>
                  <dd className="type-h2 num text-[2.25rem] lg:text-[3rem]">{m.value}</dd>
                  <dd className="mt-1.5 text-xs leading-snug text-muted">{l(m.label)}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-auto pt-6">
            <Architecture stack={project.stack} className="border-t border-line pt-4" />
            {(github || demo || project.confidential) && (
              <div className="relative z-10 mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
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
                  <span className="inline-flex items-center gap-1.5 font-normal text-muted">
                    <LockIcon className="size-4" />
                    {t.projects.nda}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { useI18n } from '../../i18n'
import type { Project } from '../../types'
import { Badge } from '../ui/Badge'

export function ProjectCard({ project }: { project: Project }) {
  const { t, l } = useI18n()
  const { github, demo } = project.links

  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors focus-within:border-accent hover:border-accent">
      <div className="aspect-video overflow-hidden bg-line">
        <img
          src={project.cover.src}
          alt={l(project.cover.alt)}
          width={640}
          height={360}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-semibold tracking-tight">
          {/* Lien étiré : toute la carte est cliquable sans imbriquer de liens */}
          <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0" aria-label={`${project.title} — ${t.projects.open}`}>
            {project.title}
          </Link>
        </h3>
        <p className="text-sm text-muted">{l(project.summary)}</p>

        <ul aria-label={t.projects.stack} className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>

        {(github || demo) && (
          <div className="relative z-10 flex gap-5 pt-1 text-sm font-medium">
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                {t.projects.code}
              </a>
            )}
            {demo && (
              <a href={demo} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                {t.projects.demo}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

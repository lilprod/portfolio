import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { projects } from '../data/projects'
import { useI18n } from '../i18n'
import { NotFound } from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { t, l } = useI18n()
  const project = projects.find((p) => p.slug === slug)

  if (!project) return <NotFound />

  const { github, demo } = project.links
  const details = [
    { label: t.projects.context, value: l(project.context) },
    { label: t.projects.role, value: l(project.role) },
    { label: t.projects.result, value: l(project.result) },
  ]

  return (
    <Container className="py-12 sm:py-16">
      <Seo
        title={`${project.title} — ${t.categories[project.category]}`}
        description={l(project.summary)}
        path={`/projects/${project.slug}`}
      />

      <Link to={{ pathname: '/', hash: '#projects' }} className="text-sm text-muted hover:text-ink">
        ← {t.projects.back}
      </Link>

      <article className="mt-6">
        <header className="max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
          <p className="mt-4 text-lg text-muted">{l(project.summary)}</p>
          <p className="mt-2 text-sm text-muted">
            {t.categories[project.category]}, {project.year}
          </p>
        </header>

        <img
          src={project.cover.src}
          alt={l(project.cover.alt)}
          width={1280}
          height={720}
          className="mt-10 aspect-video w-full rounded-lg border border-line object-cover"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_20rem]">
          <dl className="max-w-[65ch] space-y-8">
            {details.map((item) => (
              <div key={item.label}>
                <dt className="text-lg font-semibold tracking-tight">{item.label}</dt>
                <dd className="mt-2 leading-relaxed">{item.value}</dd>
              </div>
            ))}
          </dl>

          <aside className="space-y-6">
            <div>
              <h2 className="text-sm font-medium text-muted">{t.projects.stack}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Badge>{tech}</Badge>
                  </li>
                ))}
              </ul>
            </div>

            {(github || demo) && (
              <div className="flex flex-wrap gap-3">
                {github && <Button href={github} variant="outline">{t.projects.code}</Button>}
                {demo && <Button href={demo}>{t.projects.demo}</Button>}
              </div>
            )}

            {project.confidential && <p className="text-sm text-muted">{t.projects.confidential}</p>}
          </aside>
        </div>

        {project.media && project.media.length > 0 && (
          <section aria-labelledby="media-title" className="mt-16">
            <h2 id="media-title" className="text-2xl font-semibold tracking-tight">
              {t.projects.media}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {project.media.map((item) =>
                item.type === 'video' ? (
                  <video
                    key={item.src}
                    src={item.src}
                    poster={item.poster}
                    controls
                    preload="metadata"
                    playsInline
                    aria-label={l(item.alt)}
                    className="w-full rounded-lg border border-line"
                  />
                ) : (
                  <img
                    key={item.src}
                    src={item.src}
                    alt={l(item.alt)}
                    loading="lazy"
                    className="w-full rounded-lg border border-line"
                  />
                ),
              )}
            </div>
          </section>
        )}
      </article>
    </Container>
  )
}

import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { coverTransitionName } from '../components/projects/ProjectCard'
import { ProjectCover } from '../components/projects/ProjectCover'
import { StatusMark } from '../components/projects/StatusMark'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { ArrowLeftIcon, ArrowUpRightIcon, LockIcon } from '../components/ui/icons'
import { projects } from '../data/projects'
import { useI18n } from '../i18n'
import { NotFound } from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { t, l } = useI18n()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  if (!project) return <NotFound />

  const next = projects[(index + 1) % projects.length]
  const { github, demo } = project.links
  const details = [
    { id: 'context', label: t.projects.context, value: l(project.context) },
    { id: 'role', label: t.projects.role, value: l(project.role) },
    { id: 'result', label: t.projects.result, value: l(project.result) },
  ]

  return (
    <article>
      <Seo
        title={`${project.title} — ${t.categories[project.category]}`}
        description={l(project.summary)}
        path={`/projects/${project.slug}`}
      />

      <Container className="pt-8 sm:pt-12">
        <Link
          to={{ pathname: '/', hash: '#projects' }}
          viewTransition
          className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-muted hover:text-ink"
        >
          <ArrowLeftIcon className="size-[18px] transition-transform group-hover:-translate-x-0.5" />
          {t.projects.back}
        </Link>

        <header className="mt-6 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <h1 className="type-h1 text-balance text-[clamp(2.5rem,9vw,6rem)]">{project.title}</h1>
            <p className="mt-6 max-w-[52ch] text-pretty text-[1.1875rem] leading-relaxed text-muted sm:text-[1.3125rem]">
              {l(project.summary)}
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 border-t border-line text-[0.9375rem] lg:col-span-4 lg:grid-cols-1">
            <Fact label={t.projects.category} value={t.categories[project.category]} />
            <Fact label={t.projects.year} value={<span className="num">{project.year}</span>} />
            {project.status && <Fact label={t.projects.statusLabel} value={<StatusMark status={project.status} />} />}
            {project.confidential && (
              <Fact
                label={t.projects.links}
                value={
                  <span className="inline-flex items-center gap-1.5">
                    <LockIcon className="size-4" /> {t.projects.nda}
                  </span>
                }
              />
            )}
          </dl>
        </header>
      </Container>

      <Container className="mt-10 sm:mt-14">
        <div
          style={{ viewTransitionName: coverTransitionName(project.slug) }}
          className="aspect-[16/10] overflow-hidden rounded-[2px] border border-line sm:aspect-[21/9]"
        >
          <ProjectCover project={project} scale={0.95} eager />
        </div>
      </Container>

      {project.metrics && project.metrics.length > 0 && (
        <Container className="mt-12 sm:mt-16">
          <h2 className="sr-only">{t.projects.metrics}</h2>
          <dl className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-4">
            {project.metrics.map((m) => (
              <div key={m.label.en} className="flex flex-col-reverse border-b border-r border-line p-4 sm:p-6">
                <dt className="mt-2 text-sm leading-snug text-muted">{l(m.label)}</dt>
                <dd className="type-h2 num text-[clamp(2.25rem,6vw,3.5rem)] text-accent">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      )}

      <Container className="mt-14 sm:mt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            {details.map((item) => (
              <section
                key={item.id}
                aria-labelledby={`d-${item.id}`}
                className="grid gap-3 border-t border-line py-8 sm:grid-cols-[11rem_1fr] sm:gap-8 lg:py-10"
              >
                <h2 id={`d-${item.id}`} className="type-h3 text-[1.3125rem] text-accent">
                  {item.label}
                </h2>
                <p className="max-w-[62ch] leading-relaxed">{item.value}</p>
              </section>
            ))}

            {project.highlights && project.highlights.length > 0 && (
              <section aria-labelledby="d-highlights" className="grid gap-3 border-t border-line py-8 sm:grid-cols-[11rem_1fr] sm:gap-8 lg:py-10">
                <h2 id="d-highlights" className="type-h3 text-[1.3125rem] text-accent">
                  {t.projects.highlights}
                </h2>
                <ul className="max-w-[62ch] space-y-3">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="relative pl-6 leading-relaxed before:absolute before:left-0 before:top-[0.8em] before:h-[2px] before:w-3 before:bg-accent">
                      {l(h)}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-24">
              <div className="rounded-[2px] border border-line bg-surface p-5 sm:p-6">
                <h2 className="type-h3 text-[1.125rem]">{t.projects.stack}</h2>
                <ul className="mt-4 grid grid-cols-2 gap-x-6 border-t border-line lg:grid-cols-1">
                  {project.stack.map((tech) => (
                    <li key={tech} className="border-b border-line py-2.5 text-[0.9375rem]">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {(github || demo) && (
                <div className="flex flex-wrap gap-3">
                  {demo && (
                    <Button href={demo} external>
                      {t.projects.demo}
                      <ArrowUpRightIcon className="size-[18px]" />
                    </Button>
                  )}
                  {github && (
                    <Button href={github} variant="outline" external>
                      {t.projects.code}
                      <ArrowUpRightIcon className="size-[18px]" />
                    </Button>
                  )}
                </div>
              )}

              {project.confidential && (
                <p className="flex gap-2.5 text-sm leading-relaxed text-muted">
                  <LockIcon className="mt-0.5 size-4 shrink-0" />
                  {t.projects.confidential}
                </p>
              )}
            </div>
          </aside>
        </div>
      </Container>

      {project.media && project.media.length > 0 && (
        <Container className="mt-16 sm:mt-24">
          <section aria-labelledby="media-title">
            <h2 id="media-title" className="type-h2 text-[clamp(2rem,5vw,3rem)]">
              {t.projects.media}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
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
                    className="w-full rounded-[2px] border border-line"
                  />
                ) : (
                  <img
                    key={item.src}
                    src={item.src}
                    alt={l(item.alt)}
                    loading="lazy"
                    className="w-full rounded-[2px] border border-line"
                  />
                ),
              )}
            </div>
          </section>
        </Container>
      )}

      {next && next.slug !== project.slug && (
        <Container className="mt-20 sm:mt-28">
          <Link
            to={`/projects/${next.slug}`}
            viewTransition
            className="group grid overflow-hidden rounded-[2px] border border-line bg-surface transition-colors hover:border-line-strong sm:grid-cols-[1fr_40%]"
          >
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="text-muted">{t.projects.next}</p>
              <p className="type-h1 mt-3 text-balance text-[clamp(1.875rem,5vw,3.5rem)] transition-colors group-hover:text-accent">
                {next.title}
              </p>
            </div>
            <div className="aspect-[16/9] overflow-hidden sm:aspect-auto sm:min-h-56">
              <div
                style={{ viewTransitionName: coverTransitionName(next.slug) }}
                className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
              >
                <ProjectCover project={next} />
              </div>
            </div>
          </Link>
        </Container>
      )}
    </article>
  )
}

function Fact({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-line py-3 lg:flex-row lg:items-baseline lg:justify-between lg:gap-6">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  )
}

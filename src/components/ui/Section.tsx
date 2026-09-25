import type { ReactNode } from 'react'
import { Container } from './Container'

interface Props {
  id: string
  title: string
  intro?: string
  children: ReactNode
}

export function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 sm:py-28">
      <Container>
        <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[60ch] text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  )
}

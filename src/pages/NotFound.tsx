import { useLocation } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { useI18n } from '../i18n'

/** 404 : une requête part, traverse la passerelle… et ne trouve aucune route */
export function NotFound() {
  const { t } = useI18n()
  const { pathname } = useLocation()

  return (
    <Container className="relative isolate grid min-h-[75vh] content-center overflow-hidden py-24">
      <Seo title={t.notFound.title} description={t.notFound.text} />
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]" />
      <div aria-hidden="true" className="halo absolute -left-[10%] top-[5%] -z-10 aspect-square w-[min(90vw,40rem)] opacity-70" />

      <p aria-hidden="true" className="type-display num text-[clamp(7rem,34vw,20rem)] tracking-[-0.035em]">404</p>

      {/* La route qui ne mène nulle part */}
      <div aria-hidden="true" className="mt-6 flex max-w-full items-center font-mono text-[0.75rem] sm:text-[0.8125rem]">
        <span className="shrink-0 rounded-lg border border-line bg-bg px-2.5 py-1.5">web</span>
        <span className="relative h-px w-10 shrink-0 bg-line-strong/60 sm:w-16">
          <span className="arch-packet-loop absolute inset-x-0 -top-[3px] h-[7px]">
            <span className="block size-[7px] rounded-full bg-glow shadow-[0_0_10px_var(--glow)]" />
          </span>
        </span>
        <span className="shrink-0 rounded-lg border border-line bg-bg px-2.5 py-1.5">api-gateway</span>
        <span className="h-px w-8 shrink-0 border-t border-dashed border-line-strong sm:w-16" />
        <span className="shrink-0 px-1.5 text-accent">✕</span>
        <span className="min-w-0 truncate text-muted">GET {pathname} 404</span>
      </div>

      <h1 className="type-h2 mt-10 text-[clamp(2.5rem,8vw,5rem)]">{t.notFound.title}</h1>
      <p className="mt-4 max-w-[46ch] text-lg text-muted">{t.notFound.text}</p>
      <div className="mt-8">
        <Button to="/">{t.notFound.back}</Button>
      </div>
    </Container>
  )
}

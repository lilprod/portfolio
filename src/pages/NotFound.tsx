import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { useI18n } from '../i18n'

export function NotFound() {
  const { t } = useI18n()

  return (
    <Container className="relative isolate grid min-h-[75vh] content-center overflow-hidden py-24">
      <Seo title={t.notFound.title} description={t.notFound.text} />
      <div aria-hidden="true" className="absolute -right-[20vw] -top-[10vw] -z-10 size-[min(90vw,44rem)] rounded-full bg-sun" />
      <p aria-hidden="true" className="type-display cast-text num text-[clamp(7rem,40vw,22rem)] [--s:0.018em]">
        404
      </p>
      <h1 className="type-h2 mt-6 text-[clamp(2.5rem,8vw,5rem)]">{t.notFound.title}</h1>
      <p className="mt-4 max-w-[46ch] text-lg text-muted">{t.notFound.text}</p>
      <div className="mt-8">
        <Button to="/">{t.notFound.back}</Button>
      </div>
    </Container>
  )
}

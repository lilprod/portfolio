import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { useI18n } from '../i18n'

export function NotFound() {
  const { t } = useI18n()

  return (
    <Container className="relative isolate grid min-h-[70vh] content-center py-24">
      <Seo title={t.notFound.title} description={t.notFound.text} />
      <div aria-hidden="true" className="ledger-rules absolute inset-0 -z-10" />
      <p aria-hidden="true" className="type-display num text-[clamp(7rem,38vw,20rem)] text-line">
        404
      </p>
      <h1 className="type-h2 -mt-[0.35em] text-[clamp(2.5rem,8vw,4.5rem)]">{t.notFound.title}</h1>
      <p className="mt-4 text-lg text-muted">{t.notFound.text}</p>
      <div className="mt-8">
        <Button to="/">{t.notFound.back}</Button>
      </div>
    </Container>
  )
}

import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { useI18n } from '../i18n'

export function NotFound() {
  const { t } = useI18n()

  return (
    <Container className="grid min-h-[60vh] place-content-center gap-4 py-24 text-center">
      <Seo title={t.notFound.title} description={t.notFound.text} />
      <h1 className="text-4xl font-semibold tracking-tight">{t.notFound.title}</h1>
      <p className="text-muted">{t.notFound.text}</p>
      <div>
        <Button to="/">{t.notFound.back}</Button>
      </div>
    </Container>
  )
}

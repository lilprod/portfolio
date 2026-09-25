import { profile } from '../../data/profile'
import { useI18n } from '../../i18n'
import { Container } from '../ui/Container'

export function Footer() {
  const { t } = useI18n()
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <Container className="flex flex-col gap-2 sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>{t.footer.built}</p>
      </Container>
    </footer>
  )
}

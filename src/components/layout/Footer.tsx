import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { useI18n } from '../../i18n'
import { Container } from '../ui/Container'
import { ArrowUpIcon } from '../ui/icons'

export function Footer() {
  const { t } = useI18n()
  return (
    <footer className="mt-12 border-t border-line">
      <Container className="py-10 sm:py-14">
        {/* Nom en filigrane : la signature en bas du registre */}
        <p aria-hidden="true" className="type-display select-none text-[clamp(3rem,15vw,11rem)] text-line">
          Kossigan
        </p>
        <div className="mt-8 flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span className="num">{new Date().getFullYear()}</span> {profile.name}
          </p>
          <p>{t.footer.built}</p>
          <Link to="/" onClick={() => window.scrollTo({ top: 0 })} className="inline-flex items-center gap-2 font-semibold text-ink hover:text-accent">
            <ArrowUpIcon className="size-4" />
            {t.footer.top}
          </Link>
        </div>
      </Container>
    </footer>
  )
}

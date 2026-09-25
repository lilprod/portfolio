import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../../data/profile'
import { useI18n } from '../../i18n'
import { Container } from '../ui/Container'
import { CloseIcon, MenuIcon } from '../ui/icons'
import { LangToggle } from './LangToggle'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { key: 'about', hash: '#about' },
  { key: 'projects', hash: '#projects' },
  { key: 'experience', hash: '#experience' },
  { key: 'contact', hash: '#contact' },
] as const

export function Header() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="font-semibold tracking-tight" onClick={() => setOpen(false)}>
          {profile.name}
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.key}
              to={{ pathname: '/', hash: link.hash }}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {t.nav[link.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <LangToggle />
          <ThemeToggle />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-md md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Navigation mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            <Container className="flex flex-col py-2">
              {links.map((link) => (
                <Link
                  key={link.key}
                  to={{ pathname: '/', hash: link.hash }}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base text-ink"
                >
                  {t.nav[link.key]}
                </Link>
              ))}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

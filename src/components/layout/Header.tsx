import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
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

type Key = (typeof links)[number]['key']

/** Section visible à l'écran (page d'accueil uniquement) */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<Key | null>(null)
  useEffect(() => {
    if (!enabled) {
      setActive(null)
      return
    }
    const els = links.map((l) => document.getElementById(l.key)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as Key)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    const onScroll = () => window.scrollY < 200 && setActive(null)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [enabled])
  return active
}

export function Header() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(pathname === '/')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Menu mobile : Échap pour fermer, pas de défilement derrière
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`site-header sticky top-0 z-40 border-b-2 bg-bg transition-colors duration-300 ${
        scrolled || open ? 'border-ink' : 'border-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)} aria-label={t.a11y.home}>
          {/* Monogramme : un disque (le soleil) qui porte l'ombre du moment */}
          <span
            aria-hidden="true"
            className="drop grid size-10 place-items-center rounded-full bg-signal text-base font-extrabold tracking-[-0.04em] text-on-signal [--d:3px] [--drop:var(--cast)] [font-stretch:75%] transition-transform duration-300 group-hover:-rotate-12"
          >
            PK
          </span>
          <span className="text-[1.0625rem] font-bold leading-tight [font-stretch:85%]">
            Prodige <span className="hidden min-[360px]:inline">Kossigan</span>
          </span>
        </Link>

        <nav aria-label={t.a11y.mainNav} className="relative isolate hidden items-center gap-0.5 md:flex">
          {links.map((link) => {
            const isActive = active === link.key
            return (
              <Link
                key={link.key}
                to={{ pathname: '/', hash: link.hash }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.9375rem] font-semibold transition-colors ${
                  isActive ? 'text-on-signal' : 'text-ink hover:text-accent'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-mark"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-signal"
                    transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                  />
                )}
                {t.nav[link.key]}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center">
          <LangToggle />
          <ThemeToggle />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-ink md:hidden"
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
            aria-label={t.a11y.mobileNav}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-bg md:hidden"
          >
            <Container className="flex flex-col pb-10 pt-4">
              {links.map((link, i) => (
                <motion.div
                  key={link.key}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.25 }}
                  className="border-b-2 border-ink"
                >
                  <Link
                    to={{ pathname: '/', hash: link.hash }}
                    onClick={() => setOpen(false)}
                    className="type-h2 cast-text block py-5 text-[3.25rem] text-ink"
                  >
                    {t.nav[link.key]}
                  </Link>
                </motion.div>
              ))}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

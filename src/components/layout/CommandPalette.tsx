import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { useTheme } from '../../hooks/useTheme'
import { useI18n } from '../../i18n'
import { SearchIcon } from '../ui/icons'

const OPEN = 'palette:open'

/** Ouvre la palette depuis n'importe où (bouton d'en-tête) */
export function openPalette() {
  window.dispatchEvent(new Event(OPEN))
}

interface Item {
  id: string
  group: 'sections' | 'projects' | 'actions'
  label: string
  detail?: string
  keywords: string
  run: () => void
}

const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

/**
 * Palette de commandes (⌘K / Ctrl+K) : sections, projets et actions au clavier.
 * Combobox ARIA : le focus reste dans le champ, l'option active est annoncée par aria-activedescendant.
 */
export function CommandPalette() {
  const { t, l, lang, setLang } = useI18n()
  const { toggle } = useTheme()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [notice, setNotice] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const listId = useId()

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(OPEN, onOpen)
    }
  }, [])

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement | null
      setQuery('')
      setActive(0)
      setNotice('')
      document.body.style.overflow = 'hidden'
      requestAnimationFrame(() => inputRef.current?.focus())
    } else {
      document.body.style.overflow = ''
      returnFocus.current?.focus?.()
    }
  }, [open])

  const items = useMemo<Item[]>(() => {
    const go = (hash: string) => () => navigate({ pathname: '/', hash })
    return [
      { id: 'about', group: 'sections', label: t.nav.about, keywords: 'bio profil profile skills competences', run: go('#about') },
      { id: 'projects', group: 'sections', label: t.nav.projects, keywords: 'work realisations portfolio', run: go('#projects') },
      { id: 'experience', group: 'sections', label: t.nav.experience, keywords: 'parcours career cv moov', run: go('#experience') },
      { id: 'contact', group: 'sections', label: t.nav.contact, keywords: 'email mail message', run: go('#contact') },
      ...projects.map<Item>((p) => ({
        id: `p-${p.slug}`,
        group: 'projects',
        label: l(p.title),
        detail: t.categories[p.category],
        keywords: `${p.category} ${p.stack.join(' ')} ${l(p.summary)}`,
        run: () => navigate(`/projects/${p.slug}`, { viewTransition: true }),
      })),
      { id: 'theme', group: 'actions', label: t.palette.theme, keywords: 'dark light sombre clair nuit', run: toggle },
      { id: 'lang', group: 'actions', label: t.palette.lang, keywords: 'langue language english francais', run: () => setLang(lang === 'fr' ? 'en' : 'fr') },
      {
        id: 'copy',
        group: 'actions',
        label: t.palette.copy,
        detail: profile.email,
        keywords: 'email mail contact',
        run: () => void navigator.clipboard?.writeText(profile.email).then(() => setNotice(t.palette.copied)),
      },
      {
        id: 'cv',
        group: 'actions',
        label: t.palette.cv,
        keywords: 'resume curriculum pdf',
        run: () => {
          const a = document.createElement('a')
          a.href = l(profile.cvUrl)
          a.download = ''
          a.click()
        },
      },
    ]
  }, [t, l, lang, navigate, setLang, toggle])

  const results = useMemo(() => {
    const q = fold(query.trim())
    if (!q) return items
    return items.filter((i) => q.split(/\s+/).every((w) => fold(`${i.label} ${i.detail ?? ''} ${i.keywords}`).includes(w)))
  }, [items, query])

  useEffect(() => setActive(0), [query])
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const choose = (item: Item | undefined) => {
    if (!item) return
    item.run()
    if (item.id !== 'copy') setOpen(false)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(results.length - 1, a + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(0, a - 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      choose(results[active])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
    } else if (e.key === 'Tab') {
      e.preventDefault() // le focus reste dans la palette
    }
  }

  const groups = (['sections', 'projects', 'actions'] as const)
    .map((g) => ({ g, list: results.map((item, index) => ({ item, index })).filter((x) => x.item.group === g) }))
    .filter((x) => x.list.length > 0)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute inset-0 bg-[rgb(12_12_11/0.42)]" onClick={() => setOpen(false)} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.palette.label}
            initial={{ opacity: 0, scale: 0.98, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.18, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative w-full max-w-[38rem] overflow-hidden rounded-2xl border border-line bg-bg text-ink shadow-[0_40px_80px_-24px_rgb(12_12_11/0.45)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <SearchIcon className="size-[18px] shrink-0 text-muted" />
              <input
                ref={inputRef}
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-activedescendant={results[active] ? `${listId}-${results[active]!.id}` : undefined}
                aria-autocomplete="list"
                aria-label={t.palette.label}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={t.palette.placeholder}
                className="h-14 w-full bg-transparent text-[1.0625rem] text-ink outline-none placeholder:text-muted"
              />
              <span className="kbd">esc</span>
            </div>

            <ul ref={listRef} id={listId} role="listbox" aria-label={t.palette.label} className="max-h-[min(26rem,55vh)] overflow-y-auto p-2">
              {groups.map(({ g, list }) => (
                <li key={g} role="presentation">
                  <p className="px-3 pb-1.5 pt-3 text-[0.8125rem] text-muted">{t.palette[g]}</p>
                  <ul role="presentation">
                    {list.map(({ item, index }) => (
                      <li
                        key={item.id}
                        id={`${listId}-${item.id}`}
                        role="option"
                        aria-selected={index === active}
                        data-index={index}
                        onMouseMove={() => setActive(index)}
                        onClick={() => choose(item)}
                        className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-[0.9375rem] ${
                          index === active ? 'bg-surface-2' : ''
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`size-1.5 shrink-0 rounded-full transition-colors ${index === active ? 'bg-glow' : 'bg-line-strong/50'}`}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {item.detail && <span className="shrink-0 text-[0.8125rem] text-muted">{item.detail}</span>}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
              {results.length === 0 && <li className="px-3 py-6 text-center text-muted">{t.palette.empty}</li>}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 border-t border-line px-4 py-2.5 text-[0.8125rem] text-muted">
              <p role="status" aria-live="polite" className="text-accent">
                {notice}
              </p>
              <p className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="kbd">↑</span>
                  <span className="kbd">↓</span> {t.palette.hint}
                </span>
                <span className="hidden items-center gap-1.5 sm:flex">
                  <span className="kbd">↵</span> {t.palette.select}
                </span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

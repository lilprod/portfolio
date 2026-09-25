import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang, Localized } from '../types'
import { fr } from './fr'
import { en } from './en'

export type Dictionary = typeof fr

const dictionaries: Record<Lang, Dictionary> = { fr, en }

interface I18nValue {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Dictionnaire de l'interface */
  t: Dictionary
  /** Choisit la bonne langue dans un contenu { fr, en } */
  l: (value: Localized) => string
}

const I18nContext = createContext<I18nValue | null>(null)

function detectLang(): Lang {
  try {
    const stored = localStorage.getItem('lang')
    if (stored === 'fr' || stored === 'en') return stored
  } catch {
    /* localStorage indisponible */
  }
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'fr'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang: (next) => {
        setLangState(next)
        try {
          localStorage.setItem('lang', next)
        } catch {
          /* ignore */
        }
      },
      t: dictionaries[lang],
      l: (v) => v[lang],
    }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n doit être utilisé dans <I18nProvider>')
  return ctx
}

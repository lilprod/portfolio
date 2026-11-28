import { useCallback, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'
const EVENT = 'themechange'

// Le script inline de index.html a déjà posé la classe .dark avant le rendu
function current(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

/** Thème partagé : bouton d'en-tête et palette de commandes restent synchronisés */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(current)

  useEffect(() => {
    const sync = () => setTheme(current())
    window.addEventListener(EVENT, sync)
    return () => window.removeEventListener(EVENT, sync)
  }, [])

  const toggle = useCallback(() => {
    const next: Theme = current() === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', next === 'dark')
    try {
      localStorage.setItem('theme', next) // mémorisé seulement après un choix explicite
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(EVENT))
  }, [])

  return { theme, toggle }
}

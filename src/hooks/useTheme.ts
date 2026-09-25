import { useCallback, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

// Le script inline de index.html a déjà posé la classe .dark avant le rendu
function initialTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggle = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('theme', next) // mémorisé seulement après un choix explicite
    } catch {
      /* ignore */
    }
  }, [theme])

  return { theme, toggle }
}

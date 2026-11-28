import { useEffect, useState } from 'react'

function lomeTime(lang: string) {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Africa/Lome',
  }).format(new Date())
}

/** L'heure à Lomé (GMT), mise à jour chaque minute */
export function useLomeTime(lang: string): string {
  const [time, setTime] = useState(() => lomeTime(lang))
  useEffect(() => {
    setTime(lomeTime(lang))
    const id = window.setInterval(() => setTime(lomeTime(lang)), 30_000)
    return () => window.clearInterval(id)
  }, [lang])
  return time
}

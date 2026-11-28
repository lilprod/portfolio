import { useEffect, useState } from 'react'

/** Lomé, face à la mer (golfe de Guinée) */
const LAT = 6.1319
const LON = 1.2228
const rad = Math.PI / 180

export interface SunPosition {
  /** Hauteur au-dessus de l'horizon, en degrés (négative la nuit) */
  elevation: number
  /** Azimut depuis le nord, sens horaire, en degrés */
  azimuth: number
}

/** Position approchée du soleil (formules simplifiées de l'almanach, précision ~1°) */
export function sunPosition(date: Date): SunPosition {
  const d = date.getTime() / 86400000 + 2440587.5 - 2451545
  const g = (357.529 + 0.98560028 * d) * rad
  const q = 280.459 + 0.98564736 * d
  const lambda = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad
  const e = (23.439 - 0.00000036 * d) * rad
  const ra = Math.atan2(Math.cos(e) * Math.sin(lambda), Math.cos(lambda))
  const dec = Math.asin(Math.sin(e) * Math.sin(lambda))
  const gmst = (18.697374558 + 24.06570982441908 * d) % 24
  const h = (gmst * 15 + LON) * rad - ra
  const lat = LAT * rad
  const elevation = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(h)) / rad
  const azimuth =
    ((Math.atan2(Math.sin(h), Math.cos(h) * Math.sin(lat) - Math.tan(dec) * Math.cos(lat)) / rad + 180) % 360 + 360) % 360
  return { elevation, azimuth }
}

export interface Cast {
  /** Direction de l'ombre à l'écran (vecteur unitaire, y vers le bas) */
  x: number
  y: number
  /** Longueur relative de l'ombre (0,2 → 1) */
  length: number
  /** Le soleil est-il levé ? */
  day: boolean
}

/**
 * On regarde la mer, donc le sud : l'est est à gauche, l'ouest à droite.
 * Le matin l'ombre part vers la droite, le soir vers la gauche ; plus le soleil est bas, plus elle est longue.
 * La nuit, un réverbère imaginaire en haut à gauche prend le relais.
 */
export function castFromSun({ elevation, azimuth }: SunPosition): Cast {
  if (elevation <= 0) return { x: 0.62, y: 0.78, length: 0.45, day: false }
  const sunX = -Math.sin(azimuth * rad)
  const length = Math.min(1, Math.max(0.2, 0.32 / Math.tan(Math.max(elevation, 4) * rad)))
  const x = -sunX
  const y = 0.85
  const n = Math.hypot(x, y)
  return { x: x / n, y: y / n, length, day: true }
}

export interface LomeSun extends SunPosition, Cast {
  time: string
}

function snapshot(lang: string): LomeSun {
  const now = new Date()
  const pos = sunPosition(now)
  const time = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Africa/Lome',
  }).format(now)
  return { ...pos, ...castFromSun(pos), time }
}

/** Le soleil de Lomé, maintenant ; mis à jour chaque minute */
export function useLomeSun(lang: string): LomeSun {
  const [sun, setSun] = useState(() => snapshot(lang))
  useEffect(() => {
    setSun(snapshot(lang))
    const id = window.setInterval(() => setSun(snapshot(lang)), 60_000)
    return () => window.clearInterval(id)
  }, [lang])
  return sun
}

/**
 * Pose la direction de l'ombre sur <html> (--cast-x / --cast-y, sans unité) :
 * titres, cartes et boutons projettent tous leur ombre dans le même sens, celui de l'heure à Lomé.
 */
export function useCastVariables(sun: Cast) {
  useEffect(() => {
    const root = document.documentElement.style
    root.setProperty('--cast-x', sun.x.toFixed(3))
    root.setProperty('--cast-y', sun.y.toFixed(3))
  }, [sun.x, sun.y])
}

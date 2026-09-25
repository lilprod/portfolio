import type { Localized } from '../types'

/** Raccourci pour écrire un contenu bilingue : L('Bonjour', 'Hello') */
export const L = (fr: string, en: string): Localized => ({ fr, en })

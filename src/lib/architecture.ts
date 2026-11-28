/**
 * Lecture « architecture » d'une pile technique : chaque techno est rangée dans un étage
 * (client → API → données), les outils transverses à part. Sert aux cartes projet,
 * aux couvertures générées et à la page détail.
 */
export type Tier = 'client' | 'api' | 'data' | 'tooling'

const rules: [Tier, RegExp][] = [
  ['data', /postgres|mysql|sql server|mssql|oracle|redis|bullmq|prisma|ef core|indexeddb|mongo|sqlite/i],
  ['client', /react|angular|vue|expo|next\.js|pwa|vite|tailwind|adminlte|wordpress|html|svelte/i],
  ['api', /nest|express|laravel|symfony|\.net|sanctum|cqrs|mediatr|signalr|webrtc|jwt|clean architecture|openapi|soap|rest|l4g|sage x3|node|php|graphql|fastapi/i],
]

export function tierOf(tech: string): Tier {
  // React Native avant React : c'est un client, mais on garde l'ordre des règles simple
  for (const [tier, re] of rules) if (re.test(tech)) return tier
  return 'tooling'
}

export interface Architecture {
  client: string[]
  api: string[]
  data: string[]
  tooling: string[]
}

export function architectureOf(stack: string[]): Architecture {
  const a: Architecture = { client: [], api: [], data: [], tooling: [] }
  for (const tech of stack) a[tierOf(tech)].push(tech)
  return a
}

/** Les étages réellement présents, dans l'ordre du flux d'une requête */
export function flowOf(stack: string[]): { tier: Exclude<Tier, 'tooling'>; items: string[] }[] {
  const a = architectureOf(stack)
  return (['client', 'api', 'data'] as const).filter((t) => a[t].length > 0).map((tier) => ({ tier, items: a[tier] }))
}

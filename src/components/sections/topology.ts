/**
 * Le système dessiné dans le hero : ce que Prodige construit, réellement.
 * Les clients entrent à gauche (ou en haut), traversent le nom (l'intégrateur est la passerelle),
 * puis atteignent les services et leurs dépendances.
 */
export type NodeId =
  | 'web'
  | 'mobile'
  | 'backoffice'
  | 'tenants'
  | 'payments'
  | 'realtime'
  | 'ledger'
  | 'postgres'
  | 'momo'
  | 'redis'
  | 'sage'

export interface TopologyNode {
  id: NodeId
  /** Identifiant technique (police à chasse fixe) */
  label: string
  /** Technologies, identiques en FR et EN */
  sub: string
  /** Service externe : contour pointillé */
  external?: boolean
}

export const clients: TopologyNode[] = [
  { id: 'web', label: 'web', sub: 'React · Angular' },
  { id: 'mobile', label: 'mobile', sub: 'React Native' },
  { id: 'backoffice', label: 'back-office', sub: 'RBAC · audit' },
]

export const services: TopologyNode[] = [
  { id: 'tenants', label: 'tenants', sub: 'RLS · tenant_id' },
  { id: 'payments', label: 'payments', sub: 'webhooks · idempotence' },
  { id: 'realtime', label: 'realtime', sub: 'SignalR · WebSocket' },
  { id: 'ledger', label: 'ledger', sub: 'GL · L4G' },
]

/** Une dépendance par service, sur la même ligne */
export const stores: TopologyNode[] = [
  { id: 'postgres', label: 'postgres', sub: 'Prisma · EF Core' },
  { id: 'momo', label: 'flooz · t-money', sub: 'mobile money', external: true },
  { id: 'redis', label: 'redis', sub: 'BullMQ · pub/sub' },
  { id: 'sage', label: 'sage-x3', sub: 'SOAP · web services', external: true },
]

export const storeOf: Record<string, NodeId> = {
  tenants: 'postgres',
  payments: 'momo',
  realtime: 'redis',
  ledger: 'sage',
}

/** Requêtes types : qui appelle quoi (journal de trafic simulé) */
export interface Call {
  from: NodeId
  to: NodeId
  method: string
  path: string
  status: number
}

export const calls: Call[] = [
  { from: 'web', to: 'tenants', method: 'GET', path: '/tenants/42/employees', status: 200 },
  { from: 'mobile', to: 'payments', method: 'POST', path: '/payments/flooz', status: 202 },
  { from: 'backoffice', to: 'ledger', method: 'POST', path: '/x3/journal-entries', status: 201 },
  { from: 'web', to: 'realtime', method: 'WS', path: '/hubs/orders', status: 101 },
  { from: 'mobile', to: 'tenants', method: 'GET', path: '/me/leave-requests', status: 200 },
  { from: 'web', to: 'payments', method: 'POST', path: '/payments/t-money', status: 202 },
  { from: 'backoffice', to: 'tenants', method: 'PATCH', path: '/tenants/42/roles', status: 200 },
  { from: 'mobile', to: 'realtime', method: 'WS', path: '/hubs/kitchen', status: 101 },
  { from: 'backoffice', to: 'payments', method: 'GET', path: '/payments/reconcile', status: 200 },
]

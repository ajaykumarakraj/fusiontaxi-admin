import type { AccountStatus, PaymentStatus, RideStatus } from '../../types'

type BadgeVariant = AccountStatus | RideStatus | PaymentStatus | 'online' | 'offline' | 'verified' | 'pending' | 'rejected'

const styles: Record<string, string> = {
  active: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
  suspended: 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
  pending: 'bg-sky-500/15 text-sky-400 ring-sky-500/30',
  banned: 'bg-red-500/15 text-red-400 ring-red-500/30',
  requested: 'bg-zinc-500/15 text-zinc-300 ring-zinc-500/30',
  matched: 'bg-violet-500/15 text-violet-400 ring-violet-500/30',
  driver_en_route: 'bg-sky-500/15 text-sky-400 ring-sky-500/30',
  in_progress: 'bg-accent-muted text-accent ring-amber-500/30',
  completed: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
  cancelled: 'bg-red-500/15 text-red-400 ring-red-500/30',
  paid: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
  refunded: 'bg-violet-500/15 text-violet-400 ring-violet-500/30',
  failed: 'bg-red-500/15 text-red-400 ring-red-500/30',
  online: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
  offline: 'bg-zinc-500/15 text-zinc-400 ring-zinc-500/30',
  verified: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
  rejected: 'bg-red-500/15 text-red-400 ring-red-500/30',
}

function formatLabel(value: string) {
  return value.replace(/_/g, ' ')
}

export function StatusBadge({ status }: { status: BadgeVariant }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${styles[status] ?? styles.pending}`}
    >
      {formatLabel(status)}
    </span>
  )
}

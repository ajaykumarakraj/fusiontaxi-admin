import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  change?: string
  changePositive?: boolean
  icon: LucideIcon
  accent?: boolean
}

export function StatCard({
  title,
  value,
  change,
  changePositive = true,
  icon: Icon,
  accent,
}: StatCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-border-subtle bg-surface-850 p-5 transition hover:border-border-default ${
        accent ? 'ring-1 ring-accent/20' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-400">{title}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-white">{value}</p>
          {change && (
            <p
              className={`mt-1 text-xs font-medium ${changePositive ? 'text-emerald-400' : 'text-red-400'}`}
            >
              {change}
            </p>
          )}
        </div>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-lg ${
            accent ? 'bg-accent-muted text-accent' : 'bg-surface-700 text-zinc-400'
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {accent && (
        <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/5 blur-2xl" />
      )}
    </div>
  )
}

import { useMemo, useState } from 'react'
import { Filter } from 'lucide-react'
import { PageHeader } from '../components/ui/PageHeader'
import { SearchInput } from '../components/ui/SearchInput'
import { StatusBadge } from '../components/ui/StatusBadge'
import { rides as mockRides } from '../data/mockData'
import type { RideStatus } from '../types'

const statusFilters: (RideStatus | 'all')[] = [
  'all',
  'requested',
  'driver_en_route',
  'in_progress',
  'completed',
  'cancelled',
]

export function RidesPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<RideStatus | 'all'>('all')

  const filtered = useMemo(() => {
    return mockRides.filter((r) => {
      const q = search.toLowerCase()
      const matchSearch =
        r.reference.toLowerCase().includes(q) ||
        r.passengerName.toLowerCase().includes(q) ||
        (r.driverName?.toLowerCase().includes(q) ?? false) ||
        r.pickup.toLowerCase().includes(q)
      const matchStatus = status === 'all' || r.status === status
      return matchSearch && matchStatus
    })
  }, [search, status])

  return (
    <div>
      <PageHeader
        title="Ride management"
        description="Monitor bookings, assign drivers, and resolve disputes"
        actions={
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-border-default px-3 py-2 text-sm text-zinc-300 hover:bg-surface-800"
          >
            <Filter className="h-4 w-4" />
            Advanced filters
          </button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput value={search} onChange={setSearch} className="lg:max-w-sm" />
        <div className="flex flex-wrap gap-2">
          {statusFilters.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                status === s
                  ? 'bg-accent text-black'
                  : 'bg-surface-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {s.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface-850">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border-subtle bg-surface-800/50 text-xs text-zinc-500">
              <th className="px-5 py-3 font-medium">Reference</th>
              <th className="px-5 py-3 font-medium">Passenger</th>
              <th className="px-5 py-3 font-medium">Driver</th>
              <th className="px-5 py-3 font-medium">Route</th>
              <th className="px-5 py-3 font-medium">Distance</th>
              <th className="px-5 py-3 font-medium">Fare</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((ride) => (
              <tr key={ride.id} className="border-b border-border-subtle/50 hover:bg-surface-800/30">
                <td className="px-5 py-4 font-mono text-xs text-accent">{ride.reference}</td>
                <td className="px-5 py-4 text-zinc-200">{ride.passengerName}</td>
                <td className="px-5 py-4 text-zinc-400">{ride.driverName ?? 'Unassigned'}</td>
                <td className="max-w-[220px] px-5 py-4">
                  <p className="truncate text-zinc-300">{ride.pickup}</p>
                  <p className="truncate text-xs text-zinc-600">→ {ride.dropoff}</p>
                </td>
                <td className="px-5 py-4 text-zinc-400">{ride.distanceKm} km</td>
                <td className="px-5 py-4 font-medium text-white">
                  {ride.fare > 0 ? `$${ride.fare.toFixed(2)}` : '—'}
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={ride.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

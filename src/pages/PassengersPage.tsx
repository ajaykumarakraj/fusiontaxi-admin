import { useMemo, useState } from 'react'
import { PageHeader } from '../components/ui/PageHeader'
import { SearchInput } from '../components/ui/SearchInput'
import { StatusBadge } from '../components/ui/StatusBadge'
import { passengers as mockPassengers } from '../data/mockData'

export function PassengersPage() {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return mockPassengers.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.phone.includes(q),
    )
  }, [search])

  return (
    <div>
      <PageHeader
        title="Passenger management"
        description="View rider profiles, trip history, and account actions"
      />

      <SearchInput value={search} onChange={setSearch} className="mb-4 max-w-md" />

      <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface-850">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border-subtle bg-surface-800/50 text-xs text-zinc-500">
              <th className="px-5 py-3 font-medium">Passenger</th>
              <th className="px-5 py-3 font-medium">Phone</th>
              <th className="px-5 py-3 font-medium">Rating</th>
              <th className="px-5 py-3 font-medium">Total trips</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Member since</th>
              <th className="px-5 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-border-subtle/50 hover:bg-surface-800/30">
                <td className="px-5 py-4">
                  <p className="font-medium text-white">{p.name}</p>
                  <p className="text-xs text-zinc-500">{p.email}</p>
                </td>
                <td className="px-5 py-4 text-zinc-400">{p.phone}</td>
                <td className="px-5 py-4">
                  <span className="font-medium text-accent">{p.rating.toFixed(2)}</span>
                </td>
                <td className="px-5 py-4 text-zinc-300">{p.totalTrips}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-5 py-4 text-zinc-500">{p.createdAt}</td>
                <td className="px-5 py-4">
                  <button
                    type="button"
                    className="text-sm font-medium text-accent hover:text-accent-hover"
                  >
                    View profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

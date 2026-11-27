import { useMemo, useState } from 'react'
import { Download, Plus, MoreHorizontal } from 'lucide-react'
import { PageHeader } from '../components/ui/PageHeader'
import { SearchInput } from '../components/ui/SearchInput'
import { StatusBadge } from '../components/ui/StatusBadge'
import { users as mockUsers } from '../data/mockData'

export function UsersPage() {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<string>('all')

  const filtered = useMemo(() => {
    return mockUsers.filter((u) => {
      const matchSearch =
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
      const matchRole = roleFilter === 'all' || u.role === roleFilter
      return matchSearch && matchRole
    })
  }, [search, roleFilter])

  return (
    <div>
      <PageHeader
        title="User management"
        description="Admins, support staff, and platform accounts"
        actions={
          <>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-border-default px-3 py-2 text-sm text-zinc-300 hover:bg-surface-800"
            >
              <Download className="h-4 w-4" />
              Export
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-black hover:bg-accent-hover"
            >
              <Plus className="h-4 w-4" />
              Add user
            </button>
          </>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchInput value={search} onChange={setSearch} className="sm:max-w-xs" />
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="rounded-lg border border-border-subtle bg-surface-800 px-3 py-2 text-sm text-zinc-200 focus:border-accent/50 focus:outline-none"
        >
          <option value="all">All roles</option>
          <option value="admin">Admin</option>
          <option value="support">Support</option>
          <option value="driver">Driver</option>
          <option value="passenger">Passenger</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface-850">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border-subtle bg-surface-800/50 text-xs text-zinc-500">
              <th className="px-5 py-3 font-medium">User</th>
              <th className="px-5 py-3 font-medium">Contact</th>
              <th className="px-5 py-3 font-medium">Role</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Last active</th>
              <th className="px-5 py-3 font-medium" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id} className="border-b border-border-subtle/50 hover:bg-surface-800/30">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-700 text-xs font-medium text-zinc-300">
                      {user.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)}
                    </div>
                    <span className="font-medium text-white">{user.name}</span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <p className="text-zinc-300">{user.email}</p>
                  <p className="text-xs text-zinc-500">{user.phone}</p>
                </td>
                <td className="px-5 py-4 capitalize text-zinc-400">{user.role}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={user.status} />
                </td>
                <td className="px-5 py-4 text-zinc-500">
                  {new Date(user.lastActiveAt).toLocaleString()}
                </td>
                <td className="px-5 py-4 text-right">
                  <button type="button" className="rounded p-1 text-zinc-500 hover:bg-surface-700 hover:text-zinc-300">
                    <MoreHorizontal className="h-4 w-4" />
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

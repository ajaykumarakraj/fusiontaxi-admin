
import { useMemo, useState, useEffect } from 'react'
import { PageHeader } from '../components/ui/PageHeader'
import { SearchInput } from '../components/ui/SearchInput'
// import { StatusBadge } from '../components/ui/StatusBadge'
import api from '../api/BaseUlr'
import { useNavigate } from 'react-router-dom'
interface Passenger {
  id: number
  name: string
  email: string | null
  phone: string | null
  date_of_birth: string | null
  created_at?: string
  status?: string
  rating?: number
  totalTrips?: number
  kyc_status?:string
}

export function PassengersPage() {
   const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [passengers, setPassengers] = useState<Passenger[]>([])
  const [loading, setLoading] = useState(false)
  const [showStatusModal, setShowStatusModal] = useState(false);
const [selectedPassenger, setSelectedPassenger] = useState<any>(null);
const [newStatus, setNewStatus] = useState("");
  const openPassengerDetails = (id: number) => {
    navigate(`/passengers/${id}`)
  }
  useEffect(() => {
    getUser()
  }, [])

 
const getUser = async () => {
  try {
    setLoading(true)

    const response = await api.get('/admin/users')

    console.log('Full API response:', response.data)

    // Laravel pagination response
    const users = response.data.data.data

    setPassengers(Array.isArray(users) ? users : [])

  } catch (error) {
    console.log('User fetch error:', error)
    setPassengers([])
  } finally {
    setLoading(false)
  }
}
const handleUpdateStatus = async () => {
  try {
    await api.patch(`/admin/users/${selectedPassenger.id}/status`, {
      status: newStatus,
    });

    setPassengers((prev) =>
      prev.map((p) =>
        p.id === selectedPassenger.id
          ? { ...p, status: newStatus }
          : p
      )
    );

    setShowStatusModal(false);
    setSelectedPassenger(null);

  } catch (error) {
    console.error("Status update failed:", error);
  }
};
  
const filtered = useMemo(() => {
  const q = search.toLowerCase()

  return (Array.isArray(passengers) ? passengers : []).filter(
    (p) =>
      (p.name || '').toLowerCase().includes(q) ||
      (p.email || '').toLowerCase().includes(q) ||
      (p.phone || '').includes(q)
  )
}, [search, passengers])


  return (
    <div>
      {showStatusModal && selectedPassenger && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
    <div className="w-full max-w-md rounded-xl bg-surface-850 border border-border-subtle p-6">

      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold">
          Update Passenger Status
        </h2>

        <button
          onClick={() => setShowStatusModal(false)}
          className="text-xl text-gray-400 hover:text-white"
        >
          &times;
        </button>
      </div>

      <p className="mb-3 text-sm text-gray-400">
        Passenger: {selectedPassenger.name}
      </p>

      <label className="block mb-2 text-sm">
        Select Status
      </label>

      <select
        value={newStatus}
        onChange={(e) => setNewStatus(e.target.value)}
        className="w-full p-3 rounded-lg bg-surface-900 border border-border-subtle text-white"
      >
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
        <option value="blocked">Blocked</option>
      </select>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => setShowStatusModal(false)}
          className="px-4 py-2 rounded-lg border border-border-subtle"
        >
          Cancel
        </button>

        <button
          onClick={handleUpdateStatus}
          className="px-4 py-2 rounded-lg bg-accent text-white"
        >
          Update Status
        </button>
      </div>
    </div>
  </div>
)}
      <PageHeader
        title="Passenger management"
        description="View rider profiles, trip history, and account actions"
      />

      <SearchInput
        value={search}
        onChange={setSearch}
        className="mb-4 max-w-md"
      />

      <div className="overflow-x-auto rounded-xl border border-border-subtle bg-surface-850">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border-subtle bg-surface-800/50 text-xs text-zinc-500">
              <th className="px-5 py-3 font-medium">Passenger</th>
              <th className="px-5 py-3 font-medium">Phone</th>
              <th className="px-5 py-3 font-medium">Kyc Status</th>
              <th className="px-5 py-3 font-medium">Total trips</th>
              {/* <th className="px-5 py-3 font-medium">Status</th> */}
              <th className="px-5 py-3 font-medium">Member since</th>
              <th className="px-5 py-3 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-zinc-400">
                  Loading passengers...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-zinc-400">
                  No passengers found
                </td>
              </tr>
            ) : (
              filtered.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-border-subtle/50 hover:bg-surface-800/30"
                >
                  <td className="px-5 py-4">
                    <p className="font-medium text-white">{p.name}</p>
                    <p className="text-xs text-zinc-500">
                      {p.email || 'No email'}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-zinc-400">
                    {p.phone || 'N/A'}
                  </td>

                  <td className="px-5 py-4">
                    <span className="font-medium text-accent">
                      {p.kyc_status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-zinc-300">
                    {p.totalTrips ?? 0}
                  </td>

                  {/* <td className="px-5 py-4">
                    <StatusBadge status={p.status || 'active'} />
                  </td> */}

                  {/* <td className="px-5 py-4 text-zinc-500">
                    {p.created_at
                      ? new Date(p.created_at).toLocaleDateString()
                      : 'N/A'}
                  </td> */}

                  <td className="px-5 py-4">
                    <span  onClick={() => openPassengerDetails(p.id)} className="cursor-pointer inline-flex items-center gap-1 text-sm font-medium text-accent">
                    {/* <Eye className="h-4 w-4" /> */}
                    View Details
                  </span>
                  </td>
                <td>
  <button
    onClick={() => {
      setSelectedPassenger(p);
       setNewStatus(p.status || "");
      setShowStatusModal(true);
    }}
    className="px-3 py-1 rounded-md bg-accent/10 text-accent hover:bg-accent/20"
  >
    {p.status}
  </button>
</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

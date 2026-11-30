
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Download, Eye } from 'lucide-react'
import { PageHeader } from '../components/ui/PageHeader'
import { SearchInput } from '../components/ui/SearchInput'
import api from '../api/BaseUlr'

interface Driver {
  id: number
  name: string
  email: string | null
  phone: string | null
  date_of_birth: string | null
  status?: string
  is_active?: boolean
  [key: string]: any
}

interface DriverResponse {
  current_page: number
  data: Driver[]
  first_page_url: string
  last_page: number
  per_page: number
  total: number
}

export function DriversPage() {
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [tab, setTab] = useState<'all' | 'active' | 'inactive'>('all')
  const [drivers, setDrivers] = useState<Driver[]>([])
  const [loading, setLoading] = useState(false)
const [showPopup, setShowPopup] = useState(false)
const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null)
const [updating, setUpdating] = useState(false)


const openStatusPopup = (driver: Driver) => {
  setSelectedDriver(driver)
  setShowPopup(true)
}

const updateDriverStatus = async () => {
  if (!selectedDriver) return

  const currentStatus = getDriverStatus(selectedDriver)
  const newStatus = currentStatus === 'active' ? 'inactive' : 'active'
console.log(newStatus,"newStatus")
  try {
    setUpdating(true)
const payload= { status: newStatus }
console.log("payload",payload)
  const res= await api.patch( `/admin/drivers/${selectedDriver.id}/status`,payload )
console.log(res,"api response")
    setDrivers((prev) =>
      prev.map((driver) =>
        driver.id === selectedDriver.id
          ? { ...driver, status: newStatus }
          : driver
      )
    )

    setShowPopup(false)
    setSelectedDriver(null)
  } catch (error) {
    console.error('Status update failed:', error)
    alert('Unable to update driver status')
  } finally {
    setUpdating(false)
  }
}




  useEffect(() => {
    getDriver()
  }, [])

  const getDriver = async () => {
    try {
      setLoading(true)

      const response = await api.get('/admin/drivers')

      const result: DriverResponse = response.data.data

      setDrivers(Array.isArray(result.data) ? result.data : [])

      console.log('Driver response:', result)
    } catch (error) {
      console.error('Driver API error:', error)
      setDrivers([])
    } finally {
      setLoading(false)
    }
  }

  const getDriverStatus = (driver: Driver) => {
    if (driver.status) {
      return driver.status.toLowerCase()
    }

    return driver.is_active === true ? 'active' : 'inactive'
  }

  const filtered = useMemo(() => {
    return drivers.filter((driver) => {
      const q = search.toLowerCase()

      const matchSearch =
        (driver.name || '').toLowerCase().includes(q) ||
        (driver.email || '').toLowerCase().includes(q) ||
        (driver.phone || '').toLowerCase().includes(q) ||
        String(driver.id).includes(q)

      const status = getDriverStatus(driver)

      if (tab === 'active') {
        return matchSearch && status === 'active'
      }

      if (tab === 'inactive') {
        return matchSearch && status === 'inactive'
      }

      return matchSearch
    })
  }, [drivers, search, tab])

  const openDriverDetails = (id: number) => {
    navigate(`/drivers/${id}`)
  }

  return (
    <div>
      {showPopup && selectedDriver && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
    <div className="w-full max-w-md rounded-xl border border-border-subtle bg-surface-850 p-6 shadow-xl">

      <h2 className="text-lg font-semibold text-white">
        Update Driver Status
      </h2>

      <p className="mt-3 text-sm text-zinc-400">
        Are you sure you want to change the status of{' '}
        <span className="font-semibold text-white">
          {selectedDriver.name}
        </span>
        ?
      </p>

      <p className="mt-2 text-sm text-zinc-300">
        New Status:{' '}
        <span className={
          getDriverStatus(selectedDriver) === 'active'
            ? 'font-semibold text-red-400'
            : 'font-semibold text-emerald-400'
        }>
          {getDriverStatus(selectedDriver) === 'active'
            ? 'Inactive'
            : 'Active'}
        </span>
      </p>

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          disabled={updating}
          onClick={() => {
            setShowPopup(false)
            setSelectedDriver(null)
          }}
          className="rounded-lg border border-border-default px-4 py-2 text-sm text-zinc-300"
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={updating}
          onClick={updateDriverStatus}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {updating ? 'Updating...' : 'Confirm'}
        </button>
      </div>

    </div>
  </div>
)}
      <PageHeader
        title="Driver management"
        description="Verify drivers, manage fleet, and monitor availability"
        actions={
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-border-default px-3 py-2 text-sm text-zinc-300 hover:bg-surface-800"
          >
            <Download className="h-4 w-4" />
            Export
          </button>
        }
      />

      {/* Status Tabs */}
      <div className="mb-4 flex flex-wrap gap-2">
        {(['all', 'active', 'inactive'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize ${
              tab === t
                ? 'bg-accent-muted text-accent'
                : 'text-zinc-400 hover:bg-surface-800 hover:text-zinc-200'
            }`}
          >
            {t === 'all' ? 'All drivers' : t}
          </button>
        ))}
      </div>

      <SearchInput
        value={search}
        onChange={setSearch}
        className="mb-4 max-w-md"
      />

      {loading ? (
        <p className="py-8 text-center text-zinc-400">
          Loading drivers...
        </p>
      ) : filtered.length === 0 ? (
        <p className="py-8 text-center text-zinc-400">
          No drivers found.
        </p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((driver) => {
            const status = getDriverStatus(driver)
            const isActive = status === 'active'

            return (
              <article
                key={driver.id}
               
                className=" rounded-xl border border-border-subtle bg-surface-850 p-5 transition hover:border-accent hover:bg-surface-800"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-700 text-sm font-semibold text-zinc-300">
                   <img
  src={driver.profile_photo}
  alt="Driver Profile"
  className="w-full h-full object-cover rounded-[15px]"
/>
                    </div>

                    <div>
                      <h3 className="font-semibold text-white">
                        {driver.name}
                      </h3>

                      <p className="text-xs text-zinc-500">
                        {driver.email || 'No email'}
                      </p>

                      <p className="mt-1 text-xs text-zinc-500">
                        {driver.phone || 'No phone'}
                      </p>
                    </div>
                  </div>

                  {/* Active / Inactive Status */}
                <button
  type="button"
  onClick={() => openStatusPopup(driver)}
  className={`rounded-full px-3 py-1 text-xs font-semibold ${
    isActive
      ? 'bg-emerald-500/15 text-emerald-400'
      : 'bg-red-500/15 text-red-400'
  }`}
>
  {isActive ? 'Active' : 'Inactive'}
</button>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
                  <span className="text-xs text-zinc-500">
                    Driver ID: #{driver.id}
                  </span>
  <span className="text-xs text-zinc-500">
                    KYC Status: {driver.kyc_status}
                  </span>
                  <span  onClick={() => openDriverDetails(driver.id)} className="cursor-pointer inline-flex items-center gap-1 text-sm font-medium text-accent">
                    <Eye className="h-4 w-4" />
                    View Details
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

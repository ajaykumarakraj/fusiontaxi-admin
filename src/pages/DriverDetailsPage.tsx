
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  ShieldCheck,
  Car,
  FileText,
  Eye,
  Clock,
} from 'lucide-react'
import api from '../api/BaseUlr'

interface DriverDocument {
  id: number
  user_id: number
  document_type: string
  document_number: string
  document_front: string | null
  document_back?: string | null
  status?: string
}

interface Driver {
  id: number
  name: string
  email: string | null
  phone: string | null
  date_of_birth: string | null
  bio: string | null
  gender: string | null
  kyc_status: string
  status: string
  role: string
  user_type: string
  profile_photo: string | null
  rides_as_driver_count: number
  created_at: string
  updated_at: string
  email_verified_at: string | null
  phone_verified_at: string | null
  last_login_at: string | null
  documents: DriverDocument[]
}
interface Statistics {
  // statistics :string
  published_rides:number
  upcoming_rides:number
  today_rides:number
 completed_rides:number
 cancelled_rides:number
 total_rides:number

}
export function DriverDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [driver, setDriver] = useState<Driver | null>(null)
  const [loading, setLoading] = useState(true)
  const [statistics,setStatistics]=useState<Statistics | null>()
  const [error, setError] = useState('')
console.log(statistics)
useEffect(()=>{
  getstatistics()
},[])

const getstatistics=async()=>{
 try {
   const response=await api.get(`admin/drivers/${id}/statistics`)
   console.log("getstatistics",response.data.data.statistics)
   setStatistics(response.data.data.statistics)
 } catch (error) {
  console.log(error)
 }
}



  useEffect(() => {
    const getDriverDetails = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await api.get(`/admin/drivers/${id}`)

        // API response contains driver object in data
        const result = response.data.data.driver ?? response.data
console.log(result)
        setDriver(result)
        console.log('Driver Details:', result)
      } catch (error) {
        console.error('Driver details error:', error)
        setError('Unable to load driver details.')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      getDriverDetails()
    }
  }, [id])

  const formatDate = (date: string | null) => {
    if (!date) return 'Not available'

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })
  }

  const formatDateTime = (date: string | null) => {
    if (!date) return 'Never'

    return new Date(date).toLocaleString('en-IN')
  }

  const statusBadge = (status: string) => {
    const active = status?.toLowerCase() === 'active'

    return (
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
          active
            ? 'bg-emerald-500/15 text-emerald-400'
            : 'bg-red-500/15 text-red-400'
        }`}
      >
        {status || 'Unknown'}
      </span>
    )
  }

  const InfoItem = ({
    icon: Icon,
    label,
    value,
  }: {
    icon: any
    label: string
    value: string | number
  }) => (
    <div className="rounded-lg bg-surface-800/70 p-4">
      <div className="flex items-center gap-2 text-xs text-zinc-500">
        <Icon className="h-4 w-4" />
        {label}
      </div>
      <p className="mt-2 break-words text-sm font-medium text-white">
        {value || 'Not available'}
      </p>
    </div>
  )

  if (loading) {
    return (
      <div className="py-10 text-center text-zinc-400">
        Loading driver details...
      </div>
    )
  }

  if (error || !driver) {
    return (
      <div className="p-6">
        <button
          onClick={() => navigate('/drivers')}
          className="mb-4 flex items-center gap-2 text-sm text-zinc-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Drivers
        </button>
        <p className="text-red-400">{error || 'Driver not found.'}</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            onClick={() => navigate('/drivers')}
            className="mb-3 flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Drivers
          </button>

          <h1 className="text-2xl font-bold text-white">
            Driver Details
          </h1>

          <p className="mt-1 text-sm text-zinc-500">
            Manage and view driver information
          </p>
        </div>

        {statusBadge(driver.status)}
      </div>

      {/* Profile Card */}
      <div className="rounded-xl border border-border-subtle bg-surface-850 p-6">
        <div className="flex flex-wrap items-center gap-5">
          {driver.profile_photo ? (
            <img
              src={driver.profile_photo}
              alt={driver.name}
              className="h-24 w-24 rounded-xl object-cover"
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-surface-700 text-2xl font-bold text-white">
              {driver.name?.charAt(0)}
            </div>
          )}

          <div className="flex-1">
            <h2 className="text-xl font-semibold text-white">
              {driver.name}
            </h2>

            <p className="mt-1 text-sm text-zinc-400">
              Driver ID: #{driver.id}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs text-blue-400">
                {driver.user_type}
              </span>

             

              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-400">
                KYC: {driver.kyc_status}
              </span>

 <span className="rounded-full bg-purple-500/15 px-3 py-1 text-xs text-purple-400">
               Published Rides: {statistics?.published_rides}
              </span>
 <span className="rounded-full bg-purple-500/15 px-3 py-1 text-xs text-purple-400">
               Total Rides: {statistics?.total_rides}
              </span>

 <span className="rounded-full bg-purple-500/15 px-3 py-1 text-xs text-purple-400">
               Completed Rides: {statistics?.completed_rides}
              </span>
               <span className="rounded-full bg-purple-500/15 px-3 py-1 text-xs text-purple-400">
               Today Rides: {statistics?.today_rides}
              </span>
               <span className="rounded-full bg-purple-500/15 px-3 py-1 text-xs text-purple-400">
               Upcoming Rides: {statistics?.upcoming_rides}
              </span>
               <span className="rounded-full bg-purple-500/15 px-3 py-1 text-xs text-purple-400">
               Cancelled Rides: {statistics?.cancelled_rides}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-500/15 p-3 text-blue-400">
              <Car className="h-5 w-5" />
            </div>
           <div>
  

  <h3 className="  text-white">
   Total Driver Rides : {driver.rides_as_driver_count ?? 0}
  </h3>


</div>
  <button
    onClick={() =>
      navigate(`/driver-rides/${driver.id}`)
    }
    className="mt-2 rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600"
  >
    View Details
  </button>
          </div>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-emerald-500/15 p-3 text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-500">KYC Status</p>
              <h3 className="text-lg font-bold capitalize text-white">
                {driver.kyc_status || 'Pending'}
              </h3>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-purple-500/15 p-3 text-purple-400">
              <User className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-500">Gender</p>
              <h3 className="text-lg font-bold capitalize text-white">
                {driver.gender || 'Not available'}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="rounded-xl border border-border-subtle bg-surface-850 p-6">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-white">
          <User className="h-5 w-5 text-accent" />
          Personal Information
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem icon={User} label="Full Name" value={driver.name} />
          <InfoItem icon={Mail} label="Email" value={driver.email || '—'} />
          <InfoItem icon={Phone} label="Phone" value={driver.phone || '—'} />
          <InfoItem
            icon={Calendar}
            label="Date of Birth"
            value={formatDate(driver.date_of_birth)}
          />
          <InfoItem
            icon={User}
            label="Gender"
            value={driver.gender || '—'}
          />
          <InfoItem
            icon={MapPin}
            label="User Type"
            value={driver.user_type || '—'}
          />
        </div>

        <div className="mt-4 rounded-lg bg-surface-800/70 p-4">
          <p className="text-xs text-zinc-500">Bio</p>
          <p className="mt-2 text-sm text-zinc-200">
            {driver.bio || 'No bio available'}
          </p>
        </div>
      </div>

      {/* Verification */}
      <div className="rounded-xl border border-border-subtle bg-surface-850 p-6">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-white">
          <ShieldCheck className="h-5 w-5 text-accent" />
          Verification Information
        </h2>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-surface-800/70 p-4">
            <p className="text-xs text-zinc-500">Email Verification</p>
            <p className="mt-2 text-sm text-white">
              {driver.email_verified_at ? 'Verified' : 'Not Verified'}
            </p>
          </div>

          <div className="rounded-lg bg-surface-800/70 p-4">
            <p className="text-xs text-zinc-500">Phone Verification</p>
            <p className="mt-2 text-sm text-white">
              {driver.phone_verified_at ? 'Verified' : 'Not Verified'}
            </p>
          </div>

          <div className="rounded-lg bg-surface-800/70 p-4">
            <p className="text-xs text-zinc-500">KYC Status</p>
            <p className="mt-2 text-sm capitalize text-white">
              {driver.kyc_status || 'Pending'}
            </p>
          </div>

          <div className="rounded-lg bg-surface-800/70 p-4">
            <p className="text-xs text-zinc-500">Account Status</p>
            <div className="mt-2">
              {statusBadge(driver.status)}
            </div>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="rounded-xl border border-border-subtle bg-surface-850 p-6">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-white">
          <FileText className="h-5 w-5 text-accent" />
          Driver Documents
        </h2>

        {driver.documents?.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {driver.documents.map((doc) => (
              <div
                key={doc.id}
                className="rounded-xl border border-border-subtle bg-surface-800/70 p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-white">
                      {doc.document_type}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">
                      Document No: {doc.document_number || '—'}
                    </p>
                  </div>

                  <FileText className="h-5 w-5 text-accent" />
                </div>

                {doc.document_front && (
                  <a
                    href={doc.document_front}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
                  >
                    <Eye className="h-4 w-4" />
                    View Front Document
                  </a>
                )}

                {doc.document_back && (
                  <a
                    href={doc.document_back}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 flex items-center gap-2 text-sm text-accent hover:underline"
                  >
                    <Eye className="h-4 w-4" />
                    View Back Document
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-zinc-500">
            No documents uploaded.
          </p>
        )}
      </div>

      {/* Account Activity */}
      <div className="rounded-xl border border-border-subtle bg-surface-850 p-6">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-white">
          <Clock className="h-5 w-5 text-accent" />
          Account Activity
        </h2>

        <div className="grid gap-3 sm:grid-cols-2">
          <InfoItem
            icon={Calendar}
            label="Account Created"
            value={formatDateTime(driver.created_at)}
          />

          <InfoItem
            icon={Clock}
            label="Last Updated"
            value={formatDateTime(driver.updated_at)}
          />

          <InfoItem
            icon={Clock}
            label="Last Login"
            value={formatDateTime(driver.last_login_at)}
          />
        </div>
      </div>
    </div>
  )
}

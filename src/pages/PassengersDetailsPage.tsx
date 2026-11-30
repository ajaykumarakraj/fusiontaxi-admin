
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Car,
  MapPin,
  Calendar,
  Clock,
  Users,
  IndianRupee,
  FileText,
  CheckCircle,
  Route,
  Ticket,
} from 'lucide-react'

import api from '../api/BaseUlr'

interface Ride {
  id: number
  from_address: string
  to_address: string
  departure_date: string
  departure_time: string
  total_distance_km: string
  price_per_seat: string
  status: string
}

interface RideBooking {
  id: number
  booking_reference: string
  passenger_id: number
  ride_id: number
  seats_requested: number
  status: string
  subtotal: string
  service_fee: string
  total_amount: string
  currency: string
  passenger_note: string | null
  created_at: string
  confirmed_at: string | null
  completed_at: string | null
  cancelled_at: string | null
  ride: Ride
}

export function PassengersDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [rides, setRides] = useState<RideBooking[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch passenger ride history
  useEffect(() => {
    const getPassengerRides = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await api.get(`/admin/users/${id}/rides`)

        console.log('Passenger Ride History:', response.data)

        const result = response.data?.data?.data

        setRides(Array.isArray(result) ? result : [])

      } catch (error) {
        console.error('Passenger rides error:', error)
        setError('Unable to load passenger ride history.')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      getPassengerRides()
    } else {
      setError('Passenger ID not found.')
      setLoading(false)
    }
  }, [id])

  // Format date
  const formatDate = (date: string | null) => {
    if (!date) return 'N/A'

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })
  }

  // Format date and time
  const formatDateTime = (date: string | null) => {
    if (!date) return 'N/A'

    return new Date(date).toLocaleString('en-IN')
  }

  // Currency formatter
  const formatAmount = (amount: string | number | null) => {
    return Number(amount || 0).toLocaleString('en-IN')
  }

  // Booking status badge
  const statusBadge = (status: string) => {
    const colors: Record<string, string> = {
      confirmed: 'bg-emerald-500/15 text-emerald-400',
      completed: 'bg-blue-500/15 text-blue-400',
      pending: 'bg-yellow-500/15 text-yellow-400',
      cancelled: 'bg-red-500/15 text-red-400',
      rejected: 'bg-red-500/15 text-red-400',
    }

    return (
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
          colors[status?.toLowerCase()] ||
          'bg-zinc-500/15 text-zinc-400'
        }`}
      >
        {status || 'Unknown'}
      </span>
    )
  }

  // Statistics
  const totalBookings = rides.length

  const confirmedBookings = rides.filter(
    (r) => r.status === 'confirmed'
  ).length

  const completedBookings = rides.filter(
    (r) => r.status === 'completed'
  ).length

  const cancelledBookings = rides.filter(
    (r) => r.status === 'cancelled'
  ).length

  const totalAmount = rides.reduce(
    (sum, r) => sum + Number(r.total_amount || 0),
    0
  )

  // Reusable information component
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

      <p className="mt-2 break-words text-[12px] font-medium text-white">
        {value || 'N/A'}
      </p>
    </div>
  )

  // Loading
  if (loading) {
    return (
      <div className="py-10 text-center text-zinc-400">
        Loading passenger ride history...
      </div>
    )
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <button
          onClick={() => navigate('/passengers')}
          className="mb-3 flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Passengers
        </button>

        <h1 className=" font-bold text-white">
          Passenger Ride History
        </h1>

        <p className="mt-1 text-sm text-zinc-500">
          View passenger bookings, payment and ride details
        </p>

        <p className="mt-1 text-xs text-zinc-500">
          Passenger ID: #{id}
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {!error && (
        <>
          {/* Statistics */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">

            <div className="rounded-xl border border-border-subtle bg-surface-850 p-3">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-500/15 p-3 text-blue-400">
                  <Ticket className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Total Bookings</p>
                  <h2 className="text-[16px] font-bold text-white">
                    {totalBookings}
                  </h2>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-emerald-500/15 p-3 text-emerald-400">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Confirmed</p>
                  <h2 className="text-[16px] font-bold text-white">
                    {confirmedBookings}
                  </h2>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-500/15 p-3 text-blue-400">
                  <Car className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Completed</p>
                  <h2 className="text-[16px] font-bold text-white">
                    {completedBookings}
                  </h2>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-red-500/15 p-3 text-red-400">
                  <Ticket className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Cancelled</p>
                  <h2 className="text-[16px] font-bold text-white">
                    {cancelledBookings}
                  </h2>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-purple-500/15 p-3 text-purple-400">
                  <IndianRupee className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Total Amount</p>
                  <h2 className="text-[16px] font-bold text-white">
                    ₹{formatAmount(totalAmount)}
                  </h2>
                </div>
              </div>
            </div>

          </div>

          {/* Ride History */}
          <div>
            <h2 className="mb-4 text-lg font-semibold text-white">
              Booking History
            </h2>

            {rides.length === 0 ? (
              <div className="rounded-xl border border-border-subtle bg-surface-850 p-10 text-center">
                <Car className="mx-auto mb-3 h-10 w-10 text-zinc-500" />
                <p className="text-zinc-400">
                  No ride history found for this passenger.
                </p>
              </div>
            ) : (
              <div className="space-y-4">

                {rides.map((booking) => (
                  <div
                    key={booking.id}
                    className="overflow-hidden rounded-xl border border-border-subtle bg-surface-850"
                  >

                    {/* Booking Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle p-3">
                      <div>
                        {/* <p className="text-xs text-zinc-500">
                      
                        </p> */}

                        <h3 className="mt-1 font-semibold text-white text-[12px]">
                           Booking Reference  :   {booking.booking_reference}
                        </h3>

                        <p className="mt-1 text-xs text-zinc-500">
                          Booking ID: #{booking.id}
                        </p>
                      </div>

                      {statusBadge(booking.status)}
                    </div>

                    <div className="space-y-5 p-5">

                      {/* Route */}
                      <div className="grid gap-5 md:grid-cols-2">

                        <div className="flex gap-3">
                          <div className="mt-1 text-emerald-400">
                            <MapPin className="h-5 w-5" />
                          </div>

                          <div>
                            <p className="text-xs text-zinc-500">
                              Pickup Location
                            </p>

                            <p className="mt-1  font-medium text-white text-[12px]">
                              {booking.ride?.from_address || 'N/A'}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <div className="mt-1 text-red-400">
                            <MapPin className="h-5 w-5" />
                          </div>

                          <div>
                            <p className="text-xs text-zinc-500">
                              Drop Location
                            </p>

                            <p className="mt-1 text-[12px] font-medium text-white">
                              {booking.ride?.to_address || 'N/A'}
                            </p>
                          </div>
                        </div>

                      </div>

                      {/* Travel Details */}
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

                        <InfoItem
                          icon={Calendar}
                          label="Travel Date"
                          value={formatDate(booking.ride?.departure_date)}
                        />

                        <InfoItem
                          icon={Clock}
                          label="Departure Time"
                          value={booking.ride?.departure_time || 'N/A'}
                        />

                        <InfoItem
                          icon={Users}
                          label="Seats Booked"
                          value={booking.seats_requested}
                        />

                        <InfoItem
                          icon={Route}
                          label="Total Distance"
                          value={`${booking.ride?.total_distance_km || 0} KM`}
                        />

                      </div>

                      {/* Payment Details */}
                      <div>
                        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                          <IndianRupee className="h-4 w-4 text-accent" />
                          Payment Details
                        </h3>

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

                          <InfoItem
                            icon={IndianRupee}
                            label="Price Per Seat"
                            value={`₹${formatAmount(booking.ride?.price_per_seat)}`}
                          />

                          <InfoItem
                            icon={IndianRupee}
                            label="Subtotal"
                            value={`₹${formatAmount(booking.subtotal)}`}
                          />

                          <InfoItem
                            icon={IndianRupee}
                            label="Service Fee"
                            value={`₹${formatAmount(booking.service_fee)}`}
                          />

                          <div className="rounded-lg border border-accent/20 bg-accent/10 p-4">
                            <p className="text-xs text-zinc-400">
                              Total Amount
                            </p>

                            <p className="mt-2 text-[12px] font-bold text-accent">
                              ₹{formatAmount(booking.total_amount)}
                            </p>
                          </div>

                        </div>
                      </div>

                      {/* Passenger Note */}
                      {booking.passenger_note && (
                        <div className="rounded-lg bg-surface-800/70 p-4">
                          <p className="flex items-center gap-2 text-xs text-zinc-500">
                            <FileText className="h-4 w-4" />
                            Passenger Note
                          </p>

                          <p className="mt-2 text-sm text-white">
                            {booking.passenger_note}
                          </p>
                        </div>
                      )}

                      {/* Booking Timeline */}
                      <div className="border-t border-border-subtle pt-4">
                        <h3 className="mb-3 text-sm font-semibold text-white">
                          Booking Information
                        </h3>

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

                          <InfoItem
                            icon={Calendar}
                            label="Booking Created"
                            value={formatDateTime(booking.created_at)}
                          />

                          <InfoItem
                            icon={CheckCircle}
                            label="Confirmed At"
                            value={formatDateTime(booking.confirmed_at)}
                          />

                          <InfoItem
                            icon={Clock}
                            label="Completed At"
                            value={formatDateTime(booking.completed_at)}
                          />

                        </div>
                      </div>

                    </div>
                  </div>
                ))}

              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

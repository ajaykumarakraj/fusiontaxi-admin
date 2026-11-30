
import {
  Activity,
  Car,
  // DollarSign,
  Users,
  AlertCircle,
  Navigation,
} from 'lucide-react'
// import { Link } from 'react-router-dom'
import { StatCard } from '../components/ui/StatCard'
// import { StatusBadge } from '../components/ui/StatusBadge'
// import { MiniBarChart } from '../components/ui/MiniBarChart'
// import {
//   // rides,
//   revenueChart,
//   ridesChart,
//   // liveTrips,
// } from '../data/mockData'
import api from '../api/BaseUlr'
import { useEffect, useState } from 'react'

interface DashboardData {
  bookings: {
    pending: number
  }
  drivers: {
    active: number
  }
  kyc: {
    pending: number
  }
  rides: {
    total: number
    today: number
    completed_today: number
    cancelled_today: number
    upcoming: number
  }
  users: {
    total: number
  }
}

// const initialDashboardData: DashboardData = {
//   bookings: { pending: 0 },
//   drivers: { active: 0 },
//   kyc: { pending: 0 },
//   rides: {
//     total: 0,
//     today: 0,
//     completed_today: 0,
//     cancelled_today: 0,
//     upcoming: 0,
//   },
//   users: { total: 0 },
// }

export function Dashboard() {
 const [dashboardData, setDashboardData] =
  useState<DashboardData>({
    bookings: { pending: 0 },
    drivers: { active: 0 },
    kyc: { pending: 0 },
    rides: {
      total: 0,
      today: 0,
      completed_today: 0,
      cancelled_today: 0,
      upcoming: 0,
    },
    users: { total: 0 },
  });

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getData()
  }, [])

  const getData = async () => {
  try {
    const response = await api.get('admin/dashboard');

    console.log('Dashboard API:', response.data);

    // Actual dashboard object
    const dashboard = response.data?.data?.data ?? response.data?.data;

    if (dashboard) {
      setDashboardData(dashboard);
    }

  } catch (error) {
    console.error('Dashboard API Error:', error);
  } finally {
    setLoading(false);
  }
};

  // const recentRides = rides.slice(0, 5)
console.log("dashboardData",dashboardData)
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Real-time overview of FusionTaxi operations
        </p>
      </div>

      {/* Dashboard Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      <StatCard
  title="Total users"
  value={dashboardData.users.total.toLocaleString()}
  icon={Users}
/>

<StatCard
  title="Active drivers"
  value={String(dashboardData.drivers.active)}
  icon={Car}
  accent
/>

<StatCard
  title="Rides today"
  value={String(dashboardData.rides.today)}
  icon={Activity}
/>

<StatCard
  title="Upcoming rides"
  value={String(dashboardData.rides.upcoming)}
  icon={Navigation}
/>

<StatCard
  title="Pending KYC"
  value={String(dashboardData.kyc.pending)}
  icon={AlertCircle}
/>
      </div>

      {/* Additional Statistics */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
          <p className="text-sm text-zinc-400">Total rides</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            {loading ? '...' : dashboardData.rides.total}
          </h3>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
          <p className="text-sm text-zinc-400">Completed today</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            {loading ? '...' : dashboardData.rides.completed_today}
          </h3>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
          <p className="text-sm text-zinc-400">Cancelled today</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            {loading ? '...' : dashboardData.rides.cancelled_today}
          </h3>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
          <p className="text-sm text-zinc-400">Pending bookings</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            {loading ? '...' : dashboardData.bookings.pending}
          </h3>
        </div>
      </div>

      {/* Charts */}
      {/* <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
          <h2 className="text-sm font-semibold text-white">
            Weekly revenue
          </h2>
          <p className="text-xs text-zinc-500">
            Last 7 days
          </p>
          <MiniBarChart data={revenueChart} />
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
          <h2 className="text-sm font-semibold text-white">
            Ride volume
          </h2>
          <p className="text-xs text-zinc-500">
            Completed & active trips
          </p>
          <MiniBarChart
            data={ridesChart}
            barClassName="bg-sky-500/80"
          />
        </div>
      </div> */}

      {/* Recent Rides and Live Trips */}
      {/* <div className="mt-8 grid gap-6 xl:grid-cols-3"> */}
        {/* <div className="xl:col-span-2 rounded-xl border border-border-subtle bg-surface-850">
          <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
            <h2 className="font-semibold text-white">
              Recent rides
            </h2>
            <Link
              to="/rides"
              className="text-sm font-medium text-accent hover:text-accent-hover"
            >
              View all
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border-subtle text-xs text-zinc-500">
                  <th className="px-5 py-3 font-medium">Reference</th>
                  <th className="px-5 py-3 font-medium">Route</th>
                  <th className="px-5 py-3 font-medium">Fare</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentRides.map((ride) => (
                  <tr
                    key={ride.id}
                    className="border-b border-border-subtle/50 hover:bg-surface-800/50"
                  >
                    <td className="px-5 py-3 font-mono text-xs text-zinc-300">
                      {ride.reference}
                    </td>

                    <td className="max-w-[200px] truncate px-5 py-3 text-zinc-400">
                      {ride.pickup} → {ride.dropoff}
                    </td>

                    <td className="px-5 py-3 text-zinc-200">
                      {ride.fare > 0
                        ? `$${ride.fare.toFixed(2)}`
                        : '—'}
                    </td>

                    <td className="px-5 py-3">
                      <StatusBadge status={ride.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div> */}

        {/* <div className="rounded-xl border border-border-subtle bg-surface-850"> */}
          {/* <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
            <h2 className="font-semibold text-white">
              Live trips
            </h2>

            <Link
              to="/tracking"
              className="text-sm font-medium text-accent hover:text-accent-hover"
            >
              Map view
            </Link>
          </div> */}

          {/* <ul className="divide-y divide-border-subtle">
            {liveTrips.map((trip) => (
              <li key={trip.rideId} className="px-5 py-4">
                <p className="font-mono text-xs text-accent">
                  {trip.reference}
                </p>

                <p className="mt-1 text-sm font-medium text-white">
                  {trip.driverName}
                </p>

                <p className="text-xs text-zinc-500">
                  Passenger: {trip.passengerName}
                </p>

                <div className="mt-3">
                  <div className="flex justify-between text-xs text-zinc-500">
                    <span>Progress</span>
                    <span>{trip.etaMinutes} min ETA</span>
                  </div>

                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-700">
                    <div
                      className="h-full rounded-full bg-accent transition-all"
                      style={{
                        width: `${trip.progressPercent}%`,
                      }}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul> */}
        {/* </div> */}
      {/* </div> */}
    </div>
  )
}

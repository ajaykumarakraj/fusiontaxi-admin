import { Activity, Car, DollarSign, Users, AlertCircle, Navigation } from 'lucide-react'
import { Link } from 'react-router-dom'
import { StatCard } from '../components/ui/StatCard'
import { StatusBadge } from '../components/ui/StatusBadge'
import { MiniBarChart } from '../components/ui/MiniBarChart'
import {
  dashboardStats,
  rides,
  revenueChart,
  ridesChart,
  liveTrips,
} from '../data/mockData'

export function Dashboard() {
  const recentRides = rides.slice(0, 5)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Real-time overview of FusionTaxi operations
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        <StatCard
          title="Total users"
          value={dashboardStats.totalUsers.toLocaleString()}
          change="+12% vs last month"
          icon={Users}
        />
        <StatCard
          title="Active drivers"
          value={String(dashboardStats.activeDrivers)}
          change="+8 online now"
          icon={Car}
          accent
        />
        <StatCard
          title="Rides today"
          value={dashboardStats.ridesToday.toLocaleString()}
          change="+5.2% vs yesterday"
          icon={Activity}
        />
        <StatCard
          title="Revenue today"
          value={`$${dashboardStats.revenueToday.toLocaleString()}`}
          change="+3.1% vs yesterday"
          icon={DollarSign}
          accent
        />
        <StatCard
          title="In progress"
          value={String(dashboardStats.ridesInProgress)}
          icon={Navigation}
        />
        <StatCard
          title="Pending KYC"
          value={String(dashboardStats.pendingVerifications)}
          change="Needs review"
          changePositive={false}
          icon={AlertCircle}
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
          <h2 className="text-sm font-semibold text-white">Weekly revenue</h2>
          <p className="text-xs text-zinc-500">Last 7 days (USD)</p>
          <MiniBarChart data={revenueChart} />
        </div>
        <div className="rounded-xl border border-border-subtle bg-surface-850 p-5">
          <h2 className="text-sm font-semibold text-white">Ride volume</h2>
          <p className="text-xs text-zinc-500">Completed & active trips</p>
          <MiniBarChart data={ridesChart} barClassName="bg-sky-500/80" />
        </div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 rounded-xl border border-border-subtle bg-surface-850">
          <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
            <h2 className="font-semibold text-white">Recent rides</h2>
            <Link to="/rides" className="text-sm font-medium text-accent hover:text-accent-hover">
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
                  <tr key={ride.id} className="border-b border-border-subtle/50 hover:bg-surface-800/50">
                    <td className="px-5 py-3 font-mono text-xs text-zinc-300">{ride.reference}</td>
                    <td className="max-w-[200px] truncate px-5 py-3 text-zinc-400">
                      {ride.pickup} → {ride.dropoff}
                    </td>
                    <td className="px-5 py-3 text-zinc-200">
                      {ride.fare > 0 ? `$${ride.fare.toFixed(2)}` : '—'}
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge status={ride.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface-850">
          <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
            <h2 className="font-semibold text-white">Live trips</h2>
            <Link to="/tracking" className="text-sm font-medium text-accent hover:text-accent-hover">
              Map view
            </Link>
          </div>
          <ul className="divide-y divide-border-subtle">
            {liveTrips.map((trip) => (
              <li key={trip.rideId} className="px-5 py-4">
                <p className="font-mono text-xs text-accent">{trip.reference}</p>
                <p className="mt-1 text-sm font-medium text-white">{trip.driverName}</p>
                <p className="text-xs text-zinc-500">Passenger: {trip.passengerName}</p>
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-zinc-500">
                    <span>Progress</span>
                    <span>{trip.etaMinutes} min ETA</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-700">
                    <div
                      className="h-full rounded-full bg-accent transition-all"
                      style={{ width: `${trip.progressPercent}%` }}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

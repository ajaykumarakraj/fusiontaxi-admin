import { MapPin, RefreshCw } from 'lucide-react'
import { PageHeader } from '../components/ui/PageHeader'
import { liveTrips } from '../data/mockData'

export function TrackingPage() {
  return (
    <div>
      <PageHeader
        title="Live tracking"
        description="Real-time driver locations and active trip progress"
        actions={
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-surface-800 px-3 py-2 text-sm text-zinc-300 hover:bg-surface-700"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="relative lg:col-span-2">
          <div className="flex aspect-[16/10] min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-surface-850">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `
                  linear-gradient(#262626 1px, transparent 1px),
                  linear-gradient(90deg, #262626 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px',
              }}
            />
            <MapPin className="relative z-10 h-12 w-12 text-accent" />
            <p className="relative z-10 mt-3 text-sm font-medium text-zinc-300">Map integration ready</p>
            <p className="relative z-10 mt-1 max-w-sm px-4 text-center text-xs text-zinc-500">
              Connect Google Maps, Mapbox, or Leaflet when wiring Laravel WebSockets /
              location streams.
            </p>

            {liveTrips.map((trip, i) => (
              <div
                key={trip.rideId}
                className="absolute z-20 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-black shadow-lg shadow-accent/30"
                style={{
                  left: `${28 + i * 22}%`,
                  top: `${40 + i * 12}%`,
                }}
                title={trip.reference}
              >
                {i + 1}
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-zinc-600">
            Mock coordinates: {liveTrips.map((t) => `${t.lat}, ${t.lng}`).join(' · ')}
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-white">Active trips ({liveTrips.length})</h2>
          {liveTrips.map((trip) => (
            <div
              key={trip.rideId}
              className="rounded-xl border border-border-subtle bg-surface-850 p-4"
            >
              <p className="font-mono text-xs text-accent">{trip.reference}</p>
              <div className="mt-2 space-y-1 text-sm">
                <p>
                  <span className="text-zinc-500">Driver:</span>{' '}
                  <span className="text-zinc-200">{trip.driverName}</span>
                </p>
                <p>
                  <span className="text-zinc-500">Passenger:</span>{' '}
                  <span className="text-zinc-200">{trip.passengerName}</span>
                </p>
              </div>
              <p className="mt-2 text-xs text-zinc-500">
                {trip.pickup} → {trip.dropoff}
              </p>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-zinc-500">{trip.progressPercent}% complete</span>
                <span className="font-medium text-accent">{trip.etaMinutes} min ETA</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-700">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-amber-600"
                  style={{ width: `${trip.progressPercent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

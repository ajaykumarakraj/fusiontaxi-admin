import { PageHeader } from '../components/ui/PageHeader'
import { MiniBarChart } from '../components/ui/MiniBarChart'
import { revenueChart, ridesChart } from '../data/mockData'

export function ReportsPage() {
  return (
    <div>
      <PageHeader
        title="Reports & analytics"
        description="Export KPIs for operations and finance teams"
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface-850 p-6">
          <h2 className="font-semibold text-white">Revenue trend</h2>
          <p className="text-xs text-zinc-500">Weekly gross (USD)</p>
          <MiniBarChart data={revenueChart} />
          <button
            type="button"
            className="mt-4 text-sm font-medium text-accent hover:text-accent-hover"
          >
            Download CSV
          </button>
        </div>
        <div className="rounded-xl border border-border-subtle bg-surface-850 p-6">
          <h2 className="font-semibold text-white">Trip completions</h2>
          <p className="text-xs text-zinc-500">By day</p>
          <MiniBarChart data={ridesChart} barClassName="bg-violet-500/80" />
          <button
            type="button"
            className="mt-4 text-sm font-medium text-accent hover:text-accent-hover"
          >
            Download CSV
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-dashed border-border-default bg-surface-850/50 p-8 text-center">
        <p className="text-sm text-zinc-400">
          Laravel reports API can power custom date ranges, city breakdowns, and driver earnings
          statements.
        </p>
      </div>
    </div>
  )
}

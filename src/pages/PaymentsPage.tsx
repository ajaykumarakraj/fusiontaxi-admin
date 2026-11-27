import { PageHeader } from '../components/ui/PageHeader'
import { StatusBadge } from '../components/ui/StatusBadge'
import { payments as mockPayments } from '../data/mockData'

export function PaymentsPage() {
  const totalPaid = mockPayments
    .filter((p) => p.status === 'paid')
    .reduce((s, p) => s + p.amount, 0)

  return (
    <div>
      <PageHeader
        title="Payments"
        description="Transactions, refunds, and payout reconciliation"
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border-subtle bg-surface-850 p-4">
          <p className="text-xs text-zinc-500">Collected (sample)</p>
          <p className="mt-1 text-2xl font-semibold text-white">${totalPaid.toFixed(2)}</p>
        </div>
        <div className="rounded-xl border border-border-subtle bg-surface-850 p-4">
          <p className="text-xs text-zinc-500">Pending</p>
          <p className="mt-1 text-2xl font-semibold text-amber-400">1</p>
        </div>
        <div className="rounded-xl border border-border-subtle bg-surface-850 p-4">
          <p className="text-xs text-zinc-500">Refunds (7d)</p>
          <p className="mt-1 text-2xl font-semibold text-zinc-300">0</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface-850">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border-subtle bg-surface-800/50 text-xs text-zinc-500">
              <th className="px-5 py-3 font-medium">Payment ID</th>
              <th className="px-5 py-3 font-medium">Ride</th>
              <th className="px-5 py-3 font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Method</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {mockPayments.map((pay) => (
              <tr key={pay.id} className="border-b border-border-subtle/50 hover:bg-surface-800/30">
                <td className="px-5 py-4 font-mono text-xs text-zinc-400">{pay.id}</td>
                <td className="px-5 py-4 font-mono text-xs text-accent">{pay.rideReference}</td>
                <td className="px-5 py-4 font-medium text-white">
                  ${pay.amount.toFixed(2)} {pay.currency}
                </td>
                <td className="px-5 py-4 capitalize text-zinc-400">{pay.method}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={pay.status} />
                </td>
                <td className="px-5 py-4 text-zinc-500">
                  {new Date(pay.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

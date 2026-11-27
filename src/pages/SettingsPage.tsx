import { PageHeader } from '../components/ui/PageHeader'

export function SettingsPage() {
  return (
    <div>
      <PageHeader
        title="Settings"
        description="Platform configuration — connect Laravel when backend is ready"
      />

      <div className="max-w-2xl space-y-6">
        <section className="rounded-xl border border-border-subtle bg-surface-850 p-6">
          <h2 className="text-sm font-semibold text-white">API connection</h2>
          <p className="mt-1 text-xs text-zinc-500">
            Set <code className="text-accent">VITE_API_URL</code> in{' '}
            <code className="text-zinc-400">.env</code> to your Laravel API base.
          </p>
          <label className="mt-4 block text-xs font-medium text-zinc-400">
            API base URL
            <input
              readOnly
              value="http://localhost:8000/api"
              className="mt-1 w-full rounded-lg border border-border-subtle bg-surface-800 px-3 py-2 text-sm text-zinc-300"
            />
          </label>
        </section>

        <section className="rounded-xl border border-border-subtle bg-surface-850 p-6">
          <h2 className="text-sm font-semibold text-white">Pricing & zones</h2>
          <p className="mt-1 text-xs text-zinc-500">Base fare, per-km rate, surge rules (UI placeholder).</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="text-xs text-zinc-400">
              Base fare (USD)
              <input
                type="number"
                defaultValue={3.5}
                className="mt-1 w-full rounded-lg border border-border-subtle bg-surface-800 px-3 py-2 text-sm"
              />
            </label>
            <label className="text-xs text-zinc-400">
              Per km (USD)
              <input
                type="number"
                defaultValue={1.2}
                step={0.1}
                className="mt-1 w-full rounded-lg border border-border-subtle bg-surface-800 px-3 py-2 text-sm"
              />
            </label>
          </div>
          <button
            type="button"
            className="mt-4 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-black hover:bg-accent-hover"
          >
            Save changes
          </button>
        </section>

        <section className="rounded-xl border border-border-subtle bg-surface-850 p-6">
          <h2 className="text-sm font-semibold text-white">Notifications</h2>
          <label className="mt-4 flex items-center gap-3 text-sm text-zinc-300">
            <input type="checkbox" defaultChecked className="rounded border-zinc-600 bg-surface-800" />
            Email admins on new driver verification requests
          </label>
          <label className="mt-3 flex items-center gap-3 text-sm text-zinc-300">
            <input type="checkbox" defaultChecked className="rounded border-zinc-600 bg-surface-800" />
            Alert on cancelled rides above threshold
          </label>
        </section>
      </div>
    </div>
  )
}

import { Bell, Menu, Search } from 'lucide-react'

interface HeaderProps {
  sidebarCollapsed: boolean
  onMenuClick: () => void
}

export function Header({ sidebarCollapsed, onMenuClick }: HeaderProps) {
  const marginClass = sidebarCollapsed ? 'lg:pl-[4.5rem]' : 'lg:pl-64'

  return (
    <header
      className={`sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border-subtle bg-surface-950/80 px-4 backdrop-blur-md sm:px-6 ${marginClass}`}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-zinc-400 hover:bg-surface-800 lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden sm:flex sm:items-center sm:gap-2">
          <Search className="h-4 w-4 text-zinc-500" />
          <input
            type="search"
            placeholder="Search rides, users, drivers…"
            className="w-64 bg-transparent text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none md:w-80"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="relative rounded-lg p-2 text-zinc-400 hover:bg-surface-800 hover:text-zinc-200"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
        </button>
        <div className="flex items-center gap-3 border-l border-border-subtle pl-3">
          {/* <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-white">Sarah Admin</p>
            <p className="text-xs text-zinc-500">Super Admin</p>
          </div> */}
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent to-amber-600 text-sm font-semibold text-black">
            SA
          </div>
        </div>
      </div>
    </header>
  )
}

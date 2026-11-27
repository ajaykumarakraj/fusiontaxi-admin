import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'

export function AdminLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const mainOffset = sidebarCollapsed ? 'lg:pl-[4.5rem]' : 'lg:pl-64'

  return (
    <div className="min-h-screen bg-surface-950">
      <div
        className={`lg:contents ${mobileOpen ? '' : 'pointer-events-none lg:pointer-events-auto'}`}
      >
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((c) => !c)}
          className={`${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        />
      </div>

      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div className={`${mainOffset} transition-all duration-300`}>
        <Header
          sidebarCollapsed={sidebarCollapsed}
          onMenuClick={() => setMobileOpen((o) => !o)}
        />
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

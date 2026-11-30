
import { NavLink, useNavigate } from 'react-router-dom'
import {
  Car,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  UserCircle,
  LogOut,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

const navSections = [
  {
    label: 'Overview',
    items: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
    ],
  },
  {
    label: 'People',
    items: [
      { to: '/drivers', label: 'Drivers', icon: Car },
      { to: '/passengers', label: 'Passengers', icon: UserCircle },
    ],
  },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  className?: string
}

export function Sidebar({
  collapsed,
  onToggle,
  className = '',
}: SidebarProps) {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    if (loggingOut) return

    try {
      setLoggingOut(true)

      await logout()

      navigate('/login', { replace: true })
    } catch (error) {
      console.error('Logout failed:', error)
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-border-subtle bg-surface-900 transition-all duration-300 ${
        collapsed ? 'w-[4.5rem]' : 'w-64'
      } ${className}`}
    >
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-border-subtle px-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent font-bold text-black">
          FT
        </div>

        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              FusionTaxi
            </p>
            {/* <p className="truncate text-xs text-zinc-500">
              Admin Console
            </p> */}
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-4">
        {navSections.map((section) => (
          <div key={section.label} className="mb-6">
            {!collapsed && (
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                {section.label}
              </p>
            )}

            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-accent-muted text-accent'
                          : 'text-zinc-400 hover:bg-surface-800 hover:text-zinc-200'
                      }`
                    }
                    title={collapsed ? item.label : undefined}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    {!collapsed && <span>{item.label}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="border-t border-border-subtle px-2 py-3">
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          title={collapsed ? 'Logout' : undefined}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
        >
          <LogOut className="h-5 w-5 shrink-0" />

          {!collapsed && (
            <span>
              {loggingOut ? 'Logging out...' : 'Logout'}
            </span>
          )}
        </button>
      </div>

      {/* Collapse */}
      <button
        type="button"
        onClick={onToggle}
        className="mx-2 mb-4 flex items-center justify-center gap-2 rounded-lg border border-border-subtle py-2 text-xs text-zinc-500 hover:bg-surface-800 hover:text-zinc-300"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}

        {!collapsed && <span>Collapse</span>}
      </button>
    </aside>
  )
}

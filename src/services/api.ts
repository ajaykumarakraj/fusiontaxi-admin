/**
 * API layer — swap mock implementations with Laravel fetch calls when ready.
 * Set VITE_API_URL in .env (e.g. http://localhost:8000/api)
 */

const API_BASE = import.meta.env.VITE_API_URL ?? ''

export async function apiGet<T>(path: string): Promise<T> {
  if (!API_BASE) {
    throw new Error('API not configured — using mock data in pages')
  }
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { Accept: 'application/json' },
    credentials: 'include',
  })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json() as Promise<T>
}

/** Example endpoints for Laravel integration */
export const endpoints = {
  dashboard: '/admin/dashboard',
  users: '/admin/users',
  drivers: '/admin/drivers',
  passengers: '/admin/passengers',
  rides: '/admin/rides',
  tracking: '/admin/tracking/live',
  payments: '/admin/payments',
} as const

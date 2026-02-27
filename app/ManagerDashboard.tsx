'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

type Profile = {
  id: string
  full_name: string | null
  role: string
  company_id: string
}

type Route = {
  id: string
  date: string
  status: string
}

export function ManagerDashboard({ profile }: { profile: Profile }) {
  const [routes, setRoutes] = useState<Route[]>([])
  const [address, setAddress] = useState('')
  const [routeId, setRouteId] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const supabase = createClient()

  useEffect(() => {
    async function fetchRoutes() {
      const { data } = await supabase
        .from('routes')
        .select('id, date, status')
        .order('date', { ascending: false })
        .limit(50)
      setRoutes(data ?? [])
    }
    fetchRoutes()
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!address.trim() || !routeId) return
    setLoading(true)
    setMessage(null)

    try {
      const { error } = await supabase.from('deliveries').insert({
        route_id: routeId,
        address: address.trim(),
        status: 'pending',
      })
      if (error) throw error
      setMessage({ type: 'success', text: 'Delivery added successfully.' })
      setAddress('')
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to add delivery',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-zinc-50 px-4 py-6 dark:bg-zinc-950 sm:py-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Dashboard
        </h1>
        <p className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
          Welcome, {profile.full_name ?? 'Manager'}.
        </p>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Add new delivery
          </h2>
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="route_id" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Route
              </label>
              <select
                id="route_id"
                value={routeId}
                onChange={(e) => setRouteId(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3 text-base focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-800"
              >
                <option value="">Select a route</option>
                {routes.map((r) => (
                  <option key={r.id} value={r.id}>
                    {new Date(r.date).toLocaleDateString()} — {r.status}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Address
              </label>
              <input
                id="address"
                type="text"
                placeholder="e.g. 123 Main St, City, State"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3 text-base placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:placeholder:text-zinc-500"
              />
            </div>

            {message && (
              <p
                className={`rounded-lg px-3 py-2 text-sm ${
                  message.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200'
                    : 'bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-200'
                }`}
              >
                {message.text}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600 sm:w-auto sm:px-6"
            >
              {loading ? 'Adding...' : 'Add delivery'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

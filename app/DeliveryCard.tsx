'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

type Delivery = {
  id: string
  address: string
  status: string
  route_id: string
}

function getMapsUrl(address: string): string {
  const encoded = encodeURIComponent(address)
  return `https://www.google.com/maps/search/?api=1&query=${encoded}`
}

export function DeliveryCard({ delivery }: { delivery: Delivery }) {
  const [loading, setLoading] = useState(false)
  const [delivered, setDelivered] = useState(false)
  const supabase = createClient()

  async function handleMarkDelivered() {
    setLoading(true)
    try {
      const { error } = await supabase
        .from('deliveries')
        .update({ status: 'delivered' })
        .eq('id', delivery.id)
      if (error) throw error
      setDelivered(true)
    } catch {
      setLoading(false)
    }
  }

  if (delivered) return null

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <p className="text-base font-medium text-zinc-900 dark:text-zinc-50">
        {delivery.address}
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <a
          href={getMapsUrl(delivery.address)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-4 w-4"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Navigate
        </a>
        <button
          type="button"
          onClick={handleMarkDelivered}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600"
        >
          {loading ? (
            'Updating...'
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              Mark as Delivered
            </>
          )}
        </button>
      </div>
    </div>
  )
}

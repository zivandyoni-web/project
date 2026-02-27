import { createClient } from '@/lib/supabase/server'
import { DeliveryCard } from './DeliveryCard'

type Profile = {
  id: string
  full_name: string | null
  role: string
  company_id: string
}

type Delivery = {
  id: string
  address: string
  status: string
  route_id: string
}

export async function DriverDashboard({ profile }: { profile: Profile }) {
  const supabase = await createClient()

  // Fetch routes for this driver, then deliveries on those routes with status pending
  const { data: routes } = await supabase
    .from('routes')
    .select('id')
    .eq('driver_id', profile.id)

  const routeIds = (routes ?? []).map((r) => r.id)
  let deliveries: Delivery[] = []

  if (routeIds.length > 0) {
    const { data } = await supabase
      .from('deliveries')
      .select('id, address, status, route_id')
      .in('route_id', routeIds)
      .eq('status', 'pending')
      .order('route_id')
    deliveries = data ?? []
  }

  return (
    <div className="bg-zinc-50 px-4 py-6 dark:bg-zinc-950 sm:py-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          My Deliveries
        </h1>
        <p className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
          Welcome, {profile.full_name ?? 'Driver'}. You have {deliveries.length} pending delivery
          {deliveries.length !== 1 ? 'ies' : ''}.
        </p>

        {deliveries.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-zinc-500 dark:text-zinc-400">
              No pending deliveries. Check back later.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {deliveries.map((d) => (
              <li key={d.id}>
                <DeliveryCard delivery={d} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

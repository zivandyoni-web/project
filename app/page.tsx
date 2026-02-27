import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ManagerDashboard } from './ManagerDashboard'
import { DriverDashboard } from './DriverDashboard'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('users')
    .select('id, full_name, role, company_id')
    .eq('id', user.id)
    .single()

  if (!profile) {
    return (
      <div className="bg-zinc-50 px-4 py-8 dark:bg-zinc-950">
        <div className="mx-auto max-w-2xl rounded-xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-800 dark:bg-amber-900/20">
          <h2 className="text-lg font-semibold text-amber-900 dark:text-amber-100">
            Profile not found
          </h2>
          <p className="mt-2 text-sm text-amber-800 dark:text-amber-200">
            Your account is not yet set up in the system. Please contact your
            administrator to get access.
          </p>
        </div>
      </div>
    )
  }

  if (profile.role === 'manager') {
    return <ManagerDashboard profile={profile} />
  }

  if (profile.role === 'driver') {
    return <DriverDashboard profile={profile} />
  }

  return (
    <div className="bg-zinc-50 px-4 py-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-zinc-600 dark:text-zinc-400">
          Unknown role. Contact your administrator.
        </p>
      </div>
    </div>
  )
}

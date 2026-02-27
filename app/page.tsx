export default function Dashboard() {
  return (
    <div className="bg-zinc-50 px-4 py-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Dashboard
        </h1>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Active Routes
            </h3>
            <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              —
            </p>
            <p className="mt-1 text-xs text-zinc-400">Today</p>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Pending Deliveries
            </h3>
            <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              —
            </p>
            <p className="mt-1 text-xs text-zinc-400">Awaiting completion</p>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Completed Today
            </h3>
            <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              —
            </p>
            <p className="mt-1 text-xs text-zinc-400">Delivered</p>
          </div>
        </div>
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-medium text-zinc-900 dark:text-zinc-50">
            Recent Activity
          </h2>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
            No recent activity. Connect your data to see routes and deliveries
            here.
          </p>
        </div>
      </div>
    </div>
  );
}

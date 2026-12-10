import { NuqsAdapter } from 'nuqs/adapters/react-router/v8'
import { Outlet } from 'react-router'

export function AppLayout() {
  return (
    <NuqsAdapter>
      <header>
        <h1>Fintools</h1>
      </header>
      <main>
        <Outlet />
      </main>
    </NuqsAdapter>
  )
}

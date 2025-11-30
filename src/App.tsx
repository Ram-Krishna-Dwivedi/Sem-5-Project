import { AppShell } from '@/components/layout/AppShell'
import { Dashboard } from '@/views/Dashboard'

function App() {
  // For now, we'll render the dashboard as the default view
  // In a real app, this would be handled by a router
  return (
    <AppShell>
      <Dashboard />
    </AppShell>
  )
}

export default App

import { createFileRoute, Outlet } from '@tanstack/react-router'

// Pathless layout example — wraps children without adding to URL
export const Route = createFileRoute('/lab')({
  beforeLoad: () => ({
    context: {
      labMode: true,
      theme: 'advanced',
    },
  }),
  component: () => (
    <div>
      <div className="card" style={{ marginBottom: '1rem', borderColor: 'var(--accent)' }}>
        <strong>Pathless Lab Layout</strong> — provides shared context to all /lab/* routes
      </div>
      <Outlet />
    </div>
  ),
})

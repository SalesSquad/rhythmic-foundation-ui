import { createFileRoute, Outlet } from '@tanstack/react-router'

// Both child routes share the same URL state and context.
export const Route = createFileRoute('/lab')({
  validateSearch: (search: Record<string, unknown>) => {
    const experiment = search.experiment
    const speed = typeof search.speed === 'number' ? search.speed : NaN
    return {
      experiment: experiment === 'visual' || experiment === 'mutation' ? experiment : 'groove',
      speed: Number.isFinite(speed) ? Math.min(150, Math.max(0, Math.round(speed))) : 100,
    }
  },
  beforeLoad: () => ({
    labMode: true,
    theme: 'advanced',
  }),
  component: () => (
    <div>
      <div className="card" style={{ marginBottom: '1rem', borderColor: 'var(--accent)' }}>
        <strong>Lab Layout</strong> — provides shared context to all /lab/* routes
      </div>
      <Outlet />
    </div>
  ),
})

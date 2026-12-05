import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/error-demo')({
  loader: async () => {
    // Intentionally throw to demonstrate error boundary
    throw new Error('Intentional loader error for demo')
  },
  errorComponent: ({ error, reset }) => (
    <div className="card" style={{ borderColor: '#ff4444' }}>
      <h2>Route Error Boundary</h2>
      <p>{error instanceof Error ? error.message : 'Unable to load this page.'}</p>
      <button onClick={reset} style={{ marginTop: '1rem' }}>Try again</button>
    </div>
  ),
  component: () => <div>This should not render</div>,
})

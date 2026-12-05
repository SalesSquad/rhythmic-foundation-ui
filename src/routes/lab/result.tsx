import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/lab/result')({
  component: Result,
})

function Result() {
  const search = Route.useSearch()
  const context = Route.useRouteContext()

  return (
    <div className="card">
      <h2>Lab Result</h2>
      <p>Nested under the /lab layout. Search and context inherited.</p>
      <pre>{JSON.stringify({ search, context }, null, 2)}</pre>
      <Link to="/lab" search={search}>← Back to lab</Link>
    </div>
  )
}

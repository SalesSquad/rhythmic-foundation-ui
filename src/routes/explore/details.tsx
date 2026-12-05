import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/explore/details')({
  component: Details,
})

function Details() {
  const search = Route.useSearch() // inherits from parent

  return (
    <div className="card">
      <h2>Nested Route — Details</h2>
      <p>This route is nested under /explore. Search params are inherited and still fully typed.</p>
      <pre>{JSON.stringify(search, null, 2)}</pre>
      <Link to="/explore" search={search}>← Back to explore</Link>
    </div>
  )
}

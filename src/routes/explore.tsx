import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import React from 'react'

export const Route = createFileRoute('/explore')({
  validateSearch: (search: Record<string, unknown>) => ({
    genre: (search.genre as string) || 'cyber',
    intensity: Number(search.intensity ?? 70),
    view: (search.view as 'grid' | 'list') || 'grid',
  }),
  loaderDeps: ({ search }) => ({ genre: search.genre, intensity: search.intensity }),
  loader: async ({ deps }) => {
    // Simulate loading adaptive data based on search params
    await new Promise(r => setTimeout(r, 100))
    return {
      suggestions: [
        `Expand ${deps.genre} groove at ${deps.intensity}% intensity`,
        'Generate genre mutation',
        'Create visual concept',
      ],
      timestamp: new Date().toISOString(),
    }
  },
  component: Explore,
})

function Explore() {
  const search = Route.useSearch()
  const data = Route.useLoaderData()
  const navigate = useNavigate({ from: '/explore' })

  return (
    <div className="card">
      <h1>Explore TanStack Router Features</h1>
      <p>Type-safe search params, loaders, and navigation — all adapted to the user.</p>

      <div style={{ margin: '1.5rem 0' }}>
        <label>Genre (search param): </label>
        <select
          value={search.genre}
          onChange={(e) =>
            navigate({ search: (prev) => ({ ...prev, genre: e.target.value }) })
          }
        >
          <option value="cyber">Cyber</option>
          <option value="warm">Warm</option>
          <option value="magenta">Magenta</option>
          <option value="techno">Techno</option>
          <option value="trap">Trap</option>
        </select>

        <label style={{ marginLeft: '1rem' }}>Intensity: {search.intensity}</label>
        <input
          type="range"
          min="0"
          max="100"
          value={search.intensity}
          onChange={(e) =>
            navigate({ search: (prev) => ({ ...prev, intensity: +e.target.value }) })
          }
        />

        <label style={{ marginLeft: '1rem' }}>View: </label>
        <button onClick={() => navigate({ search: (prev) => ({ ...prev, view: search.view === 'grid' ? 'list' : 'grid' }) })}>
          Switch to {search.view === 'grid' ? 'List' : 'Grid'}
        </button>
      </div>

      <h3>Loader Data (cached, depends on search)</h3>
      <ul>
        {data.suggestions.map((s, i) => <li key={i}>{s}</li>)}
      </ul>
      <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>Loaded at: {data.timestamp}</p>

      <div style={{ marginTop: '2rem' }}>
        <Link to="/explore/details" search={search}>Go to nested details (inherits search)</Link>
      </div>
    </div>
  )
}

import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import React from 'react'

export const Route = createFileRoute('/lab/')({
  loaderDeps: ({ search }) => ({ experiment: search.experiment }),
  loader: async ({ deps }) => {
    await new Promise(r => setTimeout(r, 300)) // simulate
    return {
      result: `Experiment "${deps.experiment}" ready`,
      variants: ['A', 'B', 'C'],
    }
  },
  pendingComponent: () => (
    <div className="card">
      <p>Loading experiment… (pendingComponent)</p>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="card" style={{ borderColor: '#ff4444' }}>
      <h3>Lab Error</h3>
      <p>{error instanceof Error ? error.message : 'Unable to load this page.'}</p>
    </div>
  ),
  component: LabIndex,
})

function LabIndex() {
  const search = Route.useSearch()
  const data = Route.useLoaderData()
  const navigate = useNavigate({ from: '/lab' })
  const context = Route.useRouteContext()

  return (
    <div className="card">
      <h1>Advanced Lab</h1>
      <p>Demonstrates: search validation, pendingComponent, errorComponent, route context, loaders.</p>

      <p style={{ margin: '1rem 0', fontSize: '0.9rem' }}>
        Context from parent: labMode={String(context.labMode)}, theme={context.theme}
      </p>

      <div>
        <label>Experiment: </label>
        <select
          value={search.experiment}
          onChange={(e) => navigate({ search: (prev) => ({ ...prev, experiment: e.target.value }) })}
        >
          <option value="groove">Groove</option>
          <option value="visual">Visual</option>
          <option value="mutation">Mutation</option>
        </select>

        <label style={{ marginLeft: '1rem' }}>Speed: {search.speed}</label>
        <input
          type="range"
          min="0"
          max="150"
          value={search.speed}
          onChange={(e) => navigate({ search: (prev) => ({ ...prev, speed: +e.target.value }) })}
        />
      </div>

      <h3 style={{ marginTop: '1.5rem' }}>Loader Result</h3>
      <p>{data.result}</p>
      <ul>{data.variants.map(v => <li key={v}>Variant {v}</li>)}</ul>

      <div style={{ marginTop: '1.5rem' }}>
        <Link to="/lab/result" search={search} preload="intent">View result (prefetched)</Link>
      </div>
    </div>
  )
}

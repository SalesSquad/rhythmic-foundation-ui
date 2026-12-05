import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import React from 'react'

export const Route = createRootRoute({
  component: () => (
    <div className="adaptive-grid">
      <aside className="card user-prefs">
        <h2>Navigation</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
          <Link to="/" activeProps={{ style: { fontWeight: 'bold', color: 'var(--accent)' } }}>Home</Link>
          <Link to="/explore" search={{ genre: 'cyber', intensity: 70, view: 'grid' }} preload="intent" activeProps={{ style: { fontWeight: 'bold', color: 'var(--accent)' } }}>Explore</Link>
          <Link to="/lab" search={{ experiment: 'groove', speed: 100 }} preload="intent" activeProps={{ style: { fontWeight: 'bold', color: 'var(--accent)' } }}>Lab (Advanced)</Link>
          <Link to="/error-demo" preload="intent">Error Demo</Link>
        </nav>
        <hr style={{ margin: '1.5rem 0', opacity: 0.2 }} />
        <h2>Your Vibe</h2>
        <UserPreferences />
      </aside>
      <main>
        <Outlet />
      </main>
      <aside className="card">
        <h3>Advanced Features Active</h3>
        <ul style={{ marginTop: '1rem', lineHeight: 1.6, fontSize: '0.9rem' }}>
          <li>Error & not-found boundaries</li>
          <li>Pending components</li>
          <li>Route context inheritance</li>
          <li>Shared search validation</li>
          <li>Nested layouts</li>
          <li>Prefetch on intent</li>
          <li>Type-safe everything</li>
        </ul>
      </aside>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="card" style={{ borderColor: '#ff4444' }}>
      <h2>Root Error Boundary</h2>
      <p>{error instanceof Error ? error.message : 'Unable to load this page.'}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="card">
      <h2>404 — Not Found</h2>
      <p>This route doesn't exist in the Rhythmic Foundation.</p>
      <Link to="/">Go home</Link>
    </div>
  ),
})

function UserPreferences() {
  const [intensity, setIntensity] = React.useState(70)
  const [style, setStyle] = React.useState('cyber')
  const [adaptive, setAdaptive] = React.useState(true)

  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', style === 'cyber' ? '#00f0ff' : style === 'warm' ? '#ffaa00' : '#ff00aa')
    if (adaptive) {
      const hour = new Date().getHours()
      if (hour < 6 || hour > 20) document.documentElement.style.setProperty('--bg', '#050508')
    }
  }, [style, adaptive, intensity])

  return (
    <>
      <label>Intensity: {intensity}%</label>
      <input type="range" min="0" max="100" value={intensity} onChange={e => setIntensity(+e.target.value)} />
      <label>Visual Style</label>
      <select value={style} onChange={e => setStyle(e.target.value)}>
        <option value="cyber">Cyber Cyan</option>
        <option value="warm">Warm Gold</option>
        <option value="magenta">Magenta Pulse</option>
      </select>
      <label style={{ marginTop: '1rem' }}>
        <input type="checkbox" checked={adaptive} onChange={e => setAdaptive(e.target.checked)} /> Adaptive UI
      </label>
    </>
  )
}

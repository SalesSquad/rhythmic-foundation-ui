import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import React from 'react'

export const Route = createRootRoute({
  component: () => (
    <div className="adaptive-grid">
      <aside className="card user-prefs">
        <h2>Navigation</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
          <Link to="/" activeProps={{ style: { fontWeight: 'bold', color: 'var(--accent)' } }}>Home</Link>
          <Link to="/explore" activeProps={{ style: { fontWeight: 'bold', color: 'var(--accent)' } }}>Explore Features</Link>
        </nav>
        <hr style={{ margin: '1.5rem 0', opacity: 0.2 }} />
        <h2>Your Vibe</h2>
        <UserPreferences />
      </aside>
      <main>
        <Outlet />
      </main>
      <aside className="card">
        <h3>TanStack Router Highlights</h3>
        <ul style={{ marginTop: '1rem', lineHeight: 1.6, fontSize: '0.9rem' }}>
          <li>100% type-safe navigation & params</li>
          <li>JSON-first search params with validation</li>
          <li>Route loaders + built-in caching</li>
          <li>File-based routing + auto code splitting</li>
          <li>Nested layouts & pathless routes</li>
          <li>Prefetching on intent</li>
          <li>Inherited context & search</li>
          <li>SSR-ready (with TanStack Start / Nitro)</li>
        </ul>
      </aside>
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
      <p style={{ fontSize: '0.8rem', marginTop: '1rem', opacity: 0.7 }}>
        UI adapts to preferences, screen size, and time of day.
      </p>
    </>
  )
}

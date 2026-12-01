import { createRootRoute, Outlet } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: () => (
    <div className="adaptive-grid">
      <aside className="card user-prefs">
        <h2>Your Vibe</h2>
        <UserPreferences />
      </aside>
      <main>
        <Outlet />
      </main>
      <aside className="card">
        <h3>Bigger Picture</h3>
        <ul style={{ marginTop: '1rem', lineHeight: 1.6 }}>
          <li>Full tracks & genre mutations</li>
          <li>Live performance concepts</li>
          <li>Visual / audiovisual projects</li>
          <li>Sample packs & tools</li>
          <li>Collaborative challenges</li>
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
      // simple adaptive: adjust based on time or intensity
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
        UI adapts to your preferences, screen size, and (when enabled) time of day.
      </p>
    </>
  )
}

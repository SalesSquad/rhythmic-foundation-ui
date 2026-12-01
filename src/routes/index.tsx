import { createFileRoute } from '@tanstack/react-router'
import React from 'react'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  const visuals = [
    { title: 'Energy Rings', desc: 'Central drum radiating cyan/magenta rings', bg: 'linear-gradient(135deg, #0a0a1a, #1a0033)' },
    { title: 'Futuristic Stage', desc: 'Holographic percussion + laser beams', bg: 'linear-gradient(135deg, #001122, #220033)' },
    { title: 'Fractal Drum', desc: 'Glowing drum head with blue/gold ripples', bg: 'linear-gradient(135deg, #001133, #332200)' },
    { title: 'Sound City', desc: 'Geometric waves becoming a city', bg: 'linear-gradient(135deg, #220011, #001122)' },
  ]

  const [active, setActive] = React.useState(0)

  return (
    <div>
      <div className="visual-hero" style={{ background: visuals[active].bg }}>
        <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', zIndex: 1 }}>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>Rhythmic Foundation</h1>
          <p>{visuals[active].title} — {visuals[active].desc}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
        {visuals.map((v, i) => (
          <button key={i} onClick={() => setActive(i)} style={{ opacity: active === i ? 1 : 0.7 }}>
            {v.title}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h2>Interactive Groove Lab</h2>
        <p style={{ margin: '1rem 0' }}>Start from a drum idea and expand. The UI adapts to your chosen intensity, style, and device.</p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button>Generate Variation</button>
          <button>Mutate Genre</button>
          <button>Export Concept</button>
        </div>
      </div>
    </div>
  )
}

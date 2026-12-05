import { createFileRoute, Outlet } from '@tanstack/react-router'

const genres = new Set(['cyber', 'warm', 'magenta', 'techno', 'trap'])

export const Route = createFileRoute('/explore')({
  validateSearch: (search: Record<string, unknown>) => {
    const raw = search.intensity
    const value = typeof raw === 'number' ? raw :
      typeof raw === 'string' && raw.trim() !== '' ? Number(raw) : NaN
    return {
      genre: typeof search.genre === 'string' && genres.has(search.genre) ? search.genre : 'cyber',
      intensity: Number.isFinite(value) ? Math.min(100, Math.max(0, Math.round(value))) : 70,
      view: search.view === 'list' ? 'list' as const : 'grid' as const,
    }
  },
  component: Outlet,
})

# TanStack Router Features Explored

This project demonstrates key TanStack Router capabilities in the context of the adaptive Rhythmic Foundation UI.

## Core Features

### 1. 100% Inferred TypeScript Support
- Routes, params, search, and loader data are fully typed.
- Navigate and Link calls are type-checked.

### 2. First-Class Search Parameters
- JSON-first parsing/serialization.
- `validateSearch` for type-safe, validated URL state.
- Inherited by child routes.
- Used here for genre, intensity, and view mode (bookmarkable & shareable).

### 3. Route Loaders + Caching
- `loader` runs before render.
- `loaderDeps` ties cache key to relevant search params.
- Built-in SWR-style caching.

### 4. File-Based Routing
- Routes defined by file structure under `src/routes/`.
- Vite plugin generates `routeTree.gen.ts`.
- Automatic code splitting with `autoCodeSplitting: true`.

### 5. Nested Routes & Layouts
- `/explore/details` is nested under `/explore`.
- Root layout provides shared navigation and sidebars.
- Search params inherited automatically.

### 6. Type-Safe Navigation
- `<Link to="/explore" search={...} />`
- `useNavigate({ from: '/explore' })` with functional updaters.

### 7. Prefetching
- Can be enabled with `preload="intent"` on Links (hover/focus).

### 8. SSR Ready
- Works with Nitro / TanStack Start for full SSR + streaming.
- Matches the original successful build stack.

## Try It
1. `npm install && npm run dev`
2. Visit `/explore`
3. Change genre/intensity — URL updates, loader re-runs only when deps change.
4. Switch view and navigate to nested details.

See official docs: https://tanstack.com/router

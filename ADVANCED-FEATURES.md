# Advanced TanStack Router Features Implemented

All major advanced capabilities are now demonstrated in this codebase.

## Implemented

### Error Boundaries & Not Found
- Root-level `errorComponent` and `notFoundComponent`
- Route-specific `errorComponent` with reset on `/error-demo`

### Pending / Loading States
- `pendingComponent` on the Lab route (shows while loader runs)

### Route Context
- `beforeLoad` on the nested `/lab` layout injects context
- Child routes read it with `Route.useRouteContext()`
- Fully typed and inherited

### Shared Search Validation
- The Lab parent validates experiment and speed for both the index and result routes. Speed is bounded to 0–150.

### Nested Layouts
- `/lab.tsx` owns the /lab URL segment
- Wraps `/lab/` and `/lab/result` with shared UI and context

### Prefetching
- `preload="intent"` on navigation links (loads on hover/focus)

### Loaders + Caching + Deps
- `loaderDeps` + `loader` on explore and lab routes
- Built-in caching so identical deps skip re-fetch

### Type-Safe Navigation & Search
- All `Link`, `navigate`, and `useSearch` are fully inferred
- Functional search updaters preserve other params

### File-Based Routing + Code Splitting
- Already enabled via Vite plugin (`autoCodeSplitting: true`)
- New routes automatically picked up

## Try the demos
- `/explore` — search params + loader
- `/lab` — validated search, pending, context, nested layout
- `/error-demo` — error boundary
- Hover nav links to see prefetching

## SSR Note
This client setup is ready to drop into Nitro or TanStack Start for full SSR + streaming (matching the original successful build).

Official docs: https://tanstack.com/router

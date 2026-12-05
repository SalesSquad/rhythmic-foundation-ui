# Rhythmic Foundation UI

Adaptive interactive UI implementing the visual concepts and bigger-picture ideas.

## Features
- User-adaptive interface (preferences for intensity, visual style, and adaptive mode)
- Responsive grid that changes layout on mobile / tablet / desktop
- Visual concepts as interactive hero backgrounds
- Bigger-picture sidebar with expansion directions
- Built with Vite + React + TanStack Router

## Run
```bash
npm ci
npm run dev
```

## Verify
Run `npm run build` to generate routes, bundle the app, and typecheck it. For the browser regressions, install Chromium with `npx playwright install chromium` then run `npm test`. Set `CHROMIUM_PATH` to use an existing compatible Chromium executable. Tests use synthetic URLs and a loopback-only Vite server.

## Related
- Visuals: https://github.com/SalesSquad/rhythmic-foundation-visuals
- Concept: https://github.com/SalesSquad/rhythmic-foundation
- App notes: https://github.com/SalesSquad/rhythmic-foundation-app

The UI adapts depending on the user: screen size, chosen vibe, and optional time-of-day darkening.

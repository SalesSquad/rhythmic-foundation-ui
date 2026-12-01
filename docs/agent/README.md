<!-- agent-layout:map:v1 -->
# Agent guide for SalesSquad/rhythmic-foundation-ui

## Purpose and ownership

This guide covers work in `SalesSquad/rhythmic-foundation-ui`.
A route and interface demo, not an audio engine.
Start with the project description in [`README.md`](../../README.md).
Confirm the responsible maintainer through the current project assignment or pull request.

## Source map

- Project contents — [`src`](../../src).
- Project documents — [`ADVANCED-FEATURES.md`](../../ADVANCED-FEATURES.md), [`TANSTACK-FEATURES.md`](../../TANSTACK-FEATURES.md).
- Project definition — [`package.json`](../../package.json), [`index.html`](../../index.html).

## Develop and verify

Read [`README.md`](../../README.md) before selecting a change.
Choose a focused check from [`package.json`](../../package.json) and record the exact command and result.

## Research and handoff

Check prior issues, pull requests, source material and verified results before repeating work. Keep private inputs with their authorized owner. Record the source revision, result, evidence and remaining limits in the current task or pull request.
<!-- agent-layout:map:end sha256=5cb874115ea310cb9c6224f4ddd0c7a8b33ab281d861fdb22ee17b83c70acef5 -->


## Project-specific routes

- [`package.json`](../../package.json): declared Vite and TypeScript scripts.
- [`src/main.tsx`](../../src/main.tsx): browser entry and route setup.
- [`src/routes/index.tsx`](../../src/routes/index.tsx): primary product route.

**Verification and limits**

- The source declares `npm run dev` and `npm run build`.
- A lockfile and checked-in TypeScript project configuration were not found. Treat clean build and generated routing as unqualified until reproduced.

Check routing, search state, error and pending views. Do not report the concept export from a button label.

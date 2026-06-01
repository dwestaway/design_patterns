# Animated Pattern Studio

Create lightweight animated website backgrounds offline. No install. No dependencies. No build step.

## Run

1. Download the repository ZIP or clone it.
2. Open `index.html` in a desktop browser.
3. Pick a scene or effect, adjust controls, then use `Export`.

The same files can be published with GitHub Pages or any static host.

## Features

- 20 built-in SVG and Canvas effects.
- 7 editable multi-layer scenes.
- Up to 3 composable layers.
- Live controls, pause, randomize, undo, redo, reset.
- Local saves, URL state sharing, JSON import and export.
- Standalone HTML code export with no external requests.
- Preview-only website content templates.

## Test

Open `tests/index.html`. The browser test page runs without a server.

Use `tests/manual-checklist.md` for visual verification.

## Project Structure

- `css/`: design tokens and component styles.
- `js/core/`: schema, store, history, persistence, and URL state.
- `js/effects/`: declarative effect registry and rendering primitives.
- `js/scenes/`: curated scene presets.
- `js/preview/`: layer lifecycle and animation scheduler.
- `js/export/`: standalone code generation.
- `js/ui/`: editor controls and panels.

Files use classic `<script defer>` loading and one namespace: `window.PatternStudio`. This keeps direct `file://` usage reliable.

## Add An Effect

Register the effect in its family file:

```js
PS.effects.registry.define(
  "effect-id",
  "Effect name",
  "Family",
  "Short description",
  "svg",
  { color: "#8ec5ff", density: 50 },
  [{ key: "custom", label: "Custom", type: "range", min: 0, max: 10, step: 1 }]
);
```

Add the rendering case in `js/effects/svg-primitives.js`, or use the shared Canvas runtime.

## Add A Scene

Add a scene in `js/scenes/presets.js` using the local `scene()` and `layer()` helpers. Scene layers are editable after selection.

## Design Choice

The repository intentionally avoids modules, package managers, external fonts, and external assets. A downloaded copy must work by double-clicking `index.html`.


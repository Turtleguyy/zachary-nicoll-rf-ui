# RainFocus UI Challenge

React + Vite + SCSS single-page application with client-side routing.

## Prerequisites

- Node.js 18+
- npm

## Development

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Production build

```bash
npm run build
```

Output is written to `build/` (includes `index.html`).

The build is set up so reviewers can open `build/index.html` directly (`file://`):

- **`base: './'`** — relative URLs for CSS and the JS bundle
- **`HashRouter`** — routing works without a server (`index.html#/events/rf-summit/guide`)
- **IIFE bundle + classic `<script defer>`** — Chrome blocks external `type="module"` scripts on `file://` (CORS); the build emits a regular script instead

For local testing with clean URLs (`/events/...`), use a server:

```bash
npm run preview
```

Serves the `build/` folder at `http://localhost:4173` (or similar).

## Project structure

```
public/                 # Static assets (logo.png, rf-logo.png, favicon.svg)
src/
  App.jsx               # Router, RootLayout shell
  main.jsx              # React entry (mounts App)
  assets/icons/         # SVGs imported as React components (?react)
  components/
    layout/             # Header, Sidebar, EventLayout, NavItem
    ui/                 # Button, SearchInput, Icons
  data/                 # events, navigation, guide content
  hooks/                # useCurrentEvent (slug → event from URL)
  pages/
    guide/              # Guide page, Step, Card
    index.jsx           # /events redirect to first event
    EventSection.jsx    # Placeholder for nav routes without UI yet
  styles/
    main.scss           # Style entry (ordered @use imports)
    base/               # reset, :root tokens, icons, mixins (breakpoints)
    shared/             # Reusable UI (button, cards, search, accordion)
    layout/             # App shell (app, header, sidebar)
    pages/              # Feature styles (events header, guide steps)
```

## Routing

| Path                      | Behavior                                         |
| ------------------------- | ------------------------------------------------ |
| `/`                       | Redirects to `/events`                           |
| `/events`                 | Redirects to `/events/{first-event}/guide`       |
| `/events/:slug`           | Event layout (sidebar + event header + outlet)   |
| `/events/:slug/guide`     | Setup guide                                      |
| `/events/:slug/{section}` | Other sidebar sections (placeholder until built) |

Nav paths under `/events/:slug` are generated from `data/navigation.js` via `getEventNavPaths()`.

## Styling conventions

- Design tokens live in `src/styles/base/_root.scss` as **CSS custom properties** on `:root`. Use `var(--color-primary)`, `var(--font-size-sm)`, etc. in component styles.
- Breakpoints are SCSS-only in `base/_mixins.scss` (`@include breakpoint('lg') { ... }`).
- BEM-style class names (e.g. `.card__title`, `.step__content--cards`).
- Add a partial under `shared/`, `layout/`, or `pages/` and `@use` it from `main.scss` in the matching section (global → shared → layout → pages).

## Icons

- **Brand / photos:** place in `public/` and reference with absolute paths (e.g. `/logo.png`).
- **UI icons (themeable):** place in `src/assets/icons/` with `fill="currentColor"`, import in `components/ui/Icons.jsx` with `?react` (via `vite-plugin-svgr`), and style with CSS `color`.

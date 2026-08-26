# Architecture — Library Inventory

> **Last updated:** 2026-08-26
> This document lists every dependency installed in the project, grouped by category, with its version and use case. Update this file whenever a library is added, removed, or upgraded.

---

## Framework & Core

| Package | Version | Use Case |
|---|---|---|
| `next` | `16.3.3` | App framework — App Router, SSR/SSG, file-based routing, server components, image optimization, font loading |
| `react` | `19.2.8` | UI rendering engine |
| `react-dom` | `19.2.8` | React DOM bindings for browser rendering |
| `server-only` | `^0.0.1` | Build-time guard — marks modules as server-only, prevents accidental client imports |

---

## UI Component Library

| Package | Version | Use Case |
|---|---|---|
| `@mui/material` | `^9.3.1` | Core Material UI components — buttons, dialogs, inputs, menus, tabs, cards, etc. |
| `@mui/icons-material` | `^9.3.1` | Material Design icon set used across all UI surfaces |
| `@mui/x-data-grid` | `^9.12.0` | Advanced data tables with sorting, filtering, pagination, and inline editing (used for rooms lists, invoices, reservations, etc.) |
| `@mui/x-date-pickers` | `^9.12.0` | Date/time picker components integrated with `date-fns` and `date-fns-jalali` for Jalali calendar support |
| `@emotion/react` | `^11.14.0` | CSS-in-JS runtime required by MUI for styling |
| `@emotion/styled` | `^11.14.1` | `styled()` API used by MUI and for custom styled components |

---

## Styling

| Package | Version | Use Case |
|---|---|---|
| `tailwindcss` | `^4` | Utility-first CSS framework — layout, spacing, responsive design, dark mode classes |
| `@tailwindcss/postcss` | `^4` | PostCSS plugin that compiles Tailwind directives (configured in `postcss.config.mjs`) |

---

## State Management & Data Fetching

| Package | Version | Use Case |
|---|---|---|
| `@tanstack/react-query` | `^5.102.4` | Server-state management — API data caching, background refetching, optimistic updates, query invalidation |
| `@tanstack/react-query-devtools` | `^5.102.4` | Browser devtools panel for inspecting/debugging React Query cache and queries |
| `axios` | `^1.19.0` | HTTP client for all REST API calls — interceptors for auth tokens, error handling, base URL configuration |

---

## Forms & Validation

| Package | Version | Use Case |
|---|---|---|
| `react-hook-form` | `^7.86.0` | Performant form state management — registration, validation, error handling, controlled/uncontrolled inputs |
| `zod` | `^4.4.3` | Schema-based validation — used alongside `react-hook-form` for type-safe form validation and API payload validation |

---

## Real-Time Communication

| Package | Version | Use Case |
|---|---|---|
| `@microsoft/signalr` | `^10.0.11` | SignalR client for real-time server push — notifications, live room status updates, reservation changes |
| `react-use-websocket` | `^4.13.0` | React hook wrapper for WebSocket connections — supplementary real-time channel |

---

## Date & Time

| Package | Version | Use Case |
|---|---|---|
| `date-fns` | `^4.4.0` | Date utility library — formatting, parsing, comparison, arithmetic (Gregorian calendar) |
| `date-fns-jalali` | `^4.0.0-0` | Jalali (Persian/Solar Hijri) calendar adapter for `date-fns` — used when locale is `fa` |

---

## Charts & Data Visualization

| Package | Version | Use Case |
|---|---|---|
| `chart.js` | `^4.5.1` | Canvas-based charting engine — bar, line, pie, doughnut charts for reports and dashboards |
| `react-chartjs-2` | `^5.3.1` | React wrapper for Chart.js — declarative chart components |
| `chartjs-plugin-datalabels` | `^2.2.0` | Chart.js plugin to display data labels directly on chart elements |
| `react-gauge-component` | `^2.0.29` | Gauge/dial visualization — occupancy rates, performance KPIs |

---

## Animation & Motion

| Package | Version | Use Case |
|---|---|---|
| `framer-motion` | `^13.1.1` | Declarative animations — page transitions, mount/unmount animations, layout animations, gesture-based interactions |

---

## UI Utilities & Interaction

| Package | Version | Use Case |
|---|---|---|
| `keen-slider` | `^6.8.6` | Touch-friendly slider/carousel — image galleries, onboarding flows, feature showcases |
| `notistack` | `^3.0.2` | Snackbar/toast notification system — stacked notifications with auto-dismiss, used for API success/error feedback |
| `react-virtuoso` | `^4.18.12` | Virtualized list/table rendering — efficiently renders large datasets (e.g., guest lists, transaction logs) |
| `react-draggable` | `^4.7.1` | Drag-and-drop support — draggable modals, panels, or room assignment UI. **⚠️ React 19: must always pass `nodeRef` prop** |
| `react-highlight-words` | `^0.21.0` | Text highlighting in search results — highlights matching query terms in lists and tables |
| `react-icons` | `^5.7.0` | Multi-library icon pack — supplements MUI icons with additional icon sets (Font Awesome, Heroicons, etc.) |

---

## Input Formatting & Masking

| Package | Version | Use Case |
|---|---|---|
| `react-imask` | `^7.6.1` | Input masking — phone numbers, national IDs, custom formatted fields |
| `react-number-format` | `^5.4.5` | Numeric input formatting — currency amounts, prices, quantities with thousand separators |

---

## Keyboard & Performance

| Package | Version | Use Case |
|---|---|---|
| `@tanstack/react-hotkeys` | `^0.10.0` | Keyboard shortcut management — global and scoped hotkeys for power-user workflows |
| `@tanstack/react-pacer` | `^0.23.0` | Rate-limiting and debouncing utilities — throttle search inputs, API calls, and rapid user actions |

---

## Dev Dependencies

| Package | Version | Use Case |
|---|---|---|
| `typescript` | `^5` | Type-safe development — strict mode enabled in `tsconfig.json` |
| `@types/node` | `^20` | Node.js type definitions for server-side code and config files |
| `@types/react` | `^19` | React type definitions |
| `@types/react-dom` | `^19` | React DOM type definitions |
| `eslint` | `^9` | Code linting — enforces code quality and consistency |
| `eslint-config-next` | `16.3.3` | Next.js-specific ESLint rules — Core Web Vitals, TypeScript, accessibility |

---

## Next.js 16 / React 19 — Developer Notes

> These notes document breaking changes and new conventions that affect how future code should be written in this project.

### Routing & Middleware

- **`proxy.ts` replaces `middleware.ts`** — Next.js 16 deprecated `middleware` filename and export; use `proxy.ts` with `export async function proxy()`
- **Async Request APIs are mandatory** — `cookies()`, `headers()`, `draftMode()`, `params`, and `searchParams` must all be `await`ed. Synchronous access is removed.
- **Turbopack is default** — No `--turbopack` flag needed. Use `--webpack` flag only if you must opt out.

### React 19 Patterns

- **`ref` is a regular prop** — `forwardRef` is no longer needed; pass `ref` directly to components
- **`use()` hook** — Can replace `useContext(Ctx)` with `use(Ctx)` and `React.lazy` with `use(promise)`
- **`useActionState`** — Replaces deprecated `useFormState` for form actions
- **`useRef` requires initial value** — `useRef()` without arguments is a TypeScript error; use `useRef(null)`
- **`<Context>` as provider** — `<MyContext.Provider>` can be simplified to `<MyContext>` directly
- **`nodeRef` required for `react-draggable`** — `ReactDOM.findDOMNode` was removed; always pass a `nodeRef` prop

### ESLint

- **Flat config only** — Project uses `eslint.config.mjs` (flat config). Legacy `.eslintrc.*` is removed.
- **`next lint` removed** — Use `npx eslint .` directly. `next build` no longer runs linting.

### Caching (for future use)

- **`cacheLife` / `cacheTag`** — stable imports from `next/cache` (no `unstable_` prefix)
- **`revalidateTag`** — now requires 2 args: `revalidateTag('tag', 'profile')`
- **`updateTag`** — new Server Action API for read-your-writes semantics

---

## Version History

| Date | Change | Details |
|---|---|---|
| 2026-08-26 | Next 16 / React 19 migration cleanup | Removed legacy `.eslintrc.json`, fixed broken import in `locales.ts`, installed missing `server-only`, adapted `proxy.ts` to project localization |
| 2026-08-26 | Initial inventory | Documented all dependencies from `package.json` v0.1.0 |

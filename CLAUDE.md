# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # Start dev server at localhost:3000
pnpm build      # Production build
pnpm start      # Start production server
pnpm lint       # Run ESLint
```

No test suite is configured.

## Architecture

**NABORHOOD** is a creator content-intelligence MVP. It is entirely frontend — no backend API exists. Data is mocked statically and session state is persisted in localStorage.

### Routing

There is no Next.js file-based routing in use. The entire app renders from `src/app/app/page.tsx` via a single client-side state machine in [AppWrapper.tsx](src/components/AppWrapper.tsx). The `page` state (`'home' | 'signin' | 'signup'`) drives which top-level view renders, and after login, the `accountType` field on the session selects the correct dashboard.

### Session model

```typescript
interface Session {
  email: string
  accountType: 'creator' | 'label' | 'brand' | 'agency'
  name: string
  loggedInAt: number   // Unix ms — sessions expire after 7 days
}
```

Sessions are read/written to `localStorage`. AppWrapper is the single source of truth; it passes the session down as props.

### Dashboard variants

There are four role-specific dashboard components (no shared base component):
- `CreatorDashboard.tsx` — individual creators
- `LabelDashboard.tsx` — music labels (largest, ~1230 lines)
- `BrandDashboard.tsx` — brands
- `AgencyDashboard.tsx` — talent agencies

### Design tokens

Styles are a mix of Tailwind utilities and inline style objects. The design system uses hardcoded values consistently across components — prefer these over introducing new ones:

| Token | Value |
|-------|-------|
| Accent | `#AAFF45` (lime green) |
| Background | `#0A0A0A`, `#141414`, `#1C1C1C` |
| Border | `#2A2A2A` |
| Text primary | `#F5F5F5` |
| Text muted | `#AAAAAA` |
| Amber | `#FFB830` |
| Blue | `#4A9EFF` |
| Green | `#44CC77` |

### Fonts

Four Google Fonts are loaded in `layout.tsx` via `next/font/google` and exposed as CSS variables:
- `--font-fraunces` — display/headings
- `--font-outfit`, `--font-syne`, `--font-dm-sans` — body/UI

### Key features

- **Drop Test** — video upload → simulated analysis → DEO score results (`DropTestPage.tsx`, `DropTestEmbed.tsx`)
- **Hood Modal** — neighborhood visualization of similar creators (`HoodModal.tsx`)
- **DEO Score** — "Digital Entertainment Optimization" score metric shown across dashboards
- **SignUpFlow** — multi-step form that branches on account type (`SignUpFlow.tsx`)

### Static data

`src/data/artistProfiles.ts` holds mock artist profile data used throughout dashboards. No real API calls are made.

### Path alias

`@/*` maps to `./src/*` (configured in tsconfig.json).

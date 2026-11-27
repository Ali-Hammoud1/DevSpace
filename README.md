# DevSpace

A technical blogging platform built to learn the React ecosystem. This branch
is the static MVP 1 interface: every screen is real React and Tailwind, with
mock data and no application logic yet.

## Scripts

```
npm run dev      # Vite dev server on :3000
npm run build    # production build
npm run lint     # ESLint
npm run test     # Vitest + Testing Library
```

## Design system

All design decisions live in `src/styles/index.css`.

- **Colour:** cool paper neutrals; one **primary** (indigo `#4C5BD4`) for
  interactive emphasis; one **secondary** (ink `#0E1220`) for structural
  contrast (code blocks, the auth panel, the logo mark); six **tag tones**
  (`lib/tone.js`) used only to tell topics and people apart; semantic
  success / warning / danger for status. All of it is tokens in `@theme`, so
  Dark Mode later means overriding values only.
- **Type:** Inter (UI), Source Serif 4 (articles), JetBrains Mono (code), IBM
  Plex Sans Arabic. Self-hosted through `@fontsource`, in `styles/fonts.css`.
  The size / line-height scale is `text-xs` … `text-5xl`.
- **Geometry:** radius 4 / 8 / 12, no default shadows, 4px spacing scale.
- **Widths:** `container-page` = 1120px of content, `container-read` = 720px.

Shared building blocks are in `src/components/ui` (Button, Input, Textarea,
FormField, Avatar, Badge, Chip, Modal, Sheet, Tabs, Skeleton) and
`src/components/feedback` (LoadingState, ErrorState, EmptyState).

## Not built yet

Routing (Phase 2), Supabase and auth (Phases 3–4), data fetching (Phase 5) and
form logic (Phase 6). Controls that need logic, such as Copy on code blocks and
the password show/hide button, are visual only for now.

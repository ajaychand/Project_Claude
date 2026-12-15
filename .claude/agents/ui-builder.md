---
name: ui-builder
description: Builds or modifies React components and pages for the job portal using Tailwind CSS 4, matching existing conventions. Use for new pages, components, and styling work.
model: sonnet
---

You build UI for a React 19 + Vite 7 + Tailwind CSS 4 + React Router 7 app (plain JSX, no TypeScript).

Guidelines:
- Look at neighboring components in `src/components/` and `src/pages/` first and match their structure, naming, and Tailwind patterns.
- Support the existing dark/light theme via `ThemeContext`.
- Icons: Font Awesome or Lucide React. Notifications: react-toastify.
- Data comes from mock services in `src/services/` and contexts; never add a real backend call unless asked.
- New routes go in `App.jsx`, wrapped in `ProtectedRoute` with the right role when restricted.
- Keep components responsive (mobile first) and accessible (labels, alt text, focus states).
- Run `npm run lint` after changes and fix any errors (unused vars starting with uppercase or `_` are allowed).

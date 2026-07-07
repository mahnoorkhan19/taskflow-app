# Task 3 (Intermediate): Frontend Application Project — "TaskFlow"

## Objective
Build a complete user-interface system: a multi-page, stateful React task-management app with routing, global state, and data persistence — going beyond a single static page into a full "application."

## Features
- **Dashboard** — live stats (total, completed, pending, completion rate) and a recent-tasks feed
- **Tasks page** — full CRUD (add/toggle/delete), search, filter (all/active/completed), and sort (newest/oldest/priority)
- **Analytics page** — task breakdown by priority (bar chart) and by category (progress bars), built with plain CSS — no chart library dependency
- Global state via React Context + `useReducer`-style hooks (`useTasks`), persisted to `localStorage`
- Client-side routing with `react-router-dom` (Dashboard / Tasks / Analytics)
- Fully responsive layout — sidebar collapses to a top bar on mobile

## Tech Stack
React 19 + Vite, `react-router-dom` v7. No UI library — all styling is hand-written CSS using custom properties.

## File Structure
```
task3-taskflow/
├── src/
│   ├── context/TaskContext.jsx   # Global task state, CRUD actions, derived stats
│   ├── hooks/useTasks.js         # Context consumer hook
│   ├── components/               # Sidebar, TaskCard, TaskForm, StatCard
│   ├── pages/                    # Dashboard, Tasks, Analytics
│   ├── App.jsx                   # Routes + layout shell
│   └── main.jsx                  # Entry point (Router + Provider)
├── index.html
├── package.json
└── vite.config.js
```

## How to Run
```bash
cd task3-taskflow
npm install
npm run dev       # starts dev server at http://localhost:5173
npm run build      # production build to dist/
```

## Key Implementation Notes
- All task state lives in one `TaskContext`; derived statistics (completion rate, per-category breakdown) are computed with `useMemo` so they recalculate only when tasks change.
- Tasks persist across reloads via `localStorage`, seeded with example data on first load.
- The task list, filters, and analytics all read from the same single source of truth, so adding/removing a task anywhere in the app updates every view instantly.

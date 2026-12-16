# InsightBoard
Live link:https://insight-board-bd2w.vercel.app/login

A frontend-only business analytics dashboard (Phase 1). React + Vite + React Router + Tailwind CSS + Recharts + Lucide.
All data is mock data kept in your browser's localStorage. There is no backend.

## Run it
```bash
npm install
npm run dev        # opens at http://localhost:5173
```
Other commands: `npm run build` (production build into `dist/`), `npm run preview`.

Log in with any valid email and a password of 6+ characters (the form is pre-filled).

## Structure
- `src/context/AppContext.jsx` – global state (session, data, settings) persisted to localStorage
- `src/data/mock.js` – seeded users, products, orders, notifications
- `src/utils/` – analytics helpers, CSV export, formatters
- `src/components/common|layout` – reusable UI and app shell
- `src/pages/` – the 8 modules plus Login, Profile, Settings

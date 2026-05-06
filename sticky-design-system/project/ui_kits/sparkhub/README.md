# SparkHub UI Kit

High-fidelity recreation of the **SparkHub** admin — Sticky's merchant-facing control tower.

Based on: `PropziGithub/SparkHubFrontend` (React 19, Tailwind v4, shadcn/ui, Lucide, Geist).

## Files

- `index.html` — interactive click-thru (sign-in → dashboard → campaigns → chat inbox).
- `Shell.jsx` — `<AppShell>` with floating sidebar + rounded-12px white canvas + sticky header, exactly like `src/layout/index.tsx`.
- `Sidebar.jsx` — nav (`Home`, `Customers`, `Campaigns`, `Chat`, `Loyalty`, `Settings`) with active-state 10% orange wash.
- `Header.jsx` — sidebar toggle + search + notifications.
- `Buttons.jsx` — button variants (default / outline / outline-solid / ghost / link / destructive) + badge.
- `Fields.jsx` — input, label, select, checkbox, radio.
- `StatCard.jsx` — KPI tile used on the dashboard.
- `Dashboard.jsx` — revenue/sales/customers KPI row + area chart + recent orders table.
- `Campaigns.jsx` — campaign list with status badges and filter tabs.
- `ChatInbox.jsx` — two-pane chat list + thread viewer.
- `SignIn.jsx` — sign-in panel with brand lockup.

## What's intentionally NOT here

- Real network/auth. The prototype uses local state and mock data.
- The card-builder, template editor, reports, billing, integrations — we stopped at the four most-representative screens.

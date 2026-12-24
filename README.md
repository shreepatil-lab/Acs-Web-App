# ACS Web App

Northstar Logistics is a logistics dashboard organized as an npm workspace monorepo.

## Repository structure

```text
apps/
  web/                         React, Vite, Tailwind CSS, and Lucide
    src/app/                    Application shell and navigation state
    src/components/layout/      Shared layout components
    src/features/               Management, overview, and shipments
    src/styles/                 Global and module styles
  api/                         Fastify REST API
    src/app.ts                  Server setup and route registration
    src/server.ts               HTTP server entry point
    src/modules/health/         Health endpoint
packages/
  contracts/                   TypeScript types shared by the web app and API
```

Keep browser storage, UI components, and demo fixtures in the web app. Add server routes and business logic under `apps/api/src/modules/<domain>/`. Keep types exchanged across the API boundary in `packages/contracts/`. The root lockfile and TypeScript base config serve all workspaces.

## Run locally

Use Node.js 22 or newer. Run from the repository root:

```bash
npm ci
npm run dev
```

Open `http://localhost:4173`. The API listens on `127.0.0.1:3001` by default. Check it with `curl http://127.0.0.1:3001/api/v1/health` or use `/api/v1/health` on the Vite origin during development.

| Command             | Purpose                                                             |
| ------------------- | ------------------------------------------------------------------- |
| `npm run dev:web`   | Start Vite only                                                     |
| `npm run dev:api`   | Start Fastify with watch mode                                       |
| `npm run typecheck` | Check all workspace types                                           |
| `npm run build`     | Build the web app and API into their respective `dist/` directories |
| `npm run preview`   | Preview the web build locally                                       |
| `npm run start:api` | Start the compiled API after building                               |

Use `API_HOST` and `API_PORT` to configure the API listener. Set `API_PROXY_TARGET` when starting Vite if the API URL differs from the default.

The map, fleet totals, notifications, charts, and module records use demo data. The dashboard includes responsive navigation, a dark mode toggle, shipment search and filters, CSV export, a new shipment form, and interactive vehicle details.

The sidebar has 13 working module pages: Company, Customer, Location, Vehicle / Truck, Driver, Order / Shipment, Trip, Trip Expense, Fuel Tax Master, Fuel Consumption, Receipt / Document, Invoice, and Audit & Activity Logs. Each page has a direct URL, domain-specific metrics and records, search, status filters, details, and CSV export. The editable modules also have local create and edit forms. Changes are stored in this browser's `localStorage` and create demo activity log entries. File selection in the documents module saves only the filename; it does not upload the file. Fuel tax rates are illustrative and must be replaced with authoritative data before operational use.

The API currently serves the health endpoint. The dashboard still uses browser demo data. Database access and authentication are pending.

The project recommends the Tailwind CSS IntelliSense, ESLint, and Prettier VS Code extensions in `.vscode/extensions.json`.

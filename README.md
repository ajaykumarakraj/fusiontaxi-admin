# FusionTaxi Admin Dashboard

React + Tailwind admin console for FusionTaxi (ride-sharing platform). UI-first with mock data; ready for Laravel API integration.

## Run locally

```bash
cd admin
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Laravel integration

1. Copy `.env.example` to `.env` and set `VITE_API_URL` to your Laravel API (e.g. `http://localhost:8000/api`).
2. Replace imports from `src/data/mockData.ts` with calls to `apiGet()` in `src/services/api.ts` using the `endpoints` map.
3. Align response JSON with types in `src/types/index.ts`.

Suggested Laravel routes:

| Feature   | Endpoint              |
|----------|------------------------|
| Dashboard | `GET /admin/dashboard` |
| Users     | `GET /admin/users`     |
| Drivers   | `GET /admin/drivers`   |
| Passengers | `GET /admin/passengers` |
| Rides     | `GET /admin/rides`     |
| Tracking  | `GET /admin/tracking/live` |
| Payments  | `GET /admin/payments`  |

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- React Router
- Lucide icons

## Node version

Vite 7 recommends Node 20+. Upgrade Node if `npm run dev` fails on older versions.

# Jacob Skrove PCs — Business Hub

Early application foundation for the business management system.

## Current status

This is a **front-end foundation preview**, not a production business system. The current PC creation form stores records in React memory only. Refreshing the page clears them.

**Do not enter real customer details, financial information, or business records yet.** Authentication, persistent database storage, backups, and production deployment are not implemented.

## Stack direction

- React + TypeScript + Vite for the responsive browser application.
- Cloudflare Workers + D1 are the current hosting/database candidates.
- Cloudflare R2 is the current file-storage candidate.
- Cloudflare's Vite plugin keeps local development close to the Workers runtime.

Free-tier limits and terms must be rechecked before production setup. D1 point-in-time recovery is useful but is not a substitute for portable backups.

## Run locally

Requires a current Node.js LTS release.

```sh
cd app
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build and preview

```sh
npm run build
npm run preview
```

## Worker health endpoint

The starter Worker exposes:

- `GET /api/health`

No database or authentication is connected yet.

## Next development milestone

Add the private account/login and database foundation before storing actual business information. Then implement persistent PC records and customer/support/task relationships.

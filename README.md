# Architecture Firm Website

Monorepo (npm workspaces) with a React + TypeScript + Tailwind CSS frontend and a Node/Express + TypeScript API.

## Stack
| Part | Tech |
|---|---|
| `client/` | Vite, React, TypeScript, Tailwind CSS v4, React Router |
| `server/` | Node.js, Express, TypeScript, Zod (env validation), Helmet, CORS |

## Getting started
```bash
npm install
cp server/.env.example server/.env   # already done locally
npm run dev                          # client on :5173, API on :4000
```
The Vite dev server proxies `/api/*` to the API, so the frontend calls `/api/...` directly.

## Scripts (root)
- `npm run dev`: run client and server together
- `npm run build`: production build of both
- `npm start`: run the built API
- `npm run typecheck`: type-check both workspaces
- `npm run format`: Prettier (with Tailwind class sorting)

## Structure
```
client/src/
  components/layout/   Header, Footer, Layout
  components/ui/       reusable UI pieces
  pages/               route pages
  hooks/  lib/  assets/
  index.css            Tailwind + design tokens (@theme)
server/src/
  config/env.ts        validated environment variables
  routes/              API routes (mounted at /api)
  controllers/ services/ middleware/
```

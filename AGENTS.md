<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

**Product:** Kedai Ayam Beringas — a static Next.js 16 marketing/landing page for an Indonesian restaurant. No backend, database, or environment variables.

**Services:** Only the Next.js dev server is required for local development. See `README.md` and `package.json` scripts.

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server at http://localhost:3000 (Turbopack, hot reload) |
| `npm run build` | Production build |
| `npm run start` | Serve production build (run `build` first) |
| `npm run lint` | ESLint |

**Notes:**
- Package manager is **npm** (`package-lock.json` present).
- No `.env` files or secrets required.
- Google Maps embed and external links (GoFood) need network access in the browser only.
- Before writing Next.js code, read guides in `node_modules/next/dist/docs/` — this project uses Next.js 16 with breaking API changes.

# 03 — Admin repo analysis (Phase 0)

Source: `https://github.com/nexasoftsolutions/Rubaba-Admin-Panel.git`, branch `main`
History: 2 commits (`fd87f74`, `249b546`, both "initial push"). 26 tracked files (see `02-admin-files-before.txt`).

## Framework and versions
- React 19 + Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`), react-router v7, TanStack Query, react-toastify, lucide-react.
- Plain JavaScript (`.jsx`), same ESLint flat config as RUBABA.
- **Design only:** every page uses hard-coded mock arrays (`initialOrders`, `initialTrees`, `initialAreas`, `initialApplicants`, `initialPayments`, `councilData`, `reportRows`). No Supabase calls, no `fetch`, no env variables.
- The login form has no backend; it shows "Admin authentication is not configured yet".

## Files
| Admin file | Role | Proposed destination |
|---|---|---|
| `src/Components/Dashboard, OrdersPage, TreesPage, AreasPage, VolunteersPage, SafePayPage, ReportsPage, LoginPage .jsx` | pages | `src/admin/pages/` |
| `src/Components/Sidebar.jsx, Header.jsx` | admin shell parts | `src/admin/components/` |
| `src/App.jsx` | contains `AdminLayout` + `pageDetails` + routes | split → `src/admin/AdminLayout.jsx` + `src/admin/routes.jsx`, then `git rm` |
| `src/main.jsx` | providers (QueryClient, BrowserRouter, ToastContainer) | `git rm` (RUBABA `main.jsx` already provides all three, with identical Toast settings) |
| `src/index.css` | just `@import "tailwindcss"` | becomes `src/admin/admin.css` (see CSS risks) |
| `index.html`, `vite.config.js`, `vercel.json`, `eslint.config.js`, `.gitignore`, `package-lock.json` | shell/config | `git rm` (RUBABA equivalents are identical or a superset) |
| `package.json` | deps | merged into RUBABA `package.json` |
| `README.md` | stock Vite template text | `docs/admin-README.md` |
| `public/favicon.svg` | admin tab icon | `src/admin/assets/` or `public/admin-favicon.svg` |
| `public/icons.svg`, `src/assets/hero.png, react.svg, vite.svg` | **not referenced anywhere** (Vite template leftovers) | `removed-shell(unused template asset)`, or keep in `src/admin/assets/` if you prefer |

## Routes (current → after merge)
| Admin today | After merge |
|---|---|
| `/` and `/login` → `LoginPage` (no layout) | `/admin/login` |
| `/dashboard` | `/admin/dashboard` |
| `/orders` | `/admin/orders` |
| `/trees` | `/admin/trees` |
| `/areas` | `/admin/areas` |
| `/volunteers` | `/admin/volunteers` |
| `/safepay` | `/admin/safepay` |
| `/reports` | `/admin/reports` |
| `*` → `/dashboard` | `/admin/*` → `/admin/dashboard` |

Places that must change: the `pageDetails` keys and the `pathname === '/orders'` check in `App.jsx`, the 7 `to:` paths in `Sidebar.jsx`, and the `Navigate` targets.
The admin's `/`, `/login` and `/dashboard` routes **clash with RUBABA** (homepage, donor `/dashboard/:id`). Prefixing everything with `/admin` removes the clash.

## Dependencies
No new packages: the admin's dependencies are a strict subset of RUBABA's. Several versions are slightly newer (minor/patch, same major):

| Package | RUBABA | Admin | Merged (higher) |
|---|---|---|---|
| @supabase/supabase-js | ^2.120.0 | ^2.121.0 | ^2.121.0 |
| @tanstack/react-query | ^5.108.4 | ^5.108.9 | ^5.108.9 |
| lucide-react | ^1.84.0 | ^1.94.0 | ^1.94.0 |
| react-hook-form | ^7.92.0 | ^7.94.0 | ^7.94.0 |
| react-router | ^7.18.7 | ^7.18.8 | ^7.18.8 |
| @types/react (dev) | ^19.3.0 | ^19.3.4 | ^19.3.4 |
| @vitejs/plugin-react (dev) | ^6.3.0 | ^6.3.1 | ^6.3.1 |
| eslint (dev) | ^10.15.0 | ^10.17.0 | ^10.17.0 |
| globals (dev) | ^17.14.0 | ^17.15.0 | ^17.15.0 |
| vite (dev) | ^8.4.0 | ^8.4.5 | ^8.4.5 |

RUBABA-only packages (redux, helmet, framer-motion, motion, pdf-lib, html-to-image) stay as they are.

## CSS / Tailwind
- The admin has **no Tailwind config and no custom tokens**. It uses only default Tailwind utilities plus arbitrary hex values (`bg-[#176b2d]`, `text-[#587264]` …), so there are **no token-name clashes** and nothing to rename to `admin-*`.
- **But RUBABA's `tailwind.config.js` overrides several default utilities the admin relies on.** It's loaded globally via `@config` in `src/index.css`:

| Utility | Tailwind default (admin design) | RUBABA override | Uses in admin |
|---|---|---|---|
| `rounded-lg` | 8px | 16px | 43 |
| `rounded-xl` | 12px | 20px | 10 |
| `rounded` | 4px | 12px | 3 |
| `font-sans` / base font | system sans-serif | Roboto Mono | entire UI |

  RUBABA's `index.css` also sets `html { font-family: "Roboto Mono" }`.
  **Result if merged naively: the admin would render in a monospace font with rounder corners, which breaks the spec's rule that "admin design must look the same".**

## Env names
Admin: none.
RUBABA, for the future `.env.example`:
- Browser: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SAFEPAY_CHECKOUT_HOST`
- Server (`api/`): `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SAFEPAY_API_KEY`, `SAFEPAY_SECRET_KEY`, `SAFEPAY_WEBHOOK_SECRET`, `SAFEPAY_ENV`, `RESEND_API_KEY`, `ORDER_EMAIL_FROM`, `APP_BASE_URL` (plus `VERCEL_URL`, set by Vercel)

## Hard-coded URLs / strings
- `https://wa.me/<digits>` in `VolunteersPage.jsx`. This is expected behaviour.
- `admin@sabzcivic.org` placeholder in `LoginPage.jsx`.
- Branding still says **"Sabz Civic"** (`index.html` title, Sidebar, LoginPage). Changing it to RUBABA would be a design change, so it's out of scope unless you ask.
- Mock admin user "Usman Raza / Super Admin" is hard-coded in `Sidebar.jsx`. Its Sign-out button has no handler.

## Merge risks / open questions
1. **Admin look will change unless styles are isolated** (see CSS table). Possible fixes, to decide before Phase 2:
   - (a) scope the admin with a wrapper class in `AdminLayout` that resets `font-family`, and rewrite the admin's `rounded-lg`/`rounded-xl`/`rounded` classes as arbitrary values (`rounded-[8px]` …). This changes class names only, not the look.
   - (b) give `admin.css` its own Tailwind build with default theme. In a single Vite app this is fragile because both stylesheets would be on the page at once.
   - I recommend (a).
2. **Two logins.** The spec's `AdminRoute` requires a logged-in RUBABA user for all `/admin/*`, but the admin has its own (non-working) `LoginPage`. Proposal:
   - `/admin/login` stays outside the guard and shows the admin design.
   - Every other `/admin/*` route requires a session and redirects to `/admin/login` without one.
   - The admin login form stays non-functional, as now; making it work is DB/auth work and out of scope.
3. **`OrdersPage.jsx` also exports `exportAllOrdersCsv`.** The react-refresh lint rule will flag it, adding one more lint error. Fixing it means moving the function to its own file, which is a non-path change and needs your OK.
4. **Lazy-loaded admin chunk.** This is good: the public bundle won't grow.
5. **Two `Dashboard.jsx` files.** RUBABA and admin both have one. They land in different folders (`features/dashboard/`, `admin/pages/`), so nothing collides.
6. **Lockfile bumps.** The version bumps above will update `package-lock.json` for the public site too. They are low-risk minor/patch versions.
7. **Pre-existing RUBABA issue (not merge-related).** `index.html` links `/favicon.png` and `/apple-touch-icon.png`, but neither exists in `public/`.

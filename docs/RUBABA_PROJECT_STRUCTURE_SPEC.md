# RUBABA — Project Structure Spec (for Claude Code)

> **Scope of this task:**
> 1. Merge the **Admin Panel repo** (design/UI only so far) into the **RUBABA repo**.
> 2. Reorganise the RUBABA repo into the folder structure below.
>
> **Out of scope:** no new features, no donation programs, no database changes, no payment changes. Only move, merge and fix paths. **Behaviour and design must stay exactly the same.**
> **Golden rule:** no file, line of code, route, import, env variable or git history may be lost.

---

## 1. Target structure

```
rubaba/
│
├── api/                              ← Vercel serverless functions (server only)
│   ├── create-payment.js             ← existing (only import paths may change)
│   ├── verify-payment.js             ← existing
│   ├── safepay-webhook.js            ← existing
│   └── _lib/                         ← shared server code, NOT an endpoint
│       ├── payment-match.js          ← moved from api/payment-match.js
│       └── emails/
│           └── orderConfirmationEmail.js   ← moved from server/
│
├── supabase/                         ← database files (kept in git) — ALREADY EXISTS
│   ├── migrations/                   ← KEEP every existing migration file exactly as it is
│   └── README.md                     ← add if missing: "how to add migrations" (placeholder)
│
├── public/                           ← static files (logo, og-image, robots, sitemap) — unchanged
│
├── docs/                             ← specs and merge reports
│   ├── admin-README.md               ← old admin repo README
│   ├── reference-screenshots/        ← moved from /reference-screenshots
│   └── merge/                        ← reports created during this task
│
├── src/
│   ├── main.jsx
│   ├── App.jsx                       ← top-level routes only: public routes + /admin/*
│   ├── index.css                     ← public-site global styles
│   │
│   ├── lib/                          ← shared non-UI code
│   │   ├── supabaseClient.js         ← THE one Supabase client (renamed from supaBaseClient.js)
│   │   └── ...                       ← other existing helpers (createOrder.js, etc.)
│   │
│   ├── hooks/                        ← hooks used by both public site and admin
│   │   └── useAuthSession.js         ← existing
│   │
│   ├── store/                        ← Redux store and slices (unchanged)
│   ├── data/                         ← static data: navMenu.js, pakistanImages.js
│   ├── assets/                       ← shared images/icons
│   │
│   ├── components/                   ← reusable UI shared by the whole app
│   │   ├── ui/                       ← buttons, cards, badges, modals, spinners
│   │   ├── layout/                   ← Header, Footer, ProfileMenu, PageSeo
│   │   └── sections/                 ← PageKit.jsx and other page building blocks
│   │
│   ├── features/                     ← PUBLIC website, one folder per area
│   │   ├── auth/                     ← Login, Signup, ForgotPassword
│   │   ├── home/                     ← LandingPage + its homepage-only sections
│   │   ├── trees/                    ← TreesProducts, Cart, SelectArea, SelectDetails, Payment, ThankYou
│   │   ├── dashboard/                ← donor Dashboard
│   │   └── info/                     ← About, Engage, Solutions, Technology, Terms,
│   │                                   Privacy, RefundPolicy, Volunteer
│   │
│   └── admin/                        ← ADMIN PANEL (from the admin repo), fully separate
│       ├── AdminLayout.jsx           ← admin shell (sidebar/top bar) from the admin repo
│       ├── AdminRoute.jsx            ← access guard (see rule 4.5)
│       ├── routes.jsx                ← every /admin/* route in one place
│       ├── admin.css                 ← admin-only global styles (if any)
│       ├── pages/                    ← admin pages exactly as designed
│       ├── components/               ← admin-only components
│       ├── hooks/                    ← admin-only hooks (if any)
│       ├── data/                     ← admin mock/dummy data used by the design (if any)
│       └── assets/                   ← admin-only images/icons (if any)
│
├── .env.example                      ← env variable NAMES only, no values
├── vercel.json
├── vite.config.js                    ← with "@" alias → src
├── jsconfig.json                     ← "@/*" → "src/*" for editor autocomplete
├── package.json                      ← one merged package.json
└── README.md
```

Folders that would be empty right now (e.g. `admin/hooks`) are **not created**.

**Not part of the structure (never commit):**
- `dist/` is build output and `node_modules/` holds installed packages. Both must be in `.gitignore`.
- If `dist/` is currently tracked by git, remove it from tracking with `git rm -r --cached dist`, and record that in the file map.
- Ignore both folders in every inventory and check.

---

## 2. Where things go (decision rules)

| If the file is… | It goes in… |
|---|---|
| A page or section used only on the public site | `src/features/<area>/` |
| A page or component used only in the admin panel | `src/admin/pages/` or `src/admin/components/` |
| A UI component used by **both** the public site and admin | `src/components/ui/` |
| Header, footer, menus, SEO wrapper | `src/components/layout/` |
| A hook used by both | `src/hooks/`; used only by one feature → that feature's folder |
| Supabase, fetch, formatting or other non-UI logic used by both | `src/lib/` |
| Static lists and config data | `src/data/` (admin-only mock data → `src/admin/data/`) |
| Server code that needs secret keys | `api/` (endpoints) or `api/_lib/` (helpers) — **never in `src/`** |
| SQL, migrations, seed data | `supabase/` |
| Specs, notes, reports | `docs/` |

**A new feature area** (e.g. later "programs") gets its own folder in `src/features/`. Don't add it in this task.

---

## 3. Naming and coding rules

1. **Folders:** lowercase, kebab-case if multi-word (`features/trees`, `components/ui`).
2. **React components and pages:** PascalCase `.jsx` (`LandingPage.jsx`, `AdminLayout.jsx`).
3. **Hooks:** `useSomething.js`, camelCase.
4. **Non-component JS:** camelCase `.js` (`supabaseClient.js`, `createOrder.js`).
5. **Imports:** use the `@` alias for anything outside the current folder:
   - `import { supabase } from '@/lib/supabaseClient'` — not `../../lib/supaBaseClient`
   - relative imports only for files in the same folder or a direct subfolder (`./PackageCard`)
6. **One Supabase client** for the whole app: `@/lib/supabaseClient`. No other file may call `createClient` in `src/`.
7. **Env variables:**
   - browser code uses only `import.meta.env.VITE_*`
   - secrets (Safepay, Resend, service-role key) only in `api/`
   - every variable name is listed in `.env.example`

---

## 4. Boundary rules (public site ↔ admin)

1. The **public site never imports from `src/admin/`**.
2. The **admin may import** from `src/components`, `src/hooks`, `src/lib` and `src/data`, but **never from `src/features/`**. If admin needs something from a feature, move it to a shared folder first.
3. **Admin styles are scoped:**
   - `admin.css` is imported only by `AdminLayout.jsx`
   - admin Tailwind tokens that clash with RUBABA tokens are renamed `admin-*`
4. **Admin routes:**
   - all admin routes live under `/admin/*`, are defined in `src/admin/routes.jsx`, and are loaded lazily in `App.jsx`:
     ```jsx
     const AdminRoutes = lazy(() => import('./admin/routes.jsx'));
     <Route path="/admin/*" element={<AdminRoute><Suspense fallback={null}><AdminRoutes/></Suspense></AdminRoute>} />
     ```
   - routes the admin repo had at its root (e.g. `/dashboard`) become `/admin/dashboard`
   - every `Link`, `navigate()` and `href` inside the admin is updated to match
5. **`AdminRoute` (temporary, design phase):** for now it only requires a logged-in user and lets the admin design be viewed.
   - Add a clear `// TODO: check profiles.role === 'admin'` comment.
   - The real role check comes later with the database work.
   - **Do not** create database tables or roles in this task.

---

## 5. Merge procedure (Claude Code must follow in order)

### Phase 0 — Safety net
```bash
git status                              # must be clean
git checkout main && git pull
git checkout -b restructure/project-structure
git tag pre-restructure-backup-$(date +%Y%m%d)
npm ci && npm run build && npm run lint # save to docs/merge/00-baseline.txt
git ls-files ':!dist' ':!node_modules' > docs/merge/01-main-files-before.txt
```

Ask the user for the **admin repo URL and branch**, then:
```bash
git clone <ADMIN_REPO_URL> /tmp/admin-src
(cd /tmp/admin-src && git ls-files) > docs/merge/02-admin-files-before.txt
```

Write `docs/merge/03-admin-analysis.md`, covering:
- framework and versions
- routes
- dependencies and conflicts
- Tailwind/CSS setup
- env names
- hard-coded URLs

**If the admin is not React + Vite, stop and ask the user before continuing.**

### Phase 1 — Import the admin repo with its full history
```bash
git remote add admin <ADMIN_REPO_URL>
git fetch admin
git subtree add --prefix=_admin_import admin <ADMIN_BRANCH>
```
Verify that every file in `02-admin-files-before.txt` exists under `_admin_import/` (`missing: 0`).

### Phase 2 — Move admin code into `src/admin/`
- Use **`git mv` only** (never copy and delete).
- Record every admin file in `docs/merge/04-file-map.csv` with `old_path,new_path,action`. The action is one of:
  - `moved`
  - `merged-into:<path>`
  - `removed-duplicate(identical to <path>)`
  - `removed-shell(reason)`
- **Merge, don't overwrite:**
  - `package.json`: union of dependencies. On a conflict, keep the higher compatible version and log it in `docs/merge/05-dependencies.md`.
  - Tailwind config: merge the theme extensions; RUBABA tokens win on a clash, and the admin ones are renamed `admin-*`.
  - Global CSS: admin global styles go into `src/admin/admin.css`.
  - Supabase client: if the admin has one, point its imports to `@/lib/supabaseClient`.
  - `.env.example`: merge the names, and log any renames in `docs/merge/06-env-changes.md`.
- **Admin shell files** (its own `index.html`, `main.jsx`, `vite.config`, `App.jsx`, router root):
  1. Move their providers and wrappers into `AdminLayout.jsx` or `routes.jsx` first.
  2. Then `git rm` the files, with a reason in the file map.
  3. The admin README goes to `docs/admin-README.md`.

### Phase 3 — Restructure the main repo
One area per commit, with `npm run build` after each:
1. `server/*` → `api/_lib/emails/`; `api/payment-match.js` → `api/_lib/`; update the `api/*` imports.
2. Add the `@` alias to `vite.config.js` and `jsconfig.json`.
3. `src/lib/supaBaseClient.js` → `src/lib/supabaseClient.js`, and update every import.
4. `src/Auth/*` → `src/features/auth/`
5. Tree pages → `src/features/trees/`
6. `src/pages/LandingPage.jsx` and homepage-only sections → `src/features/home/`
7. Dashboard → `src/features/dashboard/`
8. Info pages → `src/features/info/`
9. Shared UI → `src/components/ui`, `/layout`, `/sections`
10. **Last, as its own commits** (case-only rename):
    ```bash
    git mv src/Components src/Components_tmp && git commit -m "temp rename"
    git mv src/Components_tmp src/components && git commit -m "rename Components to components"
    ```
11. **Don't touch the existing `supabase/migrations/*.sql` files** (no renames or edits). Only add `supabase/README.md` if it's missing. Move `reference-screenshots/` → `docs/reference-screenshots/` with `git mv`.
12. `_admin_import/` must be empty (`find _admin_import -type f | wc -l` → `0`), then remove it.

Add every main-repo move to `04-file-map.csv` too.

### Phase 4 — Verify (all must pass; write to `docs/merge/08-verification.md`)
1. **Files:** every path in `01-…before.txt` and `02-…before.txt` maps to a current file or a recorded action. The script prints `missing: 0`.
2. **Content:**
   - `git diff -M pre-restructure-backup-… HEAD` shows the moved files as renames
   - the only content changes are import paths, route paths, and shell code moved into the admin layout
   - list and justify any other change
3. **Build:** `npm ci && npm run build && npm run lint` pass, with no new errors compared with the baseline.
4. **Imports:**
   - no unresolved imports
   - `grep -rn "Components/\|supaBaseClient" src` returns 0 results
   - `grep -rn "from '.*admin/" src/features src/components` returns 0 results (boundary rule)
5. **Pages:**
   - `npm run dev`, then open every public route and every `/admin/*` route; each renders with no console errors
   - **the admin design must look the same as in the admin repo** (compare screenshots if possible)
   - **the public site must look the same as before**
6. **History:** `git log --follow` on 3 admin files and 3 moved main files shows their original commits.
7. **API:** `node --check` passes on every `api/*.js` file, and their `_lib` imports resolve.

### Phase 5 — Hand-off
1. Push the branch, then open a pull request: **"Restructure project + merge admin panel"**. Include:
   - a summary
   - links to `docs/merge/*`
   - the env variable changes for Vercel
   - the admin route changes
   - a test checklist for the Vercel preview
2. **Do not merge to `main`.** The user tests the preview and merges.
3. Remind the user:
   - add any renamed env variables in Vercel before merging
   - archive the old admin repo; don't delete it

---

## 6. Do not
- Don't push to `main`, force-push, or rewrite history.
- Don't add features, pages, tables, migrations, roles or payment logic.
- Don't edit, rename or delete any existing file in `supabase/migrations/`.
- Don't change the design or behaviour of any page.
- Don't delete any file that isn't recorded in `04-file-map.csv` with a reason.
- Don't put secrets in `src/` or in `.env.example`.

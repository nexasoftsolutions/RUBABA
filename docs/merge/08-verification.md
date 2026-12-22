# 08 — Verification (Phase 4)

Branch `restructure/project-structure`, compared with tag `pre-restructure-backup-20261222` (`0f357d3`) and the admin repo `main` (`249b546`).

| # | Check | Result |
|---|---|---|
| 1 | Files | ✅ `missing: 0`. All 57 main-repo and 26 admin-repo paths map to a current file or a recorded action in `04-file-map.csv` |
| 2 | Content | ✅ All 27 renamed main-repo files changed **only in import lines**. Other changes are listed below |
| 3 | Build / lint | ✅ `npm ci` (0 vulnerabilities), `npm run build` passes, `npm run lint` = **7 errors, 2 warnings, identical to the baseline** (no new ones) |
| 4 | Imports | ✅ `grep "Components/\|supaBaseClient" src` → 0; `grep "from '.*admin/" src/features src/components` → 0; `createClient` in `src/` only in `src/lib/supabaseClient.js` |
| 5 | Pages | ✅ 37 public routes + 10 admin routes + 3 guard checks render with no unexpected console errors. Public site and admin design match their originals (see below) |
| 6 | History | ✅ main files: `git log --follow` reaches `400dc2f first commit` (e.g. LandingPage 34 commits, Footer 12). ⚠️ admin files: `--follow` stops at the subtree import commit (see note) |
| 7 | API | ✅ `node --check` passes for `api/*.js`, `api/_lib/payment-match.js`, `api/_lib/emails/orderConfirmationEmail.js`; importing all 3 endpoints resolves their `_lib` imports |

## 2. Changes other than import paths and route paths

**Main repo (existing files):**
| File | Change | Why |
|---|---|---|
| `src/App.jsx` | `lazy`/`Suspense` import, `const AdminRoutes = lazy(...)`, `<Route path="/admin/*" …>` | admin mount point (spec 4.4) |
| `vite.config.js` | `resolve.alias` `@` → `src` | spec step 3.2 |
| `.gitignore` | `!.env.example` | `.env*` would ignore the template the spec requires |
| `package.json`, `package-lock.json` | 10 minor/patch version bumps | dependency union, see `05-dependencies.md` |

**New files:**
- `.env.example` (names only)
- `jsconfig.json`
- `supabase/README.md`
- `src/admin/routes.jsx`
- `src/admin/AdminRoute.jsx`
- `src/admin/data/orders.js` and `src/admin/lib/exportOrdersCsv.js`: code moved unchanged out of `OrdersPage.jsx` (user-approved)
- `src/admin/components/SectionPlaceholder.jsx`: moved unchanged from the admin `App.jsx`

**Admin files (compared with the admin repo):**
| File | Change | Why |
|---|---|---|
| `AdminLayout.jsx` (was `App.jsx`) | `Routes` → `Outlet`, `pageDetails` keys `/admin/...`, login-path switch moved in, imports `admin.css` | shell code moved into the layout (allowed by spec) |
| `pages/OrdersPage.jsx` | mock data + CSV functions moved out (extracted code is byte-identical apart from `export`) | react-refresh lint rule; user-approved |
| 9 page/component files | `rounded-lg`/`rounded-r-lg`/`rounded-xl` → `rounded-[8px]`/`rounded-r-[8px]`/`rounded-[12px]` | RUBABA's Tailwind config redefines these sizes; pins the admin's original look. Verified: these are the only changes in those files |
| `components/Sidebar.jsx` | the 7 links prefixed `/admin` | route paths |
| `admin.css` (was `index.css`) | `@import "tailwindcss"` replaced by an `.admin-root` font rule | RUBABA already loads Tailwind once; a second copy would override RUBABA's theme on the public site |

## 5. Pages checked

**How:** the Claude Chrome extension was not connected, so I used headless Chrome (159) over the DevTools protocol at 1366×900. For every route the check recorded:
- console errors and uncaught exceptions
- the final URL
- a screenshot
- a computed-style fingerprint of every element under `#root`: tag, font family/size/weight, colour, background, border radius, box size

**Env:** there is no local `.env`, and without it the app stops at startup (`supabaseUrl is required`). That was already true before this branch. The dev servers therefore ran with placeholder values: `VITE_SUPABASE_URL=http://localhost:54321` and a dummy anon key. Data calls fail with connection-refused errors. Those failures are expected and filtered out; the same failures happen on the pre-restructure code.

**Public site: 37 routes.** Each one compared with the same route on the pre-restructure code:
- `/`
- `/volunteer`
- `/about` → `/about/our-mission`, `/about/our-approach`, `/about/our-impact`, `/about/our-journey`, `/about/our-team`, `/about/awards`, `/about/media`, `/about/gallery`
- `/engage` → `/engage/contact-us`, `/engage/start-campaign`, `/engage/testimonials`, `/engage/ways-to-engage`, `/engage/blog`, `/engage/start-here`
- `/solutions` → `/solutions/our-pillars`, `/solutions/green-gram`
- `/technology` → `/technology/our-technology`, `/technology/mrv-framework`
- `/terms`, `/privacy`, `/refund-policy`
- `/auth/login/:id`, `/auth/signup/:id`, `/auth/forgot-password/:id`
- `/dashboard/:id`
- `/donate-tree/:id`, `/add-to-cart/:id`, `/select-area/:id`, `/select-details/:id`, `/process-payment/:id`, `/thankyou/:id`

Results:
- Same final URL, same text length, and same element count on every route.
- 0 unexpected console errors.
- 22 routes are style-identical. 15 differ in 1–12 elements (image or blob sizes). The same differences show up when the pre-restructure code is compared **with itself**, so they are animation timing, not changes.
- **Public site looks the same as before.**

**Admin: 10 routes.** Each one compared with the original admin repo:
| New route | Original | Result |
|---|---|---|
| `/admin/login`, `/admin` | `/login`, `/` | renders the login screen, no session needed |
| `/admin/dashboard`, `/admin/orders`, `/admin/trees`, `/admin/areas`, `/admin/volunteers`, `/admin/safepay`, `/admin/reports` | `/dashboard` … `/reports` | rendered with a signed-in test session |
| `/admin/unknown` | `/nope` | → `/admin/dashboard` (same as the original `*` route) |

Results:
- Same text and element counts everywhere, and 0 unexpected console errors.
- Every remaining style difference has one of two causes, neither visible:
  - **`rounded-full`:** the original uses an effectively infinite radius (33 554 432px); RUBABA's config uses 9999px. Both are far larger than half of any element, so they draw identical circles and pills (90 elements).
  - **The toast container `<section>`:** it is 0 px high, empty, and lives outside the admin wrapper (8, one per page).
- This check found one real difference, which is now fixed (`027be70`): the admin font. This Tailwind version's default `--font-sans` is `-apple-system, BlinkMacSystemFont, …`, and `admin.css` now uses exactly that.
- **The admin design looks the same as in the admin repo.**

**Guard (no session):** `/admin/dashboard`, `/admin/orders` and `/admin/reports` all → `/admin/login`.

**SPA navigation:** opening `/admin/login` and then moving to `/terms` in the same tab gives styles identical to a fresh load of `/terms`. The admin CSS doesn't leak into the public site.

## 6. Note on admin history
`git subtree add` brings the admin commits into the repo (`fd87f74`, `249b546` are ancestors of this branch), but under the new `_admin_import/` prefix. Git's `--follow` cannot trace a file across that prefix change, so admin files show history from the import commit onward.

The original history is still in the repo and readable:
```
git log 249b546 -- src/Components/OrdersPage.jsx
```
Making `--follow` work all the way would mean rewriting the admin history, which the spec forbids.

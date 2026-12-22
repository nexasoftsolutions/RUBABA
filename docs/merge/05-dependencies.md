# 05 — Dependency merge

The admin repo added **no new packages**: every admin dependency already existed in RUBABA.
Where versions differed, the higher compatible version (same major) was kept. There were no major-version conflicts.

| Package | Section | RUBABA (before) | Admin | Merged |
|---|---|---|---|---|
| @supabase/supabase-js | dependencies | ^2.120.0 | ^2.121.0 | ^2.121.0 |
| @tanstack/react-query | dependencies | ^5.108.4 | ^5.108.9 | ^5.108.9 |
| lucide-react | dependencies | ^1.84.0 | ^1.94.0 | ^1.94.0 |
| react-hook-form | dependencies | ^7.92.0 | ^7.94.0 | ^7.94.0 |
| react-router | dependencies | ^7.18.7 | ^7.18.8 | ^7.18.8 |
| @types/react | devDependencies | ^19.3.0 | ^19.3.4 | ^19.3.4 |
| @vitejs/plugin-react | devDependencies | ^6.3.0 | ^6.3.1 | ^6.3.1 |
| eslint | devDependencies | ^10.15.0 | ^10.17.0 | ^10.17.0 |
| globals | devDependencies | ^17.14.0 | ^17.15.0 | ^17.15.0 |
| vite | devDependencies | ^8.4.0 | ^8.4.5 | ^8.4.5 |

Identical in both, so unchanged: react, react-dom, react-toastify, tailwindcss, @tailwindcss/vite, @eslint/js, @types/react-dom, eslint-plugin-react-hooks, eslint-plugin-react-refresh.

RUBABA-only packages are unchanged: @reduxjs/toolkit, react-redux, react-helmet-async, framer-motion, motion, pdf-lib, html-to-image.

`package-lock.json` was regenerated with `npm install`. The admin `package.json` and `package-lock.json` were removed (`merged-into:package.json`).

# 06 — Environment variable changes

**No env variables were renamed, added or removed. Nothing needs to change in Vercel.**

- The admin repo uses no environment variables (design only, mock data).
- `.env.example` is new. It lists the 13 names RUBABA already uses, with no values.
- `.gitignore` already had `.env*`, which would also ignore `.env.example`, so `!.env.example` was added. `.env` and `.env.local` stay ignored.

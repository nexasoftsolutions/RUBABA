# supabase/

Database files for RUBABA, kept in git.

## How to add a migration (placeholder)

1. Create a new file in `supabase/migrations/` named `<YYYYMMDDHHMMSS>_<short_description>.sql`,
   e.g. `20270105120000_add_program_table.sql`.
2. Write plain SQL. Prefer additive changes (new tables or nullable columns) over destructive ones.
3. Never edit, rename or delete a migration that has already been run. Add a new one instead.
4. Whoever manages the Supabase project runs the migration; record in the PR that it has been applied.

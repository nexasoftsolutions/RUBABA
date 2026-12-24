import process from 'node:process';
import { createClient } from '@supabase/supabase-js';

const USERS_PER_PAGE = 1000;

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const authorization = req.headers.authorization || '';
  const accessToken = authorization.startsWith('Bearer ')
    ? authorization.slice('Bearer '.length)
    : '';
  if (!accessToken) {
    return res.status(401).json({ error: 'Sign in to view dashboard metrics.' });
  }

  const supabaseUrl =
    process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseAnonKey || !serviceRoleKey) {
    console.error('Dashboard user count is missing Supabase environment configuration.');
    return res.status(500).json({ error: 'Dashboard user count is not configured.' });
  }

  try {
    const userSupabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: `Bearer ${accessToken}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const {
      data: { user },
      error: authError,
    } = await userSupabase.auth.getUser(accessToken);

    if (authError || !user) {
      return res.status(401).json({ error: 'Your sign-in session is invalid.' });
    }
    if (user.app_metadata?.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access is required.' });
    }

    const adminSupabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    let userCount = 0;
    for (let page = 1; ; page += 1) {
      const { data, error } = await adminSupabase.auth.admin.listUsers({
        page,
        perPage: USERS_PER_PAGE,
      });
      if (error) throw error;

      userCount += data.users.length;
      if (data.users.length < USERS_PER_PAGE) break;
    }

    return res.status(200).json({ userCount });
  } catch (error) {
    console.error('Admin dashboard user count failed:', error);
    return res.status(500).json({
      error: error instanceof Error
        ? error.message
        : 'Could not load the registered user count.',
    });
  }
}

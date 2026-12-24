import process from 'node:process';
import { randomUUID } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { sendOrderConfirmationEmail } from '../../server/orderConfirmationEmail.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const authorization = req.headers.authorization || '';
  const accessToken = authorization.startsWith('Bearer ')
    ? authorization.slice('Bearer '.length)
    : '';
  const { orderId } = req.body || {};
  if (!accessToken) {
    return res.status(401).json({ error: 'Sign in to send an order email.' });
  }
  if (typeof orderId !== 'string' || !orderId) {
    return res.status(400).json({ error: 'Order is required.' });
  }

  const supabaseUrl =
    process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseAnonKey || !serviceRoleKey) {
    console.error('Admin order email is missing Supabase environment configuration.');
    return res.status(500).json({ error: 'Order email is not configured.' });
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
    await sendOrderConfirmationEmail(adminSupabase, orderId, {
      idempotencyKey: `admin-order-confirmation/${orderId}/${randomUUID()}`,
    });

    return res.status(200).json({ sent: true });
  } catch (error) {
    console.error('Admin order confirmation email failed:', error);
    return res.status(500).json({
      error: error instanceof Error
        ? error.message
        : 'Could not send the order confirmation email.',
    });
  }
}

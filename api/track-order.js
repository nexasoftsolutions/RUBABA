import process from 'node:process';
import { createClient } from '@supabase/supabase-js';

const ORDER_FIELDS =
  'id, user_id, order_code, status, full_name, union_council, tehsil, trees, created_at, phone, planting_proof_path';
const ORDER_PROOF_BUCKET = 'order-planting-proofs';

function normalizePhone(value) {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.startsWith('0092')) {
    digits = `0${digits.slice(4)}`;
  } else if (digits.startsWith('92') && digits.length === 12) {
    digits = `0${digits.slice(2)}`;
  } else if (digits.length === 10 && digits.startsWith('3')) {
    digits = `0${digits}`;
  }
  return digits;
}

async function findOrder(adminSupabase, orderCode, userId) {
  const loadBy = async (column) => {
    let query = adminSupabase
      .from('orders')
      .select(ORDER_FIELDS)
      .eq(column, orderCode);
    if (userId) query = query.eq('user_id', userId);

    const { data, error } = await query.maybeSingle();
    if (error) throw error;
    return data;
  };

  const byCode = await loadBy('order_code');
  if (byCode || !userId) return byCode;
  return loadBy('id');
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const { orderCode, phone } = req.body || {};
  if (typeof orderCode !== 'string' || !orderCode.trim() || orderCode.length > 128) {
    return res.status(400).json({ error: 'Enter a valid order ID.' });
  }

  const authorization = req.headers.authorization || '';
  const accessToken = authorization.startsWith('Bearer ')
    ? authorization.slice('Bearer '.length)
    : '';
  const normalizedPhone = normalizePhone(phone);
  if (!accessToken && (normalizedPhone.length < 10 || normalizedPhone.length > 15)) {
    return res.status(400).json({ error: 'Enter the phone number used for the order.' });
  }

  const supabaseUrl =
    process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseAnonKey || !serviceRoleKey) {
    console.error('Order tracking is missing Supabase environment configuration.');
    return res.status(500).json({ error: 'Order tracking is not configured.' });
  }

  try {
    let userId;
    if (accessToken) {
      const userSupabase = createClient(supabaseUrl, supabaseAnonKey, {
        global: { headers: { Authorization: `Bearer ${accessToken}` } },
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const {
        data: { user },
        error: authError,
      } = await userSupabase.auth.getUser(accessToken);

      if (authError || !user) {
        return res.status(401).json({ error: 'Your sign-in session has expired. Please sign in again.' });
      }
      userId = user.id;
    }

    const adminSupabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const order = await findOrder(adminSupabase, orderCode.trim(), userId);
    if (!order || (!userId && normalizePhone(order.phone) !== normalizedPhone)) {
      return res.status(404).json({
        error: 'We could not find an order matching those details. Check the order ID and phone number.',
      });
    }

    let plantingProofUrl = '';
    if (order.planting_proof_path) {
      if (!order.planting_proof_path.startsWith(`${order.id}/`)) {
        throw new Error('The plantation proof path is invalid.');
      }
      const { data } = adminSupabase.storage
        .from(ORDER_PROOF_BUCKET)
        .getPublicUrl(order.planting_proof_path);
      plantingProofUrl = data.publicUrl;
    }

    return res.status(200).json({
      order: {
        orderCode: order.order_code || order.id,
        status: order.status,
        fullName: order.full_name || '',
        unionCouncil: order.union_council || '',
        tehsil: order.tehsil || '',
        trees: Array.isArray(order.trees) ? order.trees : [],
        createdAt: order.created_at,
        plantingProofUrl,
      },
    });
  } catch (error) {
    console.error('Order tracking lookup failed:', error);
    return res.status(500).json({
      error: error instanceof Error
        ? error.message
        : 'Could not load the order tracking details.',
    });
  }
}

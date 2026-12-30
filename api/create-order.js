import { randomUUID } from 'node:crypto';
import process from 'node:process';
import { createClient } from '@supabase/supabase-js';

const MAX_ORDER_ITEMS = 30;
const MAX_ITEM_QUANTITY = 500;

class OrderInputError extends Error {}

function readOptionalText(value, field, maxLength) {
  if (value == null || value === '') return '';
  if (typeof value !== 'string' || value.length > maxLength) {
    throw new OrderInputError(`Invalid ${field}.`);
  }
  return value.trim();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const authorization = req.headers.authorization || '';
  const accessToken = authorization.startsWith('Bearer ')
    ? authorization.slice('Bearer '.length)
    : '';
  if (!accessToken) {
    return res.status(401).json({ error: 'Sign in to place an order.' });
  }

  const supabaseUrl =
    process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseAnonKey || !serviceRoleKey) {
    console.error('Order creation is missing Supabase environment configuration.');
    return res.status(500).json({ error: 'Order service is not configured.' });
  }

  try {
    const userClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: `Bearer ${accessToken}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const {
      data: { user },
      error: authError,
    } = await userClient.auth.getUser(accessToken);
    if (authError || !user) {
      return res.status(401).json({ error: 'Your sign-in session is invalid.' });
    }

    const body = req.body || {};
    const fullName = readOptionalText(body.fullName, 'name', 160)
      || readOptionalText(user.user_metadata?.full_name, 'name', 160);
    const phone = readOptionalText(body.phone, 'phone number', 40);
    const plantInName = readOptionalText(body.plantInName, 'recipient name', 160);
    const occasion = readOptionalText(body.occasion, 'occasion', 100);
    const message = readOptionalText(body.message, 'message', 2000);
    const tehsil = readOptionalText(body.tehsil, 'tehsil', 120) || 'Lahore City';
    const unionCouncil = readOptionalText(body.unionCouncil, 'Union Council', 160);
    const requestedTrees = body.selectedTrees;

    if (!unionCouncil) {
      return res.status(400).json({ error: 'Choose a planting area.' });
    }
    if (
      !Array.isArray(requestedTrees) ||
      requestedTrees.length === 0 ||
      requestedTrees.length > MAX_ORDER_ITEMS
    ) {
      return res.status(400).json({ error: 'Choose valid trees for this order.' });
    }

    const items = requestedTrees.map((tree) => {
      if (
        !tree ||
        typeof tree.id !== 'string' ||
        !tree.id.trim() ||
        tree.id.length > 128 ||
        !Number.isSafeInteger(tree.qty) ||
        tree.qty < 1 ||
        tree.qty > MAX_ITEM_QUANTITY
      ) {
        throw new OrderInputError('The selected trees or quantities are invalid.');
      }
      return { id: tree.id.trim(), qty: tree.qty };
    });
    const treeIds = [...new Set(items.map((item) => item.id))];

    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: catalogTrees, error: catalogError } = await adminClient
      .from('trees')
      .select('id, name, price')
      .in('id', treeIds);
    if (catalogError) throw catalogError;

    const catalogById = new Map((catalogTrees || []).map((tree) => [tree.id, tree]));
    if (catalogById.size !== treeIds.length) {
      return res.status(400).json({ error: 'One or more selected trees are no longer available.' });
    }

    let totalPaisa = 0;
    const orderTrees = items.map(({ id, qty }) => {
      const catalogTree = catalogById.get(id);
      const price = Number(catalogTree.price);
      if (!Number.isFinite(price) || price < 0) {
        throw new Error('A selected tree has an invalid catalog price.');
      }

      const pricePaisa = Math.round(price * 100);
      totalPaisa += pricePaisa * qty;
      if (!Number.isSafeInteger(totalPaisa)) {
        throw new Error('The order total is too large.');
      }
      return {
        id: catalogTree.id,
        name: catalogTree.name,
        qty,
        price: pricePaisa / 100,
      };
    });
    const totalPrice = totalPaisa / 100;
    const orderCode = `TREE-${new Date().getFullYear()}-${randomUUID()}`;

    const { data: order, error: insertError } = await adminClient
      .from('orders')
      .insert({
        user_id: user.id,
        email: user.email,
        order_code: orderCode,
        full_name: fullName,
        phone,
        plant_in_name: plantInName,
        occasion,
        message,
        tehsil,
        union_council: unionCouncil,
        trees: orderTrees,
        total_price: totalPrice,
        status: totalPrice === 0 ? 'Confirmed' : 'Pending Payment',
      })
      .select('id, order_code, status, full_name, plant_in_name, occasion, union_council, trees, total_price, created_at')
      .single();

    if (insertError) throw insertError;
    return res.status(201).json({ order });
  } catch (error) {
    console.error('Unable to create tree order:', error);
    if (error instanceof OrderInputError) {
      return res.status(400).json({ error: error.message });
    }
    return res.status(500).json({ error: 'Could not create the order.' });
  }
}

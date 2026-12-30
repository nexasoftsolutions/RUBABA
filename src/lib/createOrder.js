import { supabase } from './supabaseClient';

export async function createOrder(orderPayload) {
  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError) return { data: null, error: sessionError };
  if (!session?.access_token) {
    return {
      data: null,
      error: new Error('You must be signed in to place a donation.'),
    };
  }

  let response;
  try {
    response = await fetch('/api/create-order', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${session.access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: orderPayload.fullName,
        phone: orderPayload.phone,
        plantInName: orderPayload.plantInName,
        occasion: orderPayload.occasion,
        message: orderPayload.message,
        tehsil: orderPayload.tehsil,
        unionCouncil: orderPayload.unionCouncil,
        selectedTrees: orderPayload.selectedTrees?.map((tree) => ({
          id: tree.id,
          qty: tree.qty,
        })),
      }),
    });
  } catch (error) {
    return {
      data: null,
      error: new Error('Could not reach the order service. Please try again.', {
        cause: error,
      }),
    };
  }

  const result = await response.json().catch(() => null);
  if (!response.ok) {
    return {
      data: null,
      error: new Error(result?.error || `Could not create order (HTTP ${response.status}).`),
    };
  }
  if (!result?.order?.id) {
    return {
      data: null,
      error: new Error('The order service returned an invalid response.'),
    };
  }

  return { data: result.order, error: null };
}

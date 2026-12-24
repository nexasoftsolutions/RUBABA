export const CONFIRMED_ORDER_STATUSES = ['Paid', 'Confirmed', 'Planted']
export const CONFIRMED_ORDERS_QUERY_KEY = ['admin-confirmed-orders']
export const CONFIRMED_ORDERS_COUNT_QUERY_KEY = ['admin-confirmed-orders-count']
export const ADMIN_ALL_ORDERS_QUERY_KEY = ['admin-all-orders']
export const ADMIN_AREAS_QUERY_KEY = ['admin-dashboard-areas']

const ORDER_PAGE_SIZE = 1000

export async function fetchAllAdminOrders(supabase) {
  const orders = []

  for (let from = 0; ; from += ORDER_PAGE_SIZE) {
    const { data, error } = await supabase
      .from('orders')
      .select('id, order_code, full_name, union_council, tehsil, trees, status, total_price, created_at')
      .order('created_at', { ascending: false })
      .range(from, from + ORDER_PAGE_SIZE - 1)

    if (error) throw error
    orders.push(...(data ?? []))
    if (!data || data.length < ORDER_PAGE_SIZE) return orders
  }
}

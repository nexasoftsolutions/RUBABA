import { ArrowDownToLine, CheckCircle2, ChevronDown, Search } from 'lucide-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { exportCsv } from '@/features/admin/lib/exportOrdersCsv.js'
import { supabase } from '@/lib/supabaseClient'
import { useForm, useWatch } from 'react-hook-form'
import { useMemo } from 'react'
import { toast } from 'react-toastify'

const ORDERS_QUERY_KEY = ['admin-confirmed-orders']
const ORDER_PROOF_BUCKET = 'order-planting-proofs'
const CONFIRMED_STATUSES = ['Paid', 'Confirmed', 'Planted']
const ALLOWED_PROOF_TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
}
const MAX_PROOF_SIZE = 5 * 1024 * 1024
const EMPTY_ORDERS = []

const statusStyles = {
  Paid: 'bg-[#e7f4e9] text-[#17632c]',
  Planted: 'bg-[#e7f4e9] text-[#17632c]',
  Confirmed: 'bg-[#e7f4e9] text-[#17632c]',
}

function formatDate(value) {
  if (!value) return 'Date unavailable'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

function formatAmount(value) {
  const amount = Number(value)
  return `PKR ${(Number.isFinite(amount) ? amount : 0).toLocaleString('en-PK')}`
}

function formatTrees(trees) {
  if (!Array.isArray(trees) || trees.length === 0) return 'Tree donation'
  return trees
    .map((tree) => `${Number(tree.qty) || 0} ${tree.name || 'Tree'}`)
    .join(', ')
}

function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold leading-tight ${statusStyles[status] || 'bg-[#e7f4e9] text-[#17632c]'}`}>
      {status}
    </span>
  )
}

function OrderStatusSelect({ order, onStatusChange, disabled, idPrefix = 'status' }) {
  const id = `${idPrefix}-${order.databaseId}`
  return (
    <>
      <label className="sr-only" htmlFor={id}>Update status for {order.id}</label>
      <span className="relative inline-flex items-center">
        <select
          className={`max-w-full appearance-none rounded-full border-0 py-1 pl-2.5 pr-6 text-[10px] font-semibold ${statusStyles[order.status]}`}
          disabled={disabled}
          id={id}
          value={order.status}
          onChange={(event) => onStatusChange(order, event.target.value)}
        >
          {CONFIRMED_STATUSES.map((status) => <option key={status}>{status}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2" size={11} aria-hidden="true" />
      </span>
    </>
  )
}

function OrderActions({ order, onUpload, onSendEmail, isUploading, isSending }) {
  const inputId = `proof-upload-${order.databaseId}`
  return (
    <div className="flex flex-col items-end gap-1.5 text-[10px] font-medium leading-tight">
      {order.plantingProofPath && (
        <span className="inline-flex items-center gap-1 text-[#176b2d]">
          <CheckCircle2 size={12} aria-hidden="true" /> Proof uploaded
        </span>
      )}
      <input
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        disabled={isUploading}
        id={inputId}
        type="file"
        onChange={(event) => {
          const file = event.target.files?.[0]
          if (file) onUpload(order, file)
          event.target.value = ''
        }}
      />
      <label
        className={`inline-flex min-h-8 cursor-pointer items-center justify-center rounded-full bg-[#e7f4e9] px-3 text-[10px] font-semibold text-[#17632c] ${isUploading ? 'pointer-events-none opacity-60' : 'hover:bg-[#d7ecdc]'}`}
        htmlFor={inputId}
      >
        {isUploading ? 'Uploading…' : order.plantingProofPath ? 'Replace Proof & Email' : 'Upload Proof & Email'}
      </label>
      <button
        className="min-h-7 cursor-pointer border-0 bg-transparent p-0 text-[#176b2d] underline-offset-2 hover:underline disabled:cursor-wait disabled:opacity-60"
        disabled={isSending}
        type="button"
        onClick={() => onSendEmail(order)}
      >
        {isSending ? 'Sending…' : order.plantingProofPath ? 'Resend Confirmation Email' : 'Send Confirmation Email'}
      </button>
    </div>
  )
}

function OrderRow({ order, onStatusChange, onUpload, onSendEmail, isBusy }) {
  return (
    <tr className="border-t border-[#e8eee9]">
      <td className="px-2 py-2.5 text-[10px] leading-[1.4] text-[#176b2d]">
        <span className="block font-medium">{order.id}</span>
        <span className="text-[#324c3c]">{order.date}</span>
      </td>
      <td className="px-2 py-2.5">
        <span className="block font-medium text-[#123b27]">{order.donor}</span>
        <span className="block text-[10px] text-[#587264]">{order.email}</span>
        <span className="text-[10px] text-[#587264]">{order.phone}</span>
      </td>
      <td className="px-2 py-2.5">{order.council}</td>
      <td className="px-2 py-2.5">
        <span className="block">{order.trees}</span>
        <span className="text-[10px] text-[#587264]">{order.payment}</span>
      </td>
      <td className="px-2 py-2.5">
        <OrderStatusSelect order={order} onStatusChange={onStatusChange} disabled={isBusy} />
      </td>
      <td className="px-2 py-2.5 text-right">
        <OrderActions
          order={order}
          onUpload={onUpload}
          onSendEmail={onSendEmail}
          isUploading={isBusy}
          isSending={isBusy}
        />
      </td>
    </tr>
  )
}

function OrderCard({ order, onStatusChange, onUpload, onSendEmail, isBusy }) {
  return (
    <article className="rounded-[12px] border border-[#e8eee9] bg-white p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="m-0 text-[11px] font-semibold text-[#176b2d]">{order.id}</p>
          <p className="mb-0 mt-1 text-[10px] text-[#587264]">{order.date}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 text-[11px]">
        <div>
          <span className="block text-[10px] text-[#587264]">Donor</span>
          <span className="font-medium">{order.donor}</span>
          <span className="block break-all text-[10px] text-[#587264]">{order.email}</span>
          <span className="block text-[10px] text-[#587264]">{order.phone}</span>
        </div>
        <div>
          <span className="block text-[10px] text-[#587264]">Union Council</span>
          <span>{order.council}</span>
        </div>
        <div>
          <span className="block text-[10px] text-[#587264]">Trees &amp; Payment</span>
          <span>{order.trees}</span>
          <span className="block text-[10px] text-[#587264]">{order.payment}</span>
        </div>
        <div className="flex items-end justify-end">
          <OrderStatusSelect order={order} onStatusChange={onStatusChange} disabled={isBusy} idPrefix="mobile-status" />
        </div>
      </div>
      <div className="mt-3 flex justify-end border-t border-[#e8eee9] pt-3">
        <OrderActions
          order={order}
          onUpload={onUpload}
          onSendEmail={onSendEmail}
          isUploading={isBusy}
          isSending={isBusy}
        />
      </div>
    </article>
  )
}

async function sendOrderEmail(orderId) {
  const { data: { session }, error: sessionError } = await supabase.auth.getSession()
  if (sessionError) throw sessionError
  if (!session?.access_token) throw new Error('Your admin session has expired. Sign in again.')

  const response = await fetch('/api/admin/send-order-confirmation', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ orderId }),
  })
  const result = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(result?.error || `Confirmation email could not be sent (HTTP ${response.status}).`)
  }
}

function OrdersPage() {
  const queryClient = useQueryClient()
  const { register, control } = useForm({
    defaultValues: {
      query: '',
      statusFilter: 'All Confirmed Orders',
      councilFilter: 'All Union Councils',
      methodFilter: 'All Payment Methods',
    },
  })
  const query = useWatch({ control, name: 'query' }) || ''
  const statusFilter = useWatch({ control, name: 'statusFilter' }) || 'All Confirmed Orders'
  const councilFilter = useWatch({ control, name: 'councilFilter' }) || 'All Union Councils'
  const methodFilter = useWatch({ control, name: 'methodFilter' }) || 'All Payment Methods'

  const ordersQuery = useQuery({
    queryKey: ORDERS_QUERY_KEY,
    retry: false,
    refetchInterval: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('id, order_code, email, full_name, phone, union_council, trees, total_price, status, created_at, planting_proof_path')
        .in('status', CONFIRMED_STATUSES)
        .order('created_at', { ascending: false })

      if (error) throw error
      return data ?? []
    },
  })

  const statusMutation = useMutation({
    mutationFn: async ({ order, status }) => {
      const { data, error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', order.databaseId)
        .in('status', CONFIRMED_STATUSES)
        .select('id')
        .maybeSingle()

      if (error) throw error
      if (!data) throw new Error('This order changed. Refresh the list and check its current status.')
    },
    onSuccess: () => toast.success('Order status updated.'),
    onError: (error) => toast.error(error.message || 'Could not update the order status.'),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEY }),
  })

  const emailMutation = useMutation({
    mutationFn: (order) => sendOrderEmail(order.databaseId),
    onSuccess: () => toast.success('Confirmation email sent to the user.'),
    onError: (error) => toast.error(error.message || 'Could not send the confirmation email.'),
  })

  const uploadProofMutation = useMutation({
    mutationFn: async ({ order, file }) => {
      if (!ALLOWED_PROOF_TYPES[file.type]) {
        throw new Error('Choose a JPG, PNG, or WebP image.')
      }
      if (file.size > MAX_PROOF_SIZE) {
        throw new Error('The proof image must be 5 MB or smaller.')
      }

      const path = `${order.databaseId}/${crypto.randomUUID()}.${ALLOWED_PROOF_TYPES[file.type]}`
      const { error: uploadError } = await supabase.storage
        .from(ORDER_PROOF_BUCKET)
        .upload(path, file, {
          cacheControl: '3600',
          contentType: file.type,
          upsert: false,
        })
      if (uploadError) throw uploadError

      let proofSaved = false
      try {
        const { data, error } = await supabase
          .from('orders')
          .update({ planting_proof_path: path })
          .eq('id', order.databaseId)
          .in('status', CONFIRMED_STATUSES)
          .select('id')
          .maybeSingle()

        if (error) throw error
        if (!data) throw new Error('This order is no longer confirmed. Refresh the list and try again.')
        proofSaved = true

        try {
          await sendOrderEmail(order.databaseId)
        } catch (error) {
          throw new Error(
            `Proof uploaded, but the confirmation email was not sent: ${error.message}`,
            { cause: error },
          )
        }
      } catch (error) {
        if (!proofSaved) {
          const { error: cleanupError } = await supabase.storage
            .from(ORDER_PROOF_BUCKET)
            .remove([path])
          if (cleanupError) {
            throw new Error(
              `${error.message} The uploaded proof could not be removed: ${cleanupError.message}`,
              { cause: error },
            )
          }
        }
        throw error
      }
    },
    onSuccess: () => toast.success('Plantation proof uploaded and emailed to the user.'),
    onError: (error) => toast.error(error.message || 'Could not upload the plantation proof.'),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEY }),
  })

  const orders = useMemo(() => (ordersQuery.data ?? EMPTY_ORDERS).map((order) => {
    const isFreePledge = Number(order.total_price) <= 0
    const method = isFreePledge ? 'Free Pledge' : 'SafePay'
    return {
      databaseId: order.id,
      id: order.order_code || order.id,
      date: formatDate(order.created_at),
      donor: order.full_name || 'Donor',
      email: order.email || 'Email unavailable',
      phone: order.phone || 'Phone unavailable',
      council: order.union_council || 'Not specified',
      trees: formatTrees(order.trees),
      payment: isFreePledge ? 'Free Pledge' : `${formatAmount(order.total_price)} • SafePay`,
      method,
      status: order.status,
      plantingProofPath: order.planting_proof_path,
    }
  }), [ordersQuery.data])

  const councils = useMemo(
    () => [...new Set(orders.map((order) => order.council))],
    [orders],
  )
  const filteredOrders = orders.filter((order) => {
    const searchable = `${order.id} ${order.donor} ${order.email} ${order.phone}`.toLowerCase()
    return (
      searchable.includes(query.toLowerCase()) &&
      (statusFilter === 'All Confirmed Orders' || order.status === statusFilter) &&
      (councilFilter === 'All Union Councils' || order.council === councilFilter) &&
      (methodFilter === 'All Payment Methods' || order.method === methodFilter)
    )
  })
  const isBusy = statusMutation.isPending || uploadProofMutation.isPending || emailMutation.isPending
  const updateStatus = (order, status) => statusMutation.mutate({ order, status })
  const uploadProof = (order, file) => uploadProofMutation.mutate({ order, file })
  const sendEmail = (order) => emailMutation.mutate(order)

  return (
    <div className="space-y-3">
      <section className="grid gap-2 rounded-[12px] border border-[#e8eee9] bg-white p-3 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-2.5">
        <label className="relative block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#587264]" size={15} aria-hidden="true" />
          <span className="sr-only">Search orders by ID, donor, email, or phone</span>
          <input
            className="h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] pl-9 pr-3 text-xs text-[#123b27] outline-none placeholder:text-[#7b8d82] focus:border-[#176b2d]"
            placeholder="Search Order ID, donor, email, or phone..."
            {...register('query')}
          />
        </label>
        <label>
          <span className="sr-only">Filter by status</span>
          <select className="h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] px-3 text-xs text-[#365442] outline-none focus:border-[#176b2d]" {...register('statusFilter')}>
            <option>All Confirmed Orders</option>
            {CONFIRMED_STATUSES.map((status) => <option key={status}>{status}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Filter by Union Council</span>
          <select className="h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] px-3 text-xs text-[#365442] outline-none focus:border-[#176b2d]" {...register('councilFilter')}>
            <option>All Union Councils</option>
            {councils.map((council) => <option key={council}>{council}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Filter by payment method</span>
          <select className="h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] px-3 text-xs text-[#365442] outline-none focus:border-[#176b2d]" {...register('methodFilter')}>
            <option>All Payment Methods</option>
            <option>SafePay</option>
            <option>Free Pledge</option>
          </select>
        </label>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#e8eee9]/70 bg-white p-3 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h2 className="m-0 text-sm font-semibold text-[#12602a] sm:text-base">Confirmed Tree Orders</h2>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#e7f4e9] px-2.5 py-1 text-[10px] font-semibold text-[#17632c]">{filteredOrders.length} orders shown</span>
            <button className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-[8px] bg-[#176b2d] px-2.5 text-[10px] font-semibold text-white sm:hidden" type="button" onClick={() => exportCsv(filteredOrders)}>
              <ArrowDownToLine size={13} aria-hidden="true" /> CSV
            </button>
          </div>
        </div>

        {ordersQuery.isLoading && <p className="m-0 px-2 py-8 text-center text-sm text-[#587264]">Loading confirmed orders…</p>}
        {ordersQuery.isError && <p className="m-0 px-2 py-8 text-center text-sm text-red-700" role="alert">Could not load confirmed orders: {ordersQuery.error.message}</p>}
        {!ordersQuery.isLoading && !ordersQuery.isError && (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-197.5 border-collapse text-left text-[10px] text-[#263f31]">
                <thead className="text-[10px] font-semibold text-[#476253]">
                  <tr className="border-b border-[#e8eee9]">
                    <th className="px-1.5 py-2">Order ID &amp; Date</th>
                    <th className="px-1.5 py-2">Donor, Email &amp; Phone</th>
                    <th className="px-1.5 py-2">Union Council</th>
                    <th className="px-1.5 py-2">Trees &amp; Payment</th>
                    <th className="px-1.5 py-2">Status</th>
                    <th className="px-1.5 py-2 text-right">Planting Proof &amp; Email</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <OrderRow
                      key={order.databaseId}
                      order={order}
                      onStatusChange={updateStatus}
                      onUpload={uploadProof}
                      onSendEmail={sendEmail}
                      isBusy={isBusy}
                    />
                  ))}
                </tbody>
              </table>
              {filteredOrders.length === 0 && <p className="m-0 px-2 py-8 text-center text-sm text-[#587264]">No confirmed orders match these filters.</p>}
            </div>

            <div className="space-y-2.5 md:hidden">
              {filteredOrders.map((order) => (
                <OrderCard
                  key={order.databaseId}
                  order={order}
                  onStatusChange={updateStatus}
                  onUpload={uploadProof}
                  onSendEmail={sendEmail}
                  isBusy={isBusy}
                />
              ))}
              {filteredOrders.length === 0 && <p className="m-0 px-2 py-8 text-center text-sm text-[#587264]">No confirmed orders match these filters.</p>}
              <button className="inline-flex min-h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-[#eaf4ec] text-xs font-semibold text-[#176b2d]" type="button" onClick={() => exportCsv(filteredOrders)}>
                <ArrowDownToLine size={14} aria-hidden="true" /> Export CSV
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  )
}

export default OrdersPage

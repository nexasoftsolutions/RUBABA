import { BadgeCheck, CircleX, Clock3, Copy, ListChecks, Search } from 'lucide-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm, useWatch } from 'react-hook-form'
import { supabase } from '@/lib/supabaseClient'
import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import {
  getPendingSafePayCutoff,
  PENDING_PAYMENTS_COUNT_QUERY_KEY,
  PENDING_PAYMENTS_QUERY_KEY,
} from '@/features/admin/lib/safepayQueries.js'
import {
  ADMIN_ALL_ORDERS_QUERY_KEY,
  CONFIRMED_ORDERS_COUNT_QUERY_KEY,
} from '@/features/admin/lib/orderQueries.js'

const EMPTY_PAYMENTS = []

function formatOrderTrees(trees) {
  if (!Array.isArray(trees) || trees.length === 0) return 'Tree donation'

  return trees
    .map((tree) => `${Number(tree.qty) || 0}× ${tree.name || 'Tree'}`)
    .join(', ')
}

function formatDateTime(createdAt) {
  if (!createdAt) return 'Date unavailable'

  const date = new Date(createdAt)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

function SafePayPage() {

  const queryClient = useQueryClient()
  
  const [copyError, setCopyError] = useState('')
  const { register, control } = useForm({
    defaultValues: { search: '' },
  })
  const search = useWatch({ control, name: 'search' }) || ''

  const paymentsQuery = useQuery({
    queryKey: PENDING_PAYMENTS_QUERY_KEY,
    retry: false,
    refetchInterval: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('id, order_code, user_id, status, full_name, email, phone, total_price, trees, tehsil, union_council, created_at')
        .eq('status', 'Pending Payment')
        .lt('created_at', getPendingSafePayCutoff())
        .order('created_at', { ascending: true })

      if (error) throw error
      return data
    },
  })

  const statusMutation = useMutation({
    mutationFn: async ({ order, status }) => {
      const { data, error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', order.id)
        .eq('status', 'Pending Payment')
        .select('id, user_id, status')
        .maybeSingle()

      if (error) throw error
      if (!data) {
        throw new Error('This order is no longer pending. Refresh the list and check its current status.')
      }

      return data
    },
    onSuccess: async (order) => {
      toast.success(
        order.status === 'Paid'
          ? 'Order marked as paid.'
          : 'Order marked as cancelled.',
      )
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: PENDING_PAYMENTS_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: PENDING_PAYMENTS_COUNT_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: CONFIRMED_ORDERS_COUNT_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: ADMIN_ALL_ORDERS_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: ['dashboard-orders', order.user_id] }),
        queryClient.invalidateQueries({ queryKey: ['dashboard-donation-totals', order.user_id] }),
      ])
    },
  })

  const payments = paymentsQuery.data ?? EMPTY_PAYMENTS
  const filteredPayments = useMemo(() => {
    const searchTerm = search.trim().toLowerCase()
    if (!searchTerm) return payments

    return payments.filter((payment) => [
      payment.order_code,
      payment.full_name,
      payment.email,
      payment.phone,
      payment.tehsil,
      payment.union_council,
      formatOrderTrees(payment.trees),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(searchTerm))
  }, [payments, search])

  async function copyPhoneNumber(payment) {
    setCopyError('')
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is unavailable in this browser.')
      }
      await navigator.clipboard.writeText(payment.phone)
      toast.success('Phone number copied.')
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      setCopyError(`Could not copy phone number: ${message}`)
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="m-0 text-xs text-[#587264]">
          Only orders still awaiting SafePay after 10 minutes need review. Successful payments are updated automatically.
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#fff0df] px-3 py-2 text-[10px] font-semibold text-[#974d19]">
          <Clock3 size={13} aria-hidden="true" />
          {payments.length} Pending &gt; 10 mins
        </span>
      </div>

      <form
        className="relative rounded-[12px] border border-[#e8eee9] bg-white p-3 shadow-[0_5px_18px_rgb(22_57_37/5%)]"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#587264]" size={15} aria-hidden="true" />
        <label className="sr-only" htmlFor="safepay-search">Search pending orders</label>
        <input
          id="safepay-search"
          className="h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] pl-9 pr-3 text-xs text-[#123b27] outline-none placeholder:text-[#7b8d82] focus:border-[#176b2d]"
          placeholder="Search order, donor, phone, or area..."
          autoComplete="off"
          {...register('search')}
        />
      </form>

      {paymentsQuery.isLoading && (
        <p className="rounded-2xl border border-[#e8eee9] bg-white px-4 py-10 text-center text-sm text-[#587264]" role="status">
          Loading pending SafePay orders…
        </p>
      )}
      {paymentsQuery.isError && (
        <p className="rounded-2xl border border-[#e8eee9] bg-white px-4 py-10 text-center text-sm text-[#974d19]" role="alert">
          Could not load pending orders: {paymentsQuery.error.message}
        </p>
      )}
      {statusMutation.isError && (
        <p className="text-[11px] text-[#974d19]" role="alert">
          Could not update order: {statusMutation.error.message}
        </p>
      )}
      {copyError && (
        <p className="text-[11px] text-[#974d19]" role="alert">
          {copyError}
        </p>
      )}

      {!paymentsQuery.isLoading && !paymentsQuery.isError && (
        <section className="space-y-2.5" aria-label="Pending SafePay payments">
          {filteredPayments.map((payment) => {
            const isUpdating =
              statusMutation.isPending &&
              statusMutation.variables?.order.id === payment.id
            const orderCode = payment.order_code || payment.id

            return (
              <article className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-3.5 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-4" key={payment.id}>
                <div className="flex flex-col gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-medium text-[#176b2d]">{orderCode}</span>
                      <span className="rounded-full bg-[#fff0df] px-2 py-0.5 text-[9px] font-semibold text-[#974d19]">
                        Pending Payment
                      </span>
                      <span className="rounded-full bg-[#f2f6f3] px-2 py-0.5 text-[9px] text-[#476253]">
                        {formatDateTime(payment.created_at)}
                      </span>
                    </div>
                    <p className="mb-0 mt-1 text-xs font-medium text-[#123b27]">
                      {payment.full_name || 'Donor'} · PKR {Number(payment.total_price || 0).toLocaleString()} ({formatOrderTrees(payment.trees)})
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] leading-relaxed text-[#587264]">
                      <span>{payment.email || 'Email unavailable'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{payment.phone || 'Phone unavailable'}</span>
                      <button
                        className="inline-flex cursor-pointer items-center gap-1 rounded border-0 bg-transparent p-0 font-semibold text-[#176b2d] hover:underline disabled:cursor-not-allowed disabled:text-[#86978c]"
                        type="button"
                        aria-label={`Copy ${payment.full_name || 'donor'}'s phone number`}
                        disabled={!payment.phone}
                        onClick={() => void copyPhoneNumber(payment)}
                      >
                        <Copy size={11} aria-hidden="true" />
                        Copy
                      </button>
                    </div>
                    <p className="mb-0 mt-1 wrap-break-words text-[10px] leading-relaxed text-[#587264]">
                      {[payment.tehsil, payment.union_council].filter(Boolean).join(' · ') || 'Area unavailable'}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 min-[480px]:flex-row min-[480px]:flex-wrap">
                    <button
                      className="inline-flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border-0 bg-[#e7f4e9] px-3 text-[10px] font-semibold text-[#17632c] transition-colors hover:bg-[#d9eedc] disabled:cursor-wait disabled:opacity-60"
                      type="button"
                      disabled={statusMutation.isPending}
                      onClick={() => statusMutation.mutate({ order: payment, status: 'Paid' })}
                    >
                      <ListChecks size={13} aria-hidden="true" />
                      {isUpdating && statusMutation.variables?.status === 'Paid' ? 'Updating…' : 'Mark as Paid Manually'}
                    </button>
                    <button
                      className="inline-flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border-0 bg-[#f6f9f7] px-3 text-[10px] font-semibold text-[#aa3f39] transition-colors hover:bg-[#fff0df] disabled:cursor-wait disabled:opacity-60"
                      type="button"
                      disabled={statusMutation.isPending}
                      onClick={() => statusMutation.mutate({ order: payment, status: 'Cancelled' })}
                    >
                      <CircleX size={13} aria-hidden="true" />
                      {isUpdating && statusMutation.variables?.status === 'Cancelled' ? 'Updating…' : 'Mark as Cancelled'}
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
          {filteredPayments.length === 0 && (
            <div className="rounded-2xl border border-[#e8eee9] bg-white px-4 py-10 text-center shadow-[0_5px_18px_rgb(22_57_37/5%)]">
              <BadgeCheck className="mx-auto text-[#176b2d]" size={24} aria-hidden="true" />
              <p className="mb-0 mt-2 text-sm font-medium text-[#365442]">
                {payments.length === 0
                  ? 'No orders are waiting for SafePay review.'
                  : 'No pending orders match your search.'}
              </p>
            </div>
          )}
        </section>
      )}
    </div>
  )
}

export default SafePayPage

import { BadgeCheck, CalendarDays, Clock3, ImageOff, Leaf, LoaderCircle, MapPin, Search, Sprout, Trees, UserRound } from 'lucide-react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { useAuthSession } from '@/hooks/useAuthSession'
import { Link, useSearchParams } from 'react-router'
import { useRouteId } from '@/hooks/useRouteId'
import { supabase } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'
import PageSeo from '@/components/PageSeo'
import { useForm } from 'react-hook-form'

const EMPTY_ORDERS = []

function formatDate(value) {
  if (!value) return 'Date unavailable'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'
  return new Intl.DateTimeFormat('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

function getTreeSummary(trees) {
  if (!Array.isArray(trees) || trees.length === 0) return 'Tree donation'
  return trees
    .map((tree) => `${Number(tree.qty) || 0} × ${tree.name || 'Tree'}`)
    .join(', ')
}

async function requestGuestTrackedOrder(orderCode, phone) {
  const response = await fetch('/api/track-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orderCode, phone }),
  })
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('Order tracking is unavailable here. Try again after the site API is running.')
  }
  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.error || 'Could not load this order.')
  }

  return result.order
}

function TrackingResult({ order }) {
  const [plantingPhotoFailed, setPlantingPhotoFailed] = useState(false)
  useEffect(() => setPlantingPhotoFailed(false), [order?.plantingProofUrl])

  if (!order) return null

  const isPlanted = order.status === 'Planted'
  const isConfirmed = ['Paid', 'Confirmed', 'Planted'].includes(order.status)
  const statusMessage = isPlanted
    ? 'Plantation marked complete'
    : isConfirmed
      ? 'Your order is confirmed and awaiting plantation'
      : order.status === 'Pending Payment'
        ? 'Waiting for payment confirmation'
        : order.status === 'Cancelled'
          ? 'This order was cancelled'
          : 'Latest order status'

  return (
    <section
      aria-live="polite"
      className="mx-auto mt-5 w-full max-w-4xl overflow-hidden rounded-2xl border border-outline-variant/70 bg-surface-lowest shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
    >
      <div className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 ${isPlanted ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-low text-on-surface-container'}`}>
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${isPlanted ? 'bg-primary text-on-primary' : 'bg-surface-lowest text-primary'}`}>
            {isPlanted ? <BadgeCheck size={21} aria-hidden="true" /> : <Clock3 size={20} aria-hidden="true" />}
          </span>
          <div className="min-w-0">
            <h2 className="m-0 text-base font-bold sm:text-lg">
              {isPlanted ? 'Tree planted' : order.status}
            </h2>
            <p className="m-0 mt-0.5 text-xs">{statusMessage}</p>
          </div>
        </div>
        <span className="min-w-0 max-w-full break-all rounded-lg bg-surface-lowest/80 px-3 py-2 font-mono text-xs font-semibold sm:max-w-[45%]">
          {order.orderCode}
        </span>
      </div>

      <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <Trees className="mt-0.5 shrink-0 text-primary" size={17} aria-hidden="true" />
          <div className="min-w-0">
            <p className="m-0 text-xs text-on-surface-variant">Trees</p>
            <p className="m-0 mt-1 wrap-break-word text-sm font-semibold">{getTreeSummary(order.trees)}</p>
          </div>
        </div>
        <div className="flex min-w-0 items-start gap-2.5">
          <MapPin className="mt-0.5 shrink-0 text-primary" size={17} aria-hidden="true" />
          <div className="min-w-0">
            <p className="m-0 text-xs text-on-surface-variant">Planting location</p>
            <p className="m-0 mt-1 wrap-break-word text-sm font-semibold">
              {[order.unionCouncil, order.tehsil].filter(Boolean).join(', ') || 'Not specified'}
            </p>
          </div>
        </div>
        <div className="flex min-w-0 items-start gap-2.5">
          <CalendarDays className="mt-0.5 shrink-0 text-primary" size={17} aria-hidden="true" />
          <div className="min-w-0">
            <p className="m-0 text-xs text-on-surface-variant">Order date</p>
            <p className="m-0 mt-1 text-sm font-semibold">{formatDate(order.createdAt)}</p>
          </div>
        </div>
        {order.fullName && (
          <div className="flex min-w-0 items-start gap-2.5 sm:col-span-2 lg:col-span-3">
            <UserRound className="mt-0.5 shrink-0 text-primary" size={17} aria-hidden="true" />
            <div className="min-w-0">
              <p className="m-0 text-xs text-on-surface-variant">Donated by</p>
              <p className="m-0 mt-1 wrap-break-word text-sm font-semibold">{order.fullName}</p>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-outline-variant/70 p-4 sm:p-5">
        <h3 className="m-0 flex items-center gap-2 text-sm font-bold text-primary">
          <Leaf size={17} aria-hidden="true" />
          Plantation photo
        </h3>
        {order.plantingProofUrl && !plantingPhotoFailed ? (
          <a
            className="mt-3 block overflow-hidden rounded-xl border border-outline-variant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            href={order.plantingProofUrl}
            rel="noreferrer"
            target="_blank"
          >
            <img
              alt={`Plantation proof for order ${order.orderCode}`}
              className="max-h-104 w-full object-cover"
              loading="lazy"
              onError={() => setPlantingPhotoFailed(true)}
              src={order.plantingProofUrl}
            />
          </a>
        ) : (
          <div
            className="mt-3 flex items-start gap-3 rounded-xl border border-outline-variant bg-surface-container-low p-4"
            role={order.plantingProofError ? 'alert' : undefined}
          >
            <ImageOff className="mt-0.5 shrink-0 text-on-surface-variant" size={18} aria-hidden="true" />
            <p className="m-0 text-sm leading-relaxed text-on-surface-variant">
              {plantingPhotoFailed
                ? 'The plantation photo could not be loaded. Check that the storage bucket is public and the image exists.'
                : order.plantingProofError ||
                  (isPlanted
                    ? 'This order is marked as planted. Photo proof is not available yet.'
                    : 'The planting photo will appear here after the field team uploads the proof.')}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default function TrackOrderPage() {

  const { user, loading: authLoading } = useAuthSession()
  
  const routeId = useRouteId()
  const [searchParams] = useSearchParams()
  const requestedOrderCode = searchParams.get('order') || ''
  
  const [selectedOrderCode, setSelectedOrderCode] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      orderCode: requestedOrderCode,
      phone: '',
    },
  })

  const accountOrdersQuery = useQuery({
    queryKey: ['tracked-account-orders', user?.id],
    enabled: Boolean(user?.id) && !authLoading,
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('id, order_code, status, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      return data ?? []
    },
  })

  const accountOrders = accountOrdersQuery.data ?? EMPTY_ORDERS
  const selectedAccountOrder = accountOrders.find(
    (order) => (order.order_code || order.id) === selectedOrderCode,
  )
  useEffect(() => {
    if (!accountOrders.length) return
    setSelectedOrderCode((current) => {
      if (accountOrders.some((order) => (order.order_code || order.id) === current)) {
        return current
      }
      if (requestedOrderCode && accountOrders.some((order) => order.order_code === requestedOrderCode)) {
        return requestedOrderCode
      }
      return accountOrders[0].order_code || accountOrders[0].id
    })
  }, [accountOrders, requestedOrderCode])

  const accountOrderQuery = useQuery({
    queryKey: ['tracked-account-order', user?.id, selectedAccountOrder?.id],
    enabled: Boolean(user?.id && selectedAccountOrder?.id),
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('id, order_code, status, full_name, union_council, tehsil, trees, created_at, planting_proof_path')
        .eq('id', selectedAccountOrder.id)
        .eq('user_id', user.id)
        .maybeSingle()

      if (error) throw error
      if (!data) throw new Error('This order was not found in your account.')

      let plantingProofUrl = ''
      let plantingProofError = ''
      if (data.planting_proof_path) {
        if (!data.planting_proof_path.startsWith(`${data.id}/`)) {
          plantingProofError = 'The plantation photo path is invalid.'
        } else {
          const { data: proofData } = supabase.storage
            .from('order-planting-proofs')
            .getPublicUrl(data.planting_proof_path)
          plantingProofUrl = proofData.publicUrl
        }
      }

      return {
        orderCode: data.order_code || data.id,
        status: data.status,
        fullName: data.full_name || '',
        unionCouncil: data.union_council || '',
        tehsil: data.tehsil || '',
        trees: Array.isArray(data.trees) ? data.trees : [],
        createdAt: data.created_at,
        plantingProofUrl,
        plantingProofError,
      }
    },
  })

  const guestLookupMutation = useMutation({
    mutationFn: ({ orderCode, phone }) => requestGuestTrackedOrder(orderCode, phone),
  })

  const submitGuestLookup = ({ orderCode, phone }) => {
    guestLookupMutation.mutate({
      orderCode: orderCode.trim(),
      phone: phone.trim(),
    })
  }

  const activeOrder = user ? accountOrderQuery.data : guestLookupMutation.data
  const activeLoading = user
    ? Boolean(selectedAccountOrder && accountOrderQuery.isFetching)
    : guestLookupMutation.isPending

  return (
    <div className="min-h-screen bg-surface text-on-surface antialiased">
      <PageSeo
        title="Track your order | RUBABA"
        description="Check your RUBABA tree order status and view plantation photo proof."
        noindex
      />
      <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface-lowest/95 backdrop-blur-sm">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link className="flex min-w-0 items-center gap-2" to="/">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-primary">
              <img alt="RUBABA logo" className="h-full w-full object-cover" src="/logo.jpeg" />
            </span>
            <span className="font-headline text-base font-extrabold tracking-tight text-primary sm:text-lg">
              RUBABA
            </span>
          </Link>
          <Link
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-sm"
            to={`/donate-tree/${routeId || 'home'}`}
          >
            <Sprout size={16} aria-hidden="true" />
            <span>Donate a tree</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <section className="mx-auto mb-7 max-w-2xl text-center sm:mb-9">
          <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-container text-primary">
            <Trees size={25} aria-hidden="true" />
          </span>
          <h1 className="m-0 text-balance font-headline text-2xl font-extrabold tracking-tight text-primary sm:text-3xl lg:text-4xl">
            Track your RUBABA tree order
          </h1>
          <p className="mx-auto mb-0 mt-3 max-w-xl text-pretty text-sm leading-relaxed text-on-surface-variant sm:text-base">
            Check your order status and view plantation photo proof once it has been uploaded by our field team.
          </p>
        </section>

        <div className="grid grid-cols-1 items-start gap-4 lg:gap-5">
          {authLoading ? (
            <p className="m-0 rounded-xl bg-surface-lowest p-4 text-sm text-on-surface-variant shadow-sm" role="status">
              Checking your sign-in…
            </p>
          ) : user ? (
            <section className="mx-auto w-full max-w-3xl rounded-2xl border border-outline-variant/70 bg-surface-lowest p-4 shadow-[0_4px_20px_rgba(0,0,0,0.05)] sm:p-6">
              <div className="mb-4 flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-container text-primary">
                  <UserRound size={20} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="m-0 text-base font-bold text-primary sm:text-lg">Your RUBABA orders</h2>
                  <p className="m-0 mt-1 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
                    Select an order linked to your signed-in account.
                  </p>
                </div>
              </div>

              {accountOrdersQuery.isLoading && (
                <p className="m-0 rounded-xl bg-surface-container-low p-3 text-sm text-on-surface-variant">Loading your orders…</p>
              )}
              {accountOrdersQuery.isError && (
                <p className="m-0 rounded-xl bg-error-container p-3 text-sm text-on-error-container" role="alert">
                  Could not load your orders: {accountOrdersQuery.error.message}
                </p>
              )}
              {!accountOrdersQuery.isLoading && !accountOrdersQuery.isError && accountOrders.length === 0 && (
                <p className="m-0 rounded-xl bg-surface-container-low p-3 text-sm text-on-surface-variant">
                  No orders are linked to this account yet.
                </p>
              )}
              {accountOrders.length > 0 && (
                <label className="block text-xs font-semibold text-on-surface sm:text-sm">
                  Choose an order
                  <select
                    className="mt-2 min-h-12 w-full cursor-pointer rounded-xl border border-outline-variant bg-surface px-3 text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    value={selectedOrderCode}
                    onChange={(event) => setSelectedOrderCode(event.target.value)}
                  >
                    {accountOrders.map((order) => {
                      const code = order.order_code || order.id
                      return (
                        <option key={order.id} value={code}>
                          {code} · {order.status} · {formatDate(order.created_at)}
                        </option>
                      )
                    })}
                  </select>
                </label>
              )}
            </section>
          ) : (
            <section className="mx-auto w-full max-w-3xl rounded-2xl border border-outline-variant/70 bg-surface-lowest p-4 shadow-[0_4px_20px_rgba(0,0,0,0.05)] sm:p-6">
              <div className="mb-4 flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary-container text-on-secondary-container">
                  <Search size={20} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="m-0 text-base font-bold text-primary sm:text-lg">Continue as a guest</h2>
                  <p className="m-0 mt-1 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
                    Enter the order ID and the phone number used when the order was placed.
                  </p>
                </div>
              </div>

              <form className="space-y-3" noValidate onSubmit={handleSubmit(submitGuestLookup)}>
                <label className="block text-xs font-semibold text-on-surface sm:text-sm" htmlFor="guest-order-code">
                  Order ID
                  <input
                    autoCapitalize="none"
                    autoComplete="off"
                    className="mt-2 min-h-12 w-full rounded-xl border border-outline-variant bg-surface px-3 font-mono text-sm text-on-surface placeholder:font-sans placeholder:text-outline outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    id="guest-order-code"
                    placeholder="Paste your RUBABA order ID"
                    {...register('orderCode', {
                      required: 'Enter your order ID.',
                      maxLength: { value: 128, message: 'Order ID is too long.' },
                    })}
                  />
                  {errors.orderCode && <span className="mt-1 block text-xs text-error">{errors.orderCode.message}</span>}
                </label>

                <label className="block text-xs font-semibold text-on-surface sm:text-sm" htmlFor="guest-phone">
                  Phone number used for the order
                  <input
                    autoComplete="tel"
                    className="mt-2 min-h-12 w-full rounded-xl border border-outline-variant bg-surface px-3 text-sm text-on-surface placeholder:text-outline outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    id="guest-phone"
                    inputMode="tel"
                    placeholder="e.g. 03xx xxxxxxx"
                    type="tel"
                    {...register('phone', {
                      required: 'Enter the phone number used for the order.',
                      validate: (value) => {
                        const digits = value.replace(/\D/g, '')
                        return (digits.length >= 10 && digits.length <= 15) || 'Enter a valid phone number.'
                      },
                    })}
                  />
                  {errors.phone && <span className="mt-1 block text-xs text-error">{errors.phone.message}</span>}
                </label>

                <button
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  disabled={guestLookupMutation.isPending}
                  type="submit"
                >
                  {guestLookupMutation.isPending
                    ? <LoaderCircle className="animate-spin" size={18} aria-hidden="true" />
                    : <Search size={18} aria-hidden="true" />}
                  {guestLookupMutation.isPending ? 'Checking order…' : 'Track my order'}
                </button>
              </form>
              <p className="mb-0 mt-3 text-xs leading-relaxed text-on-surface-variant">
                Your phone number is checked securely and is not shown in the tracking result.
              </p>
              <p className="mb-0 mt-3 text-xs text-on-surface-variant">
                Have an account?{' '}
                <Link className="font-semibold text-primary hover:underline" to={`/auth/login/${routeId || 'user'}`}>
                  Sign in
                </Link>
              </p>
              {guestLookupMutation.isError && (
                <p className="mb-0 mt-3 rounded-xl bg-error-container p-3 text-sm text-on-error-container" role="alert">
                  {guestLookupMutation.error.message}
                </p>
              )}
            </section>
          )}
        </div>

        {user && accountOrderQuery.isError && (
          <p className="mx-auto mb-0 mt-5 w-full max-w-4xl rounded-xl bg-error-container p-3 text-sm text-on-error-container" role="alert">
            Could not load tracking details: {accountOrderQuery.error.message}
          </p>
        )}
        {activeLoading && (
          <p className="mx-auto mb-0 mt-5 flex w-full max-w-4xl items-center justify-center gap-2 rounded-xl bg-surface-lowest p-5 text-sm text-on-surface-variant" role="status">
            <LoaderCircle className="animate-spin" size={18} aria-hidden="true" />
            Loading tracking details…
          </p>
        )}
        {!activeLoading && activeOrder && <TrackingResult order={activeOrder} />}
      </main>
    </div>
  )
}

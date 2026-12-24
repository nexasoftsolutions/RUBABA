import { BadgeCheck, CheckCircle2, Clock3, MessageCircle, Search, Trash2, X } from 'lucide-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { supabase } from '@/lib/supabaseClient'
import { toast } from 'react-toastify'

const APPLICATIONS_QUERY_KEY = ['contact-submissions', 'admin']
const APPLICATIONS_COUNT_QUERY_KEY = ['contact-submissions-count', 'admin']
const EMPTY_APPLICATIONS = []

function formatDate(value) {
  if (!value) return 'Date unavailable'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

function ApplicationCard({ application, onApprove, onDelete, isApproving, isDeleting }) {
  const fullName = application.full_name || 'Unnamed applicant'
  const initials = fullName
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  const status = String(application.status || 'pending').toLowerCase()
  const isApproved = status === 'approved'
  const phoneDigits = String(application.phone || '').replace(/\D/g, '')
  const canMessage = phoneDigits.length >= 10
  const whatsappMessage = `Hello ${fullName}, thanks for contacting RUBABA about ${application.reason}.`
  const isBusy = isApproving || isDeleting

  return (
    <article className="min-w-0 rounded-[12px] border border-[#e8eee9]/70 bg-white p-3.5 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e7f4e9] text-[10px] font-semibold text-[#176b2d]" aria-hidden="true">
            {initials || 'A'}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h2 className="m-0 text-xs font-semibold text-[#123b27] sm:text-sm">{fullName}</h2>
              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold capitalize ${isApproved ? 'bg-[#e7f4e9] text-[#17632c]' : 'bg-[#fff0df] text-[#974d19]'}`}>
                {isApproved
                  ? <BadgeCheck size={11} aria-hidden="true" />
                  : <Clock3 size={11} aria-hidden="true" />}
                {status}
              </span>
            </div>
            <p className="mb-0 mt-1 wrap-break-word text-[10px] leading-relaxed text-[#587264]">
              <a className="text-inherit underline-offset-2 hover:underline" href={`mailto:${application.email}`}>
                {application.email}
              </a>
              {' · '}
              <a className="text-inherit underline-offset-2 hover:underline" href={`tel:${application.phone}`}>
                {application.phone}
              </a>
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2 pl-11 sm:pl-0">
          {canMessage ? (
            <a
              className="inline-flex min-h-8 items-center justify-center gap-1.5 rounded-[8px] bg-[#e7f4e9] px-2.5 text-[10px] font-semibold text-[#17632c] no-underline transition-colors hover:bg-[#d4ead9]"
              href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Message ${fullName} on WhatsApp`}
            >
              <MessageCircle size={13} aria-hidden="true" />
              WhatsApp
            </a>
          ) : (
            <button
              className="inline-flex min-h-8 cursor-not-allowed items-center justify-center gap-1.5 rounded-[8px] border-0 bg-[#edf1ee] px-2.5 text-[10px] font-semibold text-[#7b8d82]"
              type="button"
              disabled
              title="A valid phone number is required."
            >
              <MessageCircle size={13} aria-hidden="true" />
              WhatsApp
            </button>
          )}
          <button
            className="inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border-0 bg-[#176b2d] px-2.5 text-[10px] font-semibold text-white transition-colors hover:bg-[#125623] disabled:cursor-not-allowed disabled:opacity-60"
            type="button"
            onClick={() => onApprove(application)}
            disabled={isApproved || isBusy}
            aria-label={`Approve ${fullName}'s application`}
          >
            <CheckCircle2 size={13} aria-hidden="true" />
            {isApproving ? 'Approving…' : isApproved ? 'Approved' : 'Approve'}
          </button>
          <button
            className="inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border-0 bg-[#f6f9f7] px-2.5 text-[10px] font-semibold text-[#365442] transition-colors hover:bg-[#fff0df] hover:text-[#974d19] disabled:cursor-wait disabled:opacity-60"
            type="button"
            onClick={() => onDelete(application)}
            disabled={isBusy}
            aria-label={`Delete ${fullName}'s application`}
          >
            <Trash2 size={12} aria-hidden="true" />
            {isDeleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>

      <dl className="mb-0 mt-3 grid grid-cols-1 gap-x-3 gap-y-2 border-t border-[#e8eee9] pt-2.5 text-[10px] min-[420px]:grid-cols-2 xl:grid-cols-4">
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">City</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">{application.city}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">Organisation</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">{application.organization || 'Not provided'}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">Reason to contact</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">{application.reason}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">Submitted</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">{formatDate(application.created_at)}</dd>
        </div>
      </dl>

      <div className="mt-2.5 rounded-[8px] bg-[#f5f8f6] px-3 py-2">
        <p className="m-0 text-[9px] font-medium text-[#476253]">Message</p>
        <p className="mb-0 mt-1 wrap-break-word text-[10px] leading-relaxed text-[#476253]">
          {application.message || 'No message provided.'}
        </p>
      </div>
    </article>
  )
}

function ApplicationsPage() {

  const queryClient = useQueryClient()
  
  const [applicationPendingDelete, setApplicationPendingDelete] = useState(null)
  const { register, control } = useForm({
    defaultValues: {
      query: '',
      statusFilter: 'all',
    },
  })
  
  const query = useWatch({ control, name: 'query' }) || ''
  const statusFilter = useWatch({ control, name: 'statusFilter' }) || 'all'

  const applicationsQuery = useQuery({
    queryKey: APPLICATIONS_QUERY_KEY,
    retry: false,
    refetchInterval: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('contact_submissions')
        .select('id, full_name, city, email, phone, organization, reason, message, status, created_at')
        .order('created_at', { ascending: false })

      if (error) throw error
      return data ?? []
    },
  })

  const approveMutation = useMutation({
    mutationFn: async (application) => {
      const { data, error } = await supabase
        .from('contact_submissions')
        .update({ status: 'approved' })
        .eq('id', application.id)
        .eq('status', 'pending')
        .select('id, status')
        .maybeSingle()

      if (error) throw error
      if (!data) throw new Error('This application has already changed. Refresh the list and try again.')
      return data
    },
    onSuccess: async () => {
      toast.success('Application approved.')
      await queryClient.invalidateQueries({ queryKey: APPLICATIONS_QUERY_KEY })
    },
    onError: (error) => toast.error(error.message || 'Could not approve this application.'),
  })

  const deleteMutation = useMutation({
    mutationFn: async (application) => {
      const { data, error } = await supabase
        .from('contact_submissions')
        .delete()
        .eq('id', application.id)
        .select('id')
        .maybeSingle()

      if (error) throw error
      if (!data) throw new Error('This application was not found. Refresh the list and try again.')
      return data
    },
    onSuccess: async () => {
      setApplicationPendingDelete(null)
      toast.success('Application deleted.')
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: APPLICATIONS_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: APPLICATIONS_COUNT_QUERY_KEY }),
      ])
    },
    onError: (error) => toast.error(error.message || 'Could not delete this application.'),
  })

  const applications = applicationsQuery.data ?? EMPTY_APPLICATIONS
  const filteredApplications = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()

    return applications.filter((application) => {
      const searchable = [
        application.full_name,
        application.city,
        application.email,
        application.phone,
        application.organization,
        application.reason,
        application.message,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      const matchesStatus =
        statusFilter === 'all' ||
        String(application.status || 'pending').toLowerCase() === statusFilter

      return searchable.includes(searchTerm) && matchesStatus
    })
  }, [applications, query, statusFilter])

  const isMutating = approveMutation.isPending || deleteMutation.isPending

  function requestDelete(application) {
    deleteMutation.reset()
    setApplicationPendingDelete(application)
  }

  function closeDeleteDialog() {
    if (deleteMutation.isPending) return
    setApplicationPendingDelete(null)
    deleteMutation.reset()
  }

  useEffect(() => {
    if (!applicationPendingDelete) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape' && !deleteMutation.isPending) {
        setApplicationPendingDelete(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [applicationPendingDelete, deleteMutation.isPending])

  return (
    <div className="min-w-0 space-y-3">
      <form
        className="flex flex-col gap-2.5 rounded-[12px] border border-[#e8eee9] bg-white p-3 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:flex-row sm:items-center sm:justify-between"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="relative block min-w-0 flex-1 sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#587264]" size={15} aria-hidden="true" />
          <span className="sr-only">Search by name, organisation, city, or reason</span>
          <input
            className="h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] pl-9 pr-3 text-xs text-[#123b27] outline-none placeholder:text-[#7b8d82] focus:border-[#176b2d]"
            placeholder="Search by name, organisation, city, or reason…"
            autoComplete="off"
            {...register('query')}
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
          <span className="rounded-full bg-[#e7f4e9] px-2.5 py-1 text-[10px] font-semibold text-[#17632c]">
            {applications.length} {applications.length === 1 ? 'Application' : 'Applications'}
          </span>
          <label className="flex items-center gap-2 text-[10px] font-medium text-[#476253]">
            Status:
            <select
              className="h-9 min-w-30 cursor-pointer rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] px-2.5 text-[11px] font-normal text-[#365442] outline-none focus:border-[#176b2d]"
              {...register('statusFilter')}
            >
              <option value="all">All Applications</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
            </select>
          </label>
        </div>
      </form>

      {applicationsQuery.isLoading && (
        <p className="rounded-[12px] border border-[#e8eee9] bg-white px-4 py-10 text-center text-sm text-[#587264]" role="status">
          Loading applications…
        </p>
      )}
      {applicationsQuery.isError && (
        <p className="rounded-[12px] border border-[#e8eee9] bg-white px-4 py-10 text-center text-sm text-[#974d19]" role="alert">
          Could not load applications: {applicationsQuery.error.message}
        </p>
      )}
      {approveMutation.isError && (
        <p className="text-[11px] text-[#974d19]" role="alert">
          Could not approve application: {approveMutation.error.message}
        </p>
      )}

      {!applicationsQuery.isLoading && !applicationsQuery.isError && (
        <section className="space-y-2.5" aria-label="Contact applications">
          {filteredApplications.map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              onApprove={(selectedApplication) => approveMutation.mutate(selectedApplication)}
              onDelete={requestDelete}
              isApproving={approveMutation.isPending && approveMutation.variables?.id === application.id}
              isDeleting={deleteMutation.isPending && deleteMutation.variables?.id === application.id}
            />
          ))}
          {filteredApplications.length === 0 && (
            <div className="rounded-[12px] border border-[#e8eee9] bg-white px-4 py-10 text-center text-sm text-[#587264]">
              No applications match your search.
            </div>
          )}
        </section>
      )}

      {applicationPendingDelete && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-[#0d2216]/45 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDeleteDialog()
          }}
        >
          <section
            className="w-full max-w-md rounded-2xl border border-[#e8eee9] bg-white p-5 shadow-[0_20px_60px_rgb(13_34_22/25%)] sm:p-6"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-application-title"
            aria-describedby="delete-application-description"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 id="delete-application-title" className="m-0 text-base font-semibold text-[#123b27]">
                Delete this application?
              </h2>
              <button
                className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-[#f5f8f6] text-[#587264] hover:bg-[#e8eee9] disabled:cursor-wait disabled:opacity-60"
                type="button"
                aria-label="Close delete confirmation"
                disabled={deleteMutation.isPending}
                onClick={closeDeleteDialog}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <p id="delete-application-description" className="mb-0 mt-2 text-xs leading-relaxed text-[#587264]">
              This will permanently delete {applicationPendingDelete.full_name || 'this applicant'}’s contact submission.
            </p>
            {deleteMutation.isError && (
              <p className="mb-0 mt-3 text-[11px] text-[#974d19]" role="alert">
                Could not delete application: {deleteMutation.error.message}
              </p>
            )}
            <div className="mt-5 grid grid-cols-2 gap-2">
              <button
                className="inline-flex min-h-10 w-full min-w-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#e8eee9] bg-white px-3 text-xs font-semibold text-[#365442] hover:bg-[#f5f8f6] disabled:cursor-not-allowed disabled:opacity-60"
                type="button"
                disabled={deleteMutation.isPending}
                onClick={closeDeleteDialog}
              >
                Cancel
              </button>
              <button
                className="inline-flex min-h-10 w-full min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border-0 bg-[#a33a32] px-3 text-xs font-semibold text-white hover:bg-[#8c2f29] disabled:cursor-wait disabled:opacity-60"
                type="button"
                disabled={deleteMutation.isPending}
                onClick={() => deleteMutation.mutate(applicationPendingDelete)}
              >
                <Trash2 size={13} aria-hidden="true" />
                {deleteMutation.isPending ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </section>
        </div>
      )}

      {isMutating && <span className="sr-only" role="status">Updating application…</span>}
    </div>
  )
}

export default ApplicationsPage

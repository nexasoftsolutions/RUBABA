import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CheckCircle2, Search, Trash2 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { supabase } from '@/lib/supabaseClient'
import { toast } from 'react-toastify'

const VOLUNTEERS_QUERY_KEY = ['volunteer-applications', 'admin']
const EMPTY_APPLICANTS = []

function WhatsAppIcon() {
  return (
    <svg className="shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M7.7 6.5a1 1 0 0 1 1.4.1l1.4 1.9a1 1 0 0 1-.1 1.3l-.9.9a9 9 0 0 0 3.8 3.8l.9-.9a1 1 0 0 1 1.3-.1l1.9 1.4a1 1 0 0 1 .1 1.4l-.8 1c-.6.7-1.5 1-2.4.7-5.1-1.6-8.9-5.4-10.5-10.5-.3-.9 0-1.8.7-2.4l1-.8Z"
        fill="currentColor"
      />
    </svg>
  )
}

function formatDate(value) {
  if (!value) return 'Not provided'

  const date = new Date(value.length === 10 ? `${value}T00:00:00` : value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
  }).format(date)
}

function VolunteerCard({ applicant, onApprove, onDelete, isApproving, isDeleting }) {
  const fullName = applicant.full_name || 'Unnamed applicant'
  const initials = fullName
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  const phoneDigits = String(applicant.phone || '').replace(/\D/g, '')
  const canContact = Boolean(applicant.contact_consent && phoneDigits.length >= 7)
  const isApproved = String(applicant.status || '').toLowerCase() === 'approved'
  const statusLabel = String(applicant.status || 'pending')
    .replace(/[_-]/g, ' ')
    .toLowerCase()
  const whatsappMessage = `Hi ${fullName}, thank you for applying to volunteer with RUBABA.`

  return (
    <article className="min-w-0 rounded-[12px] border border-[#e8eee9]/70 bg-white p-3.5 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e7f4e9] text-[10px] font-semibold text-[#176b2d] sm:size-9" aria-hidden="true">
            {initials || 'V'}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h2 className="m-0 text-xs font-semibold text-[#123b27]">{fullName}</h2>
              <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold capitalize ${isApproved ? 'bg-[#e7f4e9] text-[#17632c]' : 'bg-[#fff0df] text-[#974d19]'}`}>
                {statusLabel}
              </span>
            </div>
            <p className="mb-0 mt-1 wrap-break-word text-[10px] leading-relaxed text-[#587264]">
              {applicant.phone || 'No phone'} <span aria-hidden="true">·</span> {applicant.email || 'No email'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap shrink-0 gap-2 pl-10.5 sm:pl-0">
          {canContact ? (
            <a
              className="inline-flex min-h-8 items-center justify-center gap-1.5 rounded-[8px] bg-[#176b2d] px-2.5 text-[10px] font-semibold text-white no-underline transition-colors hover:bg-[#125623]"
              href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Message ${fullName} on WhatsApp`}
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          ) : (
            <button
              className="inline-flex min-h-8 cursor-not-allowed items-center justify-center gap-1.5 rounded-[8px] border-0 bg-[#edf1ee] px-2.5 text-[10px] font-semibold text-[#7b8d82]"
              type="button"
              disabled
              title={applicant.contact_consent ? 'A valid phone number is required.' : 'The applicant has not consented to contact.'}
            >
              <WhatsAppIcon />
              WhatsApp
            </button>
          )}
          <button
            className="inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border-0 bg-[#e7f4e9] px-2.5 text-[10px] font-semibold text-[#17632c] transition-colors hover:bg-[#d4ead9] disabled:cursor-wait disabled:opacity-60"
            type="button"
            onClick={() => onApprove(applicant)}
            disabled={isApproved || isApproving || isDeleting}
            aria-label={`Approve ${fullName}`}
          >
            <CheckCircle2 size={13} aria-hidden="true" />
            {isApproving ? 'Approving…' : isApproved ? 'Approved' : 'Approve'}
          </button>
          <button
            className="inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border-0 bg-[#f6f9f7] px-2.5 text-[10px] font-semibold text-[#365442] transition-colors hover:bg-[#fff0df] hover:text-[#974d19] disabled:cursor-wait disabled:opacity-60"
            type="button"
            onClick={() => onDelete(applicant)}
            disabled={isDeleting || isApproving}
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
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">{applicant.city || 'Not provided'}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">Occupation / Organisation</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">
            {[applicant.occupation, applicant.organisation].filter(Boolean).join(' · ') || 'Not provided'}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">Interest / Availability</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">
            {[applicant.interest_area, applicant.availability].filter(Boolean).join(' · ') || 'Not provided'}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">Gender / Date of Birth</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">
            {[applicant.gender, formatDate(applicant.date_of_birth)].filter(Boolean).join(' · ')}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">Applied</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">{formatDate(applicant.created_at)}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">Contact permission</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">
            {applicant.contact_consent ? 'Granted' : 'Not granted'}
          </dd>
        </div>
      </dl>

      <blockquote className="mb-0 mt-2.5 rounded-[8px] bg-[#f5f8f6] px-3 py-2 text-[10px] leading-relaxed text-[#476253]">
        {applicant.motivation || 'No motivation message provided.'}
      </blockquote>
    </article>
  )
}

function VolunteersPage() {

  const [applicantPendingDelete, setApplicantPendingDelete] = useState(null)
  
  const queryClient = useQueryClient()
  const { register, control } = useForm({
    defaultValues: {
      query: '',
      statusFilter: 'all',
    },
  })
  const query = useWatch({ control, name: 'query' }) || ''
  const statusFilter = useWatch({ control, name: 'statusFilter' }) || 'all'

  const volunteersQuery = useQuery({
    queryKey: VOLUNTEERS_QUERY_KEY,
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('volunteer_applications')
        .select('id, full_name, email, phone, city, interest_area, availability, motivation, contact_consent, status, created_at, gender, date_of_birth, occupation, organisation')
        .order('created_at', { ascending: false })

      if (error) throw error
      return data
    },
  })

  const approveMutation = useMutation({
    mutationFn: async (applicant) => {
      const { data, error } = await supabase
        .from('volunteer_applications')
        .update({ status: 'approved' })
        .eq('id', applicant.id)
        .select('id, status')
        .single()

      if (error) throw error
      return data
    },
    onSuccess: async () => {
      toast.success('Volunteer application approved.')
      await queryClient.invalidateQueries({ queryKey: VOLUNTEERS_QUERY_KEY })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (applicant) => {
      const { data, error } = await supabase
        .from('volunteer_applications')
        .delete()
        .eq('id', applicant.id)
        .select('id')
        .single()

      if (error) throw error
      return data
    },
    onSuccess: async () => {
      setApplicantPendingDelete(null)
      toast.success('Volunteer application deleted.')
      await queryClient.invalidateQueries({ queryKey: VOLUNTEERS_QUERY_KEY })
    },
  })

  const applicants = volunteersQuery.data ?? EMPTY_APPLICANTS
  const filteredApplicants = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()

    return applicants.filter((applicant) => {
      const searchable = [
        applicant.full_name,
        applicant.phone,
        applicant.email,
        applicant.city,
        applicant.occupation,
        applicant.organisation,
        applicant.interest_area,
        applicant.availability,
        applicant.motivation,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      const matchesStatus =
        statusFilter === 'all' ||
        String(applicant.status || 'pending').toLowerCase() === statusFilter

      return searchable.includes(searchTerm) && matchesStatus
    })
  }, [applicants, query, statusFilter])

  function requestDelete(applicant) {
    deleteMutation.reset()
    setApplicantPendingDelete(applicant)
  }

  function closeDeleteDialog() {
    if (deleteMutation.isPending) return
    setApplicantPendingDelete(null)
    deleteMutation.reset()
  }

  useEffect(() => {
    if (!applicantPendingDelete) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape' && !deleteMutation.isPending) {
        setApplicantPendingDelete(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [applicantPendingDelete, deleteMutation.isPending])

  return (
    <div className="space-y-3">
      <form
        className="flex flex-col gap-2.5 rounded-[12px] border border-[#e8eee9] bg-white p-3 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:flex-row sm:items-center sm:justify-between"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="relative block min-w-0 flex-1 sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#587264]" size={15} aria-hidden="true" />
          <span className="sr-only">Search volunteers by name, city, phone, or area</span>
          <input
            className="h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] pl-9 pr-3 text-xs text-[#123b27] outline-none placeholder:text-[#7b8d82] focus:border-[#176b2d]"
            placeholder="Search by name, city, phone, or area..."
            autoComplete="off"
            {...register('query')}
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
          <span className="rounded-full bg-[#e7f4e9] px-2.5 py-1 text-[10px] font-semibold text-[#17632c]">
            {applicants.length} Volunteer Requests
          </span>
          <label className="flex items-center gap-2 text-[10px] font-medium text-[#476253]">
            Status:
            <select
              className="h-9 min-w-30 rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] px-2.5 text-[11px] font-normal text-[#365442] outline-none focus:border-[#176b2d]"
              {...register('statusFilter')}
            >
              <option value="all">All Requests</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
            </select>
          </label>
        </div>
      </form>

      {volunteersQuery.isLoading && (
        <p className="rounded-[12px] border border-[#e8eee9] bg-white px-4 py-10 text-center text-sm text-[#587264]" role="status">
          Loading volunteer applications…
        </p>
      )}
      {volunteersQuery.isError && (
        <p className="rounded-[12px] border border-[#e8eee9] bg-white px-4 py-10 text-center text-sm text-[#974d19]" role="alert">
          Could not load volunteer applications: {volunteersQuery.error.message}
        </p>
      )}
      {approveMutation.isError && (
        <p className="text-[11px] text-[#974d19]" role="alert">
          Could not approve application: {approveMutation.error.message}
        </p>
      )}

      {!volunteersQuery.isLoading && !volunteersQuery.isError && (
        <section className="space-y-2.5" aria-label="Volunteer applications">
          {filteredApplicants.map((applicant) => (
            <VolunteerCard
              key={applicant.id}
              applicant={applicant}
              onApprove={(selectedApplicant) => approveMutation.mutate(selectedApplicant)}
              onDelete={requestDelete}
              isApproving={approveMutation.isPending && approveMutation.variables?.id === applicant.id}
              isDeleting={deleteMutation.isPending && deleteMutation.variables?.id === applicant.id}
            />
          ))}
          {filteredApplicants.length === 0 && (
            <div className="rounded-[12px] border border-[#e8eee9] bg-white px-4 py-10 text-center text-sm text-[#587264]">
              No volunteer applications match your search.
            </div>
          )}
        </section>
      )}

      {applicantPendingDelete && (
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
            aria-labelledby="delete-volunteer-title"
            aria-describedby="delete-volunteer-description"
          >
            <h2 id="delete-volunteer-title" className="m-0 text-center text-base font-semibold text-[#123b27]">
              Delete this application?
            </h2>
            <p id="delete-volunteer-description" className="mb-0 mt-2 text-center text-xs leading-relaxed text-[#587264]">
              This will permanently delete {applicantPendingDelete.full_name || 'this volunteer'}’s application.
            </p>
            {deleteMutation.isError && (
              <p className="mb-0 mt-3 text-center text-[11px] text-[#974d19]" role="alert">
                Could not delete application: {deleteMutation.error.message}
              </p>
            )}
            <div className="mt-5 flex justify-center gap-2">
              <button
                className="min-h-9 cursor-pointer rounded-[8px] border border-[#e8eee9] bg-white px-4 text-xs font-semibold text-[#365442] hover:bg-[#f5f8f6] disabled:cursor-not-allowed disabled:opacity-60"
                type="button"
                disabled={deleteMutation.isPending}
                onClick={closeDeleteDialog}
              >
                Cancel
              </button>
              <button
                className="min-h-9 cursor-pointer rounded-[8px] border-0 bg-[#a33c2b] px-4 text-xs font-semibold text-white hover:bg-[#842d20] disabled:cursor-wait disabled:opacity-60"
                type="button"
                disabled={deleteMutation.isPending}
                onClick={() => deleteMutation.mutate(applicantPendingDelete)}
              >
                {deleteMutation.isPending ? 'Deleting…' : 'Delete Application'}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default VolunteersPage

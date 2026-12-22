import { useMemo, useState } from 'react'
import { MessageSquareText, Search, Trash2 } from 'lucide-react'

const initialApplicants = [
  {
    id: 'volunteer-hamza',
    name: 'Hamza Malik',
    phone: '+92 300 4128890',
    email: 'hamza.malik@gmail.com',
    city: 'Lahore (UC-14 Gulberg III)',
    occupation: 'Student • Govt. College Lahore',
    availability: 'Tree Planting • Weekends',
    gender: 'Male',
    dateOfBirth: '14/08/2002',
    note: 'I lead our college eco-society and want to organize weekend plantation drives along canal banks.',
    status: 'Pending',
  },
  {
    id: 'volunteer-zainab',
    name: 'Zainab Noor',
    phone: '+92 321 9845120',
    email: 'zainab.noor@outlook.com',
    city: 'Lahore (UC-85 Model Town)',
    occupation: 'Teacher • Beaconhouse Model Town',
    availability: 'School Outreach • Evenings',
    gender: 'Female',
    dateOfBirth: '03/11/1995',
    note: 'Want to coordinate sapling verification photos and involve primary school students in caring for trees.',
    status: 'Approved',
  },
  {
    id: 'volunteer-saadullah',
    name: 'Saadullah Afridi',
    phone: '+92 333 7710245',
    email: 'saad.afridi@yahoo.com',
    city: 'Rawalpindi (UC-08 Saddar)',
    occupation: 'Civil Engineer • NUST Alumni',
    availability: 'Site Logistics • Flexible',
    gender: 'Male',
    dateOfBirth: '22/05/1998',
    note: 'Can help transport saplings from nurseries to Rawalpindi Union Councils on Sundays.',
    status: 'Pending',
  },
  {
    id: 'volunteer-maham',
    name: 'Maham Khalid',
    phone: '+92 345 6021198',
    email: 'maham.k@gmail.com',
    city: 'Lahore (UC-51 Cavalry Ground)',
    occupation: 'Botanist • PU Lahore',
    availability: 'Soil & Sapling Care • Weekdays',
    gender: 'Female',
    dateOfBirth: '19/01/1999',
    note: 'Experienced in native sapling survival rates and happy to guide teams on watering schedules.',
    status: 'Approved',
  },
]

function VolunteerCard({ applicant, onStatusChange, onDelete }) {
  const initials = applicant.name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

  const phoneDigits = applicant.phone.replace(/\D/g, '')
  const nextStatus = applicant.status === 'Approved' ? 'Pending' : 'Approved'

  return (
    <article className="min-w-0 rounded-[12px] border border-[#e8eee9]/70 bg-white p-3.5 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e7f4e9] text-[10px] font-semibold text-[#176b2d] sm:size-9">
            {initials}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h2 className="m-0 text-xs font-semibold text-[#123b27]">{applicant.name}</h2>
              <button
                className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${applicant.status === 'Approved' ? 'bg-[#e7f4e9] text-[#17632c]' : 'bg-[#fff0df] text-[#974d19]'}`}
                type="button"
                aria-label={`Mark ${applicant.name} as ${nextStatus}`}
                onClick={() => onStatusChange(applicant.id, nextStatus)}
              >
                {applicant.status}
              </button>
            </div>
            <p className="mb-0 mt-1 wrap-break-word text-[10px] leading-relaxed text-[#587264]">
              {applicant.phone} <span aria-hidden="true">•</span> {applicant.email}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 gap-2 pl-10.5 sm:pl-0">
          <a
            className="inline-flex min-h-8 items-center justify-center gap-1.5 rounded-[8px] bg-[#176b2d] px-2.5 text-[10px] font-semibold text-white no-underline transition-colors hover:bg-[#125623]"
            href={`https://wa.me/${phoneDigits}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Message ${applicant.name} on WhatsApp`}
          >
            <MessageSquareText size={13} aria-hidden="true" />
            WhatsApp
          </a>
          <button
            className="inline-flex min-h-8 items-center justify-center gap-1.5 rounded-[8px] bg-[#f6f9f7] px-2.5 text-[10px] font-semibold text-[#365442] transition-colors hover:bg-[#fff0df] hover:text-[#974d19]"
            type="button"
            onClick={() => onDelete(applicant.id)}
            aria-label={`Delete ${applicant.name}'s application`}
          >
            <Trash2 size={12} aria-hidden="true" />
            Delete
          </button>
        </div>
      </div>

      <dl className="mb-0 mt-3 grid grid-cols-1 gap-x-3 gap-y-2 border-t border-[#e8eee9] pt-2.5 text-[10px] min-[420px]:grid-cols-2 xl:grid-cols-4">
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">City / District</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">{applicant.city}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">Occupation &amp; Workplace</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">{applicant.occupation}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">Help Area &amp; Availability</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">{applicant.availability}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[9px] font-medium text-[#476253]">Gender &amp; Date of Birth</dt>
          <dd className="mb-0 mt-1 wrap-break-word text-[#324c3c]">{applicant.gender} • {applicant.dateOfBirth}</dd>
        </div>
      </dl>

      <blockquote className="mb-0 mt-2.5 rounded-[8px] bg-[#f5f8f6] px-3 py-2 text-[10px] leading-relaxed text-[#476253]">
        “{applicant.note}”
      </blockquote>
    </article>
  )
}

function VolunteersPage() {
  const [applicants, setApplicants] = useState(initialApplicants)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Requests')

  const filteredApplicants = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()

    return applicants.filter((applicant) => {
      const searchable = [
        applicant.name,
        applicant.phone,
        applicant.email,
        applicant.city,
        applicant.occupation,
        applicant.availability,
      ].join(' ').toLowerCase()

      return searchable.includes(searchTerm) &&
        (statusFilter === 'All Requests' || applicant.status === statusFilter)
    })
  }, [applicants, query, statusFilter])

  function updateStatus(id, status) {
    setApplicants((currentApplicants) => currentApplicants.map((applicant) => (
      applicant.id === id ? { ...applicant, status } : applicant
    )))
  }

  function deleteApplicant(id) {
    setApplicants((currentApplicants) => currentApplicants.filter((applicant) => applicant.id !== id))
  }

  return (
    <div className="space-y-3">
      <section className="flex flex-col gap-2.5 rounded-[12px] border border-[#e8eee9] bg-white p-3 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block min-w-0 flex-1 sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#587264]" size={15} aria-hidden="true" />
          <span className="sr-only">Search volunteers by name, city, phone, or area</span>
          <input
            className="h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] pl-9 pr-3 text-xs text-[#123b27] outline-none placeholder:text-[#7b8d82] focus:border-[#176b2d]"
            placeholder="Search by name, city, phone, or area..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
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
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option>All Requests</option>
              <option>Pending</option>
              <option>Approved</option>
            </select>
          </label>
        </div>
      </section>

      <section className="space-y-2.5" aria-label="Volunteer applications">
        {filteredApplicants.map((applicant) => (
          <VolunteerCard
            key={applicant.id}
            applicant={applicant}
            onStatusChange={updateStatus}
            onDelete={deleteApplicant}
          />
        ))}
        {filteredApplicants.length === 0 && (
          <div className="rounded-[12px] border border-[#e8eee9] bg-white px-4 py-10 text-center text-sm text-[#587264]">
            No volunteer applications match your search.
          </div>
        )}
      </section>
    </div>
  )
}

export default VolunteersPage

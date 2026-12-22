import { useState } from 'react'
import { MapPin, ShieldCheck, Trash2 } from 'lucide-react'

const initialAreas = [
  { id: 'uc-85', name: 'UC-85 Model Town', city: 'Lahore', trees: 1840, active: true },
  { id: 'uc-14', name: 'UC-14 Gulberg III', city: 'Lahore', trees: 1520, active: true },
  { id: 'uc-51', name: 'UC-51 Cavalry Ground', city: 'Lahore', trees: 1190, active: true },
  { id: 'uc-22', name: 'UC-22 Ichhra', city: 'Lahore', trees: 940, active: true },
  { id: 'uc-08', name: 'UC-08 Saddar Town', city: 'Rawalpindi', trees: 610, active: true },
  { id: 'uc-03', name: 'UC-3 Johar Town', city: 'Lahore', trees: 0, active: false },
]

function AreasPage() {
  const [areas, setAreas] = useState(initialAreas)
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [active, setActive] = useState(true)
  const [formError, setFormError] = useState('')

  const activeCount = areas.filter((area) => area.active).length

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedCity = city.trim()

    if (!trimmedName || !trimmedCity) {
      setFormError('Enter both a Union Council name and a city or tehsil.')
      return
    }

    setFormError('')
    setAreas((currentAreas) => [
      {
        id: `${trimmedName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
        name: trimmedName,
        city: trimmedCity,
        trees: 0,
        active,
      },
      ...currentAreas,
    ])
    setName('')
    setCity('')
    setActive(true)
  }

  function toggleAvailability(id) {
    setAreas((currentAreas) => currentAreas.map((area) => (
      area.id === id ? { ...area, active: !area.active } : area
    )))
  }

  function removeArea(id) {
    setAreas((currentAreas) => currentAreas.filter((area) => area.id !== id))
  }

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-3 lg:grid-cols-[minmax(230px,0.82fr)_minmax(0,1.18fr)] lg:gap-4">
      <section className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:p-5">
        <h2 className="m-0 text-[15px] font-semibold text-[#12602a] sm:text-base">Add New Area (UC)</h2>
        <p className="mb-4 mt-1 text-[11px] leading-relaxed text-[#587264]">Add a Union Council or neighborhood directly to the donor area selector.</p>

        <form className="space-y-3" onSubmit={handleSubmit}>
          <label className="block text-[11px] font-medium text-[#254534]">
            Area / Union Council Name
            <input
              className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              placeholder="e.g. UC-14 Gulberg III"
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                setFormError('')
              }}
              required
            />
          </label>

          <label className="block text-[11px] font-medium text-[#254534]">
            City / Tehsil
            <input
              className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              placeholder="e.g. Lahore"
              value={city}
              onChange={(event) => {
                setCity(event.target.value)
                setFormError('')
              }}
              required
            />
          </label>

          <label className="block text-[11px] font-medium text-[#254534]">
            Availability Status
            <select
              className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#365442] outline-none focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              value={active ? 'active' : 'inactive'}
              onChange={(event) => setActive(event.target.value === 'active')}
            >
              <option value="active">Active (Visible to Donors)</option>
              <option value="inactive">Inactive (Hidden from Donors)</option>
            </select>
          </label>

          <button className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-[#176b2d] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#125623] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176b2d]" type="submit">
            <ShieldCheck size={15} aria-hidden="true" />
            Add Area to List
          </button>
          {formError && <p className="m-0 text-[11px] text-[#974d19]" role="alert">{formError}</p>}
        </form>
      </section>

      <section className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:p-5">
        <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="m-0 text-[15px] font-semibold text-[#12602a] sm:text-base">Added Areas (Union Councils)</h2>
            <p className="mb-0 mt-1 text-[11px] leading-relaxed text-[#587264]">Click a status pill to toggle availability for donors.</p>
          </div>
          <div className="flex shrink-0 gap-1.5">
            <span className="rounded-full bg-[#e7f4e9] px-2.5 py-1 text-[10px] font-semibold text-[#17632c]">{areas.length} areas</span>
            <span className="rounded-full bg-[#edf5ef] px-2.5 py-1 text-[10px] font-semibold text-[#365442]">{activeCount} active</span>
          </div>
        </div>

        <ul className="m-0 list-none divide-y divide-[#e8eee9] p-0">
          {areas.map((area) => (
            <li className="flex min-w-0 items-center gap-2 py-2.5 first:pt-1.5 last:pb-0 sm:gap-2.5" key={area.id}>
              <span className="grid size-8 shrink-0 place-items-center rounded-[8px] bg-[#e8f4eb] text-[#176b2d]">
                <MapPin size={15} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="m-0 truncate text-[11px] font-semibold leading-snug text-[#123b27] sm:text-xs">{area.name}</h3>
                <p className="mb-0 mt-1 text-[10px] leading-relaxed text-[#587264]">{area.city} • {area.trees.toLocaleString()} trees pledged</p>
              </div>
              <button
                className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold ${area.active ? 'bg-[#e7f4e9] text-[#17632c]' : 'bg-[#fff0df] text-[#974d19]'}`}
                type="button"
                aria-label={`${area.active ? 'Deactivate' : 'Activate'} ${area.name}`}
                aria-pressed={area.active}
                onClick={() => toggleAvailability(area.id)}
              >
                {area.active ? 'Active' : 'Inactive'}
              </button>
              <button
                className="grid size-8 shrink-0 place-items-center rounded-[8px] border-0 bg-[#f6f9f7] text-[#587264] transition-colors hover:bg-[#fff0df] hover:text-[#974d19]"
                type="button"
                aria-label={`Remove ${area.name}`}
                onClick={() => removeArea(area.id)}
              >
                <Trash2 size={14} aria-hidden="true" />
              </button>
            </li>
          ))}
          {areas.length === 0 && <li className="py-8 text-center text-xs text-[#587264]">No areas have been added yet.</li>}
        </ul>
      </section>
    </div>
  )
}

export default AreasPage

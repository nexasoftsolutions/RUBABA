import { useState } from 'react'
import { PlusCircle, Sprout, Trash2 } from 'lucide-react'

const initialTrees = [
  {
    id: 'neem',
    name: 'Neem',
    scientific: 'Azadirachta indica',
    price: 'PKR 250',
    description: 'Hardy evergreen shade tree that purifies urban air and thrives in heat.',
    theme: 'from-[#365c31] via-[#87a65a] to-[#d3ad60]',
  },
  {
    id: 'desi-mango',
    name: 'Desi Mango',
    scientific: 'Mangifera indica',
    price: 'PKR 350',
    description: 'Fruit-bearing heritage tree offering dense summer canopy for parks and schools.',
    theme: 'from-[#295633] via-[#97a84b] to-[#dfb34c]',
  },
  {
    id: 'shisham',
    name: 'Shisham',
    scientific: 'Dalbergia sissoo',
    price: 'PKR 300',
    description: 'Deep-rooted Punjab native timber tree built for roadside boulevards and canal banks.',
    theme: 'from-[#345f39] via-[#789a58] to-[#c7ba70]',
  },
  {
    id: 'amaltas',
    name: 'Amaltas',
    scientific: 'Golden Shower',
    price: 'Free Pledge',
    description: 'Ornamental yellow-flowering tree supported by municipal nursery grants.',
    theme: 'from-[#4d773a] via-[#b8a944] to-[#e5cc6d]',
  },
  {
    id: 'amrood',
    name: 'Amrood',
    scientific: 'Guava Sapling',
    price: 'PKR 280',
    description: 'Compact fruit tree ideal for community courtyards and neighborhood green belts.',
    theme: 'from-[#3c693b] via-[#8fa855] to-[#d5a953]',
  },
]

function TreeThumbnail({ name, theme }) {
  return (
    <div className={`grid size-12 shrink-0 place-items-center overflow-hidden rounded-[8px] bg-gradient-to-br ${theme} text-white shadow-inner sm:size-[52px]`} aria-label={`${name} tree illustration`} role="img">
      <Sprout size={24} strokeWidth={1.7} aria-hidden="true" />
    </div>
  )
}

function TreesPage() {
  const [trees, setTrees] = useState(initialTrees)
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [formError, setFormError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedDescription = description.trim()

    if (!trimmedName || !trimmedDescription || price === '') {
      setFormError('Enter a tree name, a price, and a short description.')
      return
    }

    const priceValue = Number(price)
    if (!Number.isFinite(priceValue) || priceValue < 0) {
      setFormError('Price must be a non-negative number.')
      return
    }

    setFormError('')
    setTrees((currentTrees) => [
      {
        id: `${trimmedName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
        name: trimmedName,
        scientific: 'New tree species',
        price: priceValue === 0 ? 'Free Pledge' : `PKR ${priceValue.toLocaleString()}`,
        description: trimmedDescription,
        theme: 'from-[#365c31] via-[#87a65a] to-[#d3ad60]',
      },
      ...currentTrees,
    ])
    setName('')
    setPrice('')
    setDescription('')
  }

  function removeTree(id) {
    setTrees((currentTrees) => currentTrees.filter((tree) => tree.id !== id))
  }

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-3 lg:grid-cols-[minmax(230px,0.82fr)_minmax(0,1.18fr)] lg:gap-4">
      <section className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:p-5">
        <h2 className="m-0 text-[15px] font-semibold text-[#12602a] sm:text-base">Add New Tree</h2>
        <p className="mb-4 mt-1 text-[11px] leading-relaxed text-[#587264]">Publish a tree species to the citizen donation catalog.</p>

        <form className="space-y-3" onSubmit={handleSubmit}>
          <label className="block text-[11px] font-medium text-[#254534]">
            Tree Name
            <input
              className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              placeholder="e.g. Neem (Azadirachta indica)"
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                setFormError('')
              }}
              required
            />
          </label>

          <label className="block text-[11px] font-medium text-[#254534]">
            Price (PKR)
            <div className="mt-1.5 flex h-10 items-center overflow-hidden rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] focus-within:border-[#176b2d] focus-within:ring-2 focus-within:ring-[#176b2d]/10">
              <span className="pl-3 text-[10px] text-[#587264]">PKR</span>
              <input
                className="h-full min-w-0 flex-1 border-0 bg-transparent px-2 text-xs text-[#123b27] outline-none"
                type="number"
                min="0"
                step="1"
                placeholder="250"
                value={price}
                onChange={(event) => {
                  setPrice(event.target.value)
                  setFormError('')
                }}
                required
              />
            </div>
            <span className="mt-1 block text-[10px] font-normal text-[#587264]">Enter 0 for free community pledge trees.</span>
          </label>

          <label className="block text-[11px] font-medium text-[#254534]">
            Small Description
            <textarea
              className="mt-1.5 min-h-[82px] w-full resize-y rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 py-2.5 text-xs font-normal leading-relaxed text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              placeholder="Fast-growing native shade tree ideal for neighborhood streets and schoolyards."
              value={description}
              onChange={(event) => {
                setDescription(event.target.value)
                setFormError('')
              }}
              required
            />
          </label>

          <button className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-[#176b2d] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#125623] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176b2d]" type="submit">
            <PlusCircle size={15} aria-hidden="true" />
            Add Tree to Catalog
          </button>
          {formError && <p className="m-0 text-[11px] text-[#974d19]" role="alert">{formError}</p>}
        </form>
      </section>

      <section className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:p-5">
        <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="m-0 text-[15px] font-semibold text-[#12602a] sm:text-base">Previously Added Trees</h2>
            <p className="mb-0 mt-1 text-[11px] leading-relaxed text-[#587264]">Visible to donors during tree selection and in the tree catalog.</p>
          </div>
          <span className="shrink-0 rounded-full bg-[#e7f4e9] px-2.5 py-1 text-[10px] font-semibold text-[#17632c]">{trees.length} Active Trees</span>
        </div>

        <ul className="m-0 list-none divide-y divide-[#e8eee9] p-0">
          {trees.map((tree) => (
            <li className="flex min-w-0 items-start gap-2.5 py-2.5 first:pt-1.5 last:pb-0 sm:gap-3" key={tree.id}>
              <TreeThumbnail name={tree.name} theme={tree.theme} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h3 className="m-0 text-[11px] font-semibold leading-snug text-[#123b27] sm:text-xs">{tree.name} <span className="font-normal">({tree.scientific})</span></h3>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold ${tree.price === 'Free Pledge' ? 'bg-[#fff0df] text-[#974d19]' : 'bg-[#e7f4e9] text-[#17632c]'}`}>{tree.price}</span>
                </div>
                <p className="mb-0 mt-1 text-[10px] leading-relaxed text-[#587264] sm:text-[11px]">{tree.description}</p>
              </div>
              <button
                className="grid size-8 shrink-0 place-items-center rounded-[8px] border-0 bg-[#f6f9f7] text-[#587264] transition-colors hover:bg-[#fff0df] hover:text-[#974d19]"
                type="button"
                aria-label={`Remove ${tree.name} from catalog`}
                onClick={() => removeTree(tree.id)}
              >
                <Trash2 size={14} aria-hidden="true" />
              </button>
            </li>
          ))}
          {trees.length === 0 && <li className="py-8 text-center text-xs text-[#587264]">No trees in the catalog yet. Add one using the form.</li>}
        </ul>
      </section>
    </div>
  )
}

export default TreesPage

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { MapPin, ShieldCheck, Trash2 } from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

const AREAS_QUERY_KEY = ['union-councils', 'admin', 'Punjab']

function AreasPage() {
  const [areaPendingDelete, setAreaPendingDelete] = useState(null)
  const queryClient = useQueryClient()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      uc_name: '',
      district: 'Rahim Yar Khan',
      tehsil: 'Rahim Yar Khan',
      is_active: 'true',
    },
  })

  const areasQuery = useQuery({
    queryKey: AREAS_QUERY_KEY,
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('union_councils')
        .select('id, uc_code, uc_name, district, tehsil, is_active')
        .eq('province', 'Punjab')
        .order('tehsil')
        .order('uc_name')

      if (error) throw error
      return data
    },
  })

  const addAreaMutation = useMutation({
    mutationFn: async ({ uc_name, district, tehsil, is_active }) => {
      const { data, error } = await supabase
        .from('union_councils')
        .insert({
          uc_name: uc_name.trim(),
          district: district.trim(),
          tehsil: tehsil.trim(),
          province: 'Punjab',
          is_active: is_active === 'true',
        })
        .select('id')
        .single()

      if (error) throw error
      return data
    },
    onSuccess: async () => {
      reset()
      toast.success('Area added successfully.')
      await queryClient.invalidateQueries({ queryKey: ['union-councils'] })
    },
  })

  const toggleAreaMutation = useMutation({
    mutationFn: async ({ id, is_active }) => {
      const { data, error } = await supabase
        .from('union_councils')
        .update({ is_active })
        .eq('id', id)
        .select('id')
        .single()

      if (error) throw error
      return data
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['union-councils'] })
    },
  })

  const deleteAreaMutation = useMutation({
    mutationFn: async ({ id }) => {
      const { data, error } = await supabase
        .from('union_councils')
        .delete()
        .eq('id', id)
        .select('id')
        .single()

      if (error) throw error
      return data
    },
    onSuccess: async () => {
      setAreaPendingDelete(null)
      toast.success('Area deleted successfully.')
      await queryClient.invalidateQueries({ queryKey: ['union-councils'] })
    },
  })

  const areas = areasQuery.data ?? []
  const activeCount = areas.filter((area) => area.is_active).length

  function onSubmit(values) {
    addAreaMutation.mutate(values)
  }

  function handleDeleteArea(area) {
    deleteAreaMutation.reset()
    setAreaPendingDelete(area)
  }

  function closeDeleteDialog() {
    if (deleteAreaMutation.isPending) return
    setAreaPendingDelete(null)
    deleteAreaMutation.reset()
  }

  useEffect(() => {
    if (!areaPendingDelete) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape' && !deleteAreaMutation.isPending) {
        setAreaPendingDelete(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [areaPendingDelete, deleteAreaMutation.isPending])

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-3 lg:grid-cols-[minmax(230px,0.82fr)_minmax(0,1.18fr)] lg:gap-4">
      <section className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-5">
        <h2 className="m-0 text-[15px] font-semibold text-[#12602a] sm:text-base">Add New Area (UC)</h2>
        <p className="mb-4 mt-1 text-[11px] leading-relaxed text-[#587264]">Add a Union Council to the donor area selector. Its RYK code is assigned automatically.</p>

        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)} noValidate>
          <label className="block text-[11px] font-medium text-[#254534]">
            Area / Union Council Name
            <input
              className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              placeholder="e.g. Model Town"
              aria-invalid={Boolean(errors.uc_name)}
              {...register('uc_name', {
                required: 'Enter a Union Council name.',
                validate: (value) => Boolean(value.trim()) || 'Enter a Union Council name.',
              })}
            />
            {errors.uc_name && <span className="mt-1 block text-[11px] text-[#974d19]" role="alert">{errors.uc_name.message}</span>}
          </label>

          <label className="block text-[11px] font-medium text-[#254534]">
            District
            <input
              className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              aria-invalid={Boolean(errors.district)}
              {...register('district', {
                required: 'Enter a district.',
                validate: (value) => Boolean(value.trim()) || 'Enter a district.',
              })}
            />
            {errors.district && <span className="mt-1 block text-[11px] text-[#974d19]" role="alert">{errors.district.message}</span>}
          </label>

          <label className="block text-[11px] font-medium text-[#254534]">
            City / Tehsil
            <input
              className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              placeholder="e.g. Rahim Yar Khan"
              aria-invalid={Boolean(errors.tehsil)}
              {...register('tehsil', {
                required: 'Enter a city or tehsil.',
                validate: (value) => Boolean(value.trim()) || 'Enter a city or tehsil.',
              })}
            />
            {errors.tehsil && <span className="mt-1 block text-[11px] text-[#974d19]" role="alert">{errors.tehsil.message}</span>}
          </label>

          <label className="block text-[11px] font-medium text-[#254534]">
            Availability Status
            <select
              className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#365442] outline-none focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              {...register('is_active')}
            >
              <option value="true">Active (Visible to Donors)</option>
              <option value="false">Inactive (Hidden from Donors)</option>
            </select>
          </label>

          <button
            className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#176b2d] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#125623] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176b2d] disabled:cursor-not-allowed disabled:bg-[#a3aaa5] disabled:text-white disabled:opacity-100 disabled:hover:bg-[#a3aaa5]"
            type="submit"
            disabled={!isValid || addAreaMutation.isPending}
          >
            <ShieldCheck size={15} aria-hidden="true" />
            {addAreaMutation.isPending ? 'Adding Area…' : 'Add Area'}
          </button>
          {addAreaMutation.isError && (
            <p className="m-0 text-[11px] text-[#974d19]" role="alert">
              Could not add the area: {addAreaMutation.error.message}
            </p>
          )}
        </form>
      </section>

      <section className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-5">
        <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="m-0 text-[15px] font-semibold text-[#12602a] sm:text-base">Added Areas (Union Councils)</h2>
            <p className="mb-0 mt-1 text-[11px] leading-relaxed text-[#587264]">Toggle an area’s availability to show or hide it from donors.</p>
          </div>
          <div className="flex shrink-0 gap-1.5">
            <span className="rounded-full bg-[#e7f4e9] px-2.5 py-1 text-[10px] font-semibold text-[#17632c]">{areas.length} areas</span>
            <span className="rounded-full bg-[#edf5ef] px-2.5 py-1 text-[10px] font-semibold text-[#365442]">{activeCount} active</span>
          </div>
        </div>

        {areasQuery.isLoading && <p className="py-8 text-center text-xs text-[#587264]">Loading areas…</p>}
        {areasQuery.isError && (
          <p className="py-8 text-center text-xs text-[#974d19]" role="alert">
            Could not load areas: {areasQuery.error.message}
          </p>
        )}
        {toggleAreaMutation.isError && (
          <p className="mb-2 text-[11px] text-[#974d19]" role="alert">
            Could not update area status: {toggleAreaMutation.error.message}
          </p>
        )}
        {!areasQuery.isLoading && !areasQuery.isError && (
          <ul className="m-0 list-none divide-y divide-[#e8eee9] p-0">
            {areas.map((area) => {
              const isUpdating = toggleAreaMutation.isPending && toggleAreaMutation.variables?.id === area.id
              const isDeleting = deleteAreaMutation.isPending && deleteAreaMutation.variables?.id === area.id

              return (
                <li className="flex min-w-0 items-center gap-2 py-2.5 first:pt-1.5 last:pb-0 sm:gap-2.5" key={area.id}>
                  <span className="grid size-8 shrink-0 place-items-center rounded-[8px] bg-[#e8f4eb] text-[#176b2d]">
                    <MapPin size={15} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="m-0 truncate text-[11px] font-semibold leading-snug text-[#123b27] sm:text-xs">{area.uc_name}</h3>
                    <p className="mb-0 mt-1 text-[10px] leading-relaxed text-[#587264]">{area.uc_code} · {area.district} · {area.tehsil}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold ${area.is_active ? 'bg-[#e7f4e9] text-[#17632c]' : 'bg-[#fff0df] text-[#974d19]'}`}
                  >
                    {area.is_active ? 'Active' : 'Inactive'}
                  </span>
                  <button
                    className={`shrink-0 rounded-[7px] border cursor-pointer px-2.5 py-1 text-[9px] font-semibold transition-colors disabled:cursor-wait disabled:opacity-60 ${area.is_active ? 'border-[#f1c4a3] bg-white text-[#974d19] hover:bg-[#fff0df]' : 'border-[#b8d9bf] bg-white text-[#17632c] hover:bg-[#e7f4e9]'}`}
                    type="button"
                    aria-label={`${area.is_active ? 'Deactivate' : 'Activate'} ${area.uc_name}`}
                    disabled={toggleAreaMutation.isPending || deleteAreaMutation.isPending}
                    onClick={() => toggleAreaMutation.mutate({ id: area.id, is_active: !area.is_active })}
                  >
                    {isUpdating ? 'Saving…' : area.is_active ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-[7px] border border-[#f1c4a3] bg-white text-[#974d19] transition-colors hover:bg-[#fff0df] disabled:cursor-wait disabled:opacity-60"
                    type="button"
                    aria-label={`Delete ${area.uc_name}`}
                    title={`Delete ${area.uc_name}`}
                    disabled={toggleAreaMutation.isPending || deleteAreaMutation.isPending}
                    onClick={() => handleDeleteArea(area)}
                  >
                    {isDeleting ? <span className="text-[9px]">…</span> : <Trash2 size={14} aria-hidden="true" />}
                  </button>
                </li>
              )
            })}
            {areas.length === 0 && <li className="py-8 text-center text-xs text-[#587264]">No areas have been added yet.</li>}
          </ul>
        )}
      </section>

      {areaPendingDelete && (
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
            aria-labelledby="delete-area-title"
            aria-describedby="delete-area-description"
          >
            <div className="mx-auto grid size-11 place-items-center rounded-full bg-[#fff0df] text-[#974d19]">
              <Trash2 size={19} aria-hidden="true" />
            </div>
            <h2 id="delete-area-title" className="mb-0 mt-4 text-center text-base font-semibold text-[#123b27]">
              Delete this area?
            </h2>
            <p id="delete-area-description" className="mb-0 mt-2 text-center text-xs leading-relaxed text-[#587264]">
              Permanently delete <strong className="text-[#254534]">{areaPendingDelete.uc_name}</strong> ({areaPendingDelete.uc_code})? This action cannot be undone.
            </p>
            {deleteAreaMutation.isError && (
              <p className="mb-0 mt-3 rounded-lg bg-[#fff0df] px-3 py-2 text-[11px] leading-relaxed text-[#974d19]" role="alert">
                Could not delete area: {deleteAreaMutation.error.message}
              </p>
            )}
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center">
              <button
                className="min-h-10 rounded-[8px] cursor-pointer border border-[#d9e3dc] bg-white px-4 text-xs font-semibold text-[#365442] transition-colors hover:bg-[#f7faf8] disabled:cursor-not-allowed disabled:opacity-60"
                type="button"
                autoFocus
                disabled={deleteAreaMutation.isPending}
                onClick={closeDeleteDialog}
              >
                Cancel
              </button>
              <button
                className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#a33c2b] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#842d20] disabled:cursor-not-allowed disabled:opacity-60"
                type="button"
                disabled={deleteAreaMutation.isPending}
                onClick={() => deleteAreaMutation.mutate({ id: areaPendingDelete.id })}
              >
                <Trash2 size={14} aria-hidden="true" />
                {deleteAreaMutation.isPending ? 'Deleting…' : 'Delete Area'}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default AreasPage
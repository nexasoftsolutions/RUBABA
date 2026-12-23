import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ImagePlus, PlusCircle, Sprout, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

const TREES_QUERY_KEY = ['trees']
const TREE_IMAGE_BUCKET = 'tree-images'
const MAX_IMAGE_SIZE = 5 * 1024 * 1024
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

function createTreeId(name, trees) {
  const baseId = name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || `tree-${Date.now()}`
  const usedIds = new Set(trees.map((tree) => tree.id))
  let id = baseId
  let suffix = 2

  while (usedIds.has(id)) {
    id = `${baseId}-${suffix}`
    suffix += 1
  }

  return id
}

function getManagedImagePath(imageUrl) {
  if (!imageUrl) return null

  const marker = `/storage/v1/object/public/${TREE_IMAGE_BUCKET}/`
  const markerIndex = imageUrl.indexOf(marker)
  if (markerIndex === -1) return null

  const encodedPath = imageUrl.slice(markerIndex + marker.length).split(/[?#]/, 1)[0]
  return decodeURIComponent(encodedPath)
}

function TreeThumbnail({ tree }) {
  if (tree.image_url) {
    return (
      <img
        className="size-12 shrink-0 rounded-[8px] object-cover sm:size-13"
        src={tree.image_url}
        alt={`${tree.name} tree`}
      />
    )
  }

  return (
    <div className="grid size-12 shrink-0 place-items-center rounded-[8px] bg-linear-to-br from-[#365c31] via-[#87a65a] to-[#d3ad60] text-white shadow-inner sm:size-13" aria-label={`${tree.name} tree illustration`} role="img">
      <Sprout size={24} strokeWidth={1.7} aria-hidden="true" />
    </div>
  )
}

function TreesPage() {

  const [imagePreview, setImagePreview] = useState('')
  const [treePendingDelete, setTreePendingDelete] = useState(null)
  const imagePreviewRef = useRef('')

  const queryClient = useQueryClient()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      name: '',
      category: '',
      price: '',
      description: '',
      imageFile: null,
    },
  })

  function clearImagePreview() {
    if (imagePreviewRef.current) {
      URL.revokeObjectURL(imagePreviewRef.current)
      imagePreviewRef.current = ''
    }
    setImagePreview('')
  }

  const treesQuery = useQuery({
    queryKey: TREES_QUERY_KEY,
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('trees')
        .select('id, name, category, price, description, image_url')
        .order('name')

      if (error) throw error
      return data ?? []
    },
  })

  useEffect(() => () => {
    if (imagePreviewRef.current) URL.revokeObjectURL(imagePreviewRef.current)
  }, [])

  const addTreeMutation = useMutation({
    mutationFn: async ({ values, existingTrees }) => {
      const file = values.imageFile[0]
      const id = createTreeId(values.name.trim(), existingTrees)
      const extension = file.type === 'image/jpeg' ? 'jpg' : file.type.split('/')[1]
      const imagePath = `${id}/${crypto.randomUUID()}.${extension}`
      const { error: uploadError } = await supabase.storage
        .from(TREE_IMAGE_BUCKET)
        .upload(imagePath, file, {
          cacheControl: '3600',
          contentType: file.type,
          upsert: false,
        })

      if (uploadError) throw uploadError

      const { data: imageData } = supabase.storage
        .from(TREE_IMAGE_BUCKET)
        .getPublicUrl(imagePath)
      const { data, error } = await supabase
        .from('trees')
        .insert({
          id,
          name: values.name.trim(),
          category: values.category,
          price: Number(values.price),
          description: values.description.trim(),
          image_url: imageData.publicUrl,
        })
        .select('id')
        .single()

      if (error) {
        const { error: cleanupError } = await supabase.storage
          .from(TREE_IMAGE_BUCKET)
          .remove([imagePath])

        if (cleanupError) {
          throw new Error(
            `Could not add the tree: ${error.message}. The uploaded image also could not be removed: ${cleanupError.message}`,
          )
        }
        throw error
      }

      return data
    },
    onSuccess: async () => {
      reset()
      clearImagePreview()
      toast.success('Tree added successfully.')
      await queryClient.invalidateQueries({ queryKey: TREES_QUERY_KEY })
    },
  })

  const deleteTreeMutation = useMutation({
    mutationFn: async (tree) => {
      const { data, error } = await supabase
        .from('trees')
        .delete()
        .eq('id', tree.id)
        .select('id')
        .single()

      if (error) throw error

      const imagePath = getManagedImagePath(tree.image_url)
      let imageCleanupError = null

      if (imagePath) {
        const { error: storageError } = await supabase.storage
          .from(TREE_IMAGE_BUCKET)
          .remove([imagePath])
        imageCleanupError = storageError?.message ?? null
      }

      return { data, imageCleanupError }
    },
    onSuccess: async ({ imageCleanupError }) => {
      setTreePendingDelete(null)
      await queryClient.invalidateQueries({ queryKey: TREES_QUERY_KEY })
      if (imageCleanupError) {
        toast.warning(`Tree deleted, but its image could not be removed: ${imageCleanupError}`)
      } else {
        toast.success('Tree deleted successfully.')
      }
    },
  })

  const trees = treesQuery.data ?? []

  function onSubmit(values) {
    addTreeMutation.mutate({ values, existingTrees: trees })
  }

  function openDeleteDialog(tree) {
    deleteTreeMutation.reset()
    setTreePendingDelete(tree)
  }

  function closeDeleteDialog() {
    if (deleteTreeMutation.isPending) return
    setTreePendingDelete(null)
    deleteTreeMutation.reset()
  }

  useEffect(() => {
    if (!treePendingDelete) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape' && !deleteTreeMutation.isPending) {
        setTreePendingDelete(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [treePendingDelete, deleteTreeMutation.isPending])

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-3 lg:grid-cols-[minmax(230px,0.82fr)_minmax(0,1.18fr)] lg:gap-4">
      <section className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-5">
        <h2 className="m-0 text-[15px] font-semibold text-[#12602a] sm:text-base">Add New Tree</h2>
        <p className="mb-4 mt-1 text-[11px] leading-relaxed text-[#587264]">Publish a tree species with an image to the citizen donation catalog.</p>

        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)} noValidate>
          <label className="block text-[11px] font-medium text-[#254534]">
            Tree Name
            <input
              className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              placeholder="e.g. Neem"
              aria-invalid={Boolean(errors.name)}
              {...register('name', {
                required: 'Enter a tree name.',
                validate: (value) => Boolean(value.trim()) || 'Enter a tree name.',
              })}
            />
            {errors.name && <span className="mt-1 block text-[10px] text-[#974d19]" role="alert">{errors.name.message}</span>}
          </label>

          <label className="block text-[11px] font-medium text-[#254534]">
            Category
            <select
              className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#365442] outline-none focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              aria-invalid={Boolean(errors.category)}
              {...register('category', { required: 'Choose a category.' })}
            >
              <option value="">Choose a category</option>
              <option value="free">Free Shade</option>
              <option value="fruit">Fruit</option>
              <option value="flowering">Flowering</option>
            </select>
            {errors.category && <span className="mt-1 block text-[10px] text-[#974d19]" role="alert">{errors.category.message}</span>}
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
                aria-invalid={Boolean(errors.price)}
                {...register('price', {
                  required: 'Enter a price.',
                  validate: (value) => (
                    Number.isInteger(Number(value)) && Number(value) >= 0
                      ? true
                      : 'Price must be a whole number of 0 or more.'
                  ),
                })}
              />
            </div>
            <span className="mt-1 block text-[10px] font-normal text-[#587264]">Enter 0 for free trees.</span>
            {errors.price && <span className="mt-1 block text-[10px] text-[#974d19]" role="alert">{errors.price.message}</span>}
          </label>

          <label className="block text-[11px] font-medium text-[#254534]">
            Small Description
            <textarea
              className="mt-1.5 min-h-20.5 w-full resize-y rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 py-2.5 text-xs font-normal leading-relaxed text-[#123b27] outline-none placeholder:text-[#86978c] focus:border-[#176b2d] focus:ring-2 focus:ring-[#176b2d]/10"
              placeholder="Describe this tree..."
              aria-invalid={Boolean(errors.description)}
              {...register('description', {
                required: 'Enter a short description.',
                validate: (value) => Boolean(value.trim()) || 'Enter a short description.',
              })}
            />
            {errors.description && <span className="mt-1 block text-[10px] text-[#974d19]" role="alert">{errors.description.message}</span>}
          </label>

          <label className="block text-[11px] font-medium text-[#254534]">
            Tree Image
            <span className="mt-1.5 cursor-pointer flex min-h-10 items-center gap-2 rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 py-2 text-xs font-normal text-[#587264]">
              <ImagePlus size={16} className="shrink-0 cursor-pointer text-[#176b2d]" aria-hidden="true" />
              <input
                className="min-w-0 flex-1 cursor-pointer text-[10px] file:mr-2 file:rounded-md file:border-0 file:bg-[#e7f4e9] file:px-2 file:py-1 file:text-[10px] file:font-semibold file:text-[#17632c]"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                aria-invalid={Boolean(errors.imageFile)}
                {...register('imageFile', {
                  onChange: (event) => {
                    if (imagePreviewRef.current) {
                      URL.revokeObjectURL(imagePreviewRef.current)
                    }
                    const file = event.target.files?.[0]
                    const previewUrl = file ? URL.createObjectURL(file) : ''
                    imagePreviewRef.current = previewUrl
                    setImagePreview(previewUrl)
                  },
                  required: 'Choose an image for this tree.',
                  validate: {
                    imageType: (files) => (
                      !files?.[0] || ALLOWED_IMAGE_TYPES.includes(files[0].type)
                        || 'Use a JPG, PNG, or WebP image.'
                    ),
                    imageSize: (files) => (
                      !files?.[0] || files[0].size <= MAX_IMAGE_SIZE
                        || 'Image must be 5 MB or smaller.'
                    ),
                  },
                })}
              />
            </span>
            <span className="mt-1 block text-[10px] font-normal text-[#587264]">JPG, PNG, or WebP; maximum 5 MB.</span>
            {errors.imageFile && <span className="mt-1 block text-[10px] text-[#974d19]" role="alert">{errors.imageFile.message}</span>}
          </label>

          {imagePreview && (
            <img className="h-32 w-full rounded-lg border border-[#e8eee9] object-cover" src={imagePreview} alt="Selected tree preview" />
          )}

          <button
            className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#176b2d] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#125623] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176b2d] disabled:cursor-not-allowed disabled:bg-[#a3aaa5] disabled:text-white disabled:opacity-100 disabled:hover:bg-[#a3aaa5]"
            type="submit"
            disabled={!isValid || addTreeMutation.isPending || treesQuery.isLoading || treesQuery.isError}
          >
            <PlusCircle size={15} aria-hidden="true" />
            {addTreeMutation.isPending ? 'Uploading Tree…' : 'Add Tree to Catalog'}
          </button>
          {addTreeMutation.isError && (
            <p className="m-0 text-[11px] text-[#974d19]" role="alert">
              Could not add tree: {addTreeMutation.error.message}
            </p>
          )}
        </form>
      </section>

      <section className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-5">
        <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="m-0 text-[15px] font-semibold text-[#12602a] sm:text-base">Trees Catalog</h2>
            <p className="mb-0 mt-1 text-[11px] leading-relaxed text-[#587264]">Trees shown here are loaded from Supabase.</p>
          </div>
          <span className="shrink-0 rounded-full bg-[#e7f4e9] px-2.5 py-1 text-[10px] font-semibold text-[#17632c]">{trees.length} trees</span>
        </div>

        {treesQuery.isLoading && <p className="py-8 text-center text-xs text-[#587264]">Loading trees…</p>}
        {treesQuery.isError && (
          <p className="py-8 text-center text-xs text-[#974d19]" role="alert">
            Could not load trees: {treesQuery.error.message}
          </p>
        )}
        {deleteTreeMutation.isError && !treePendingDelete && (
          <p className="mb-2 text-[11px] text-[#974d19]" role="alert">
            Could not delete tree: {deleteTreeMutation.error.message}
          </p>
        )}

        {!treesQuery.isLoading && !treesQuery.isError && (
          <ul className="m-0 list-none divide-y divide-[#e8eee9] p-0">
            {trees.map((tree) => (
              <li className="flex min-w-0 items-start gap-2.5 py-2.5 first:pt-1.5 last:pb-0 sm:gap-3" key={tree.id}>
                <TreeThumbnail tree={tree} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="m-0 text-[11px] font-semibold leading-snug text-[#123b27] sm:text-xs">{tree.name}</h3>
                    <span className="shrink-0 rounded-full bg-[#edf5ef] px-2 py-0.5 text-[9px] font-semibold capitalize text-[#365442]">{tree.category}</span>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold ${Number(tree.price) === 0 ? 'bg-[#fff0df] text-[#974d19]' : 'bg-[#e7f4e9] text-[#17632c]'}`}>
                      {Number(tree.price) === 0 ? 'Free' : `PKR ${Number(tree.price).toLocaleString()}`}
                    </span>
                  </div>
                  <p className="mb-0 mt-1 text-[10px] leading-relaxed text-[#587264] sm:text-[11px]">{tree.description}</p>
                </div>
                <button
                  className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-[8px] border-0 bg-[#f6f9f7] text-[#587264] transition-colors hover:bg-[#fff0df] hover:text-[#974d19] disabled:cursor-wait disabled:opacity-60"
                  type="button"
                  aria-label={`Delete ${tree.name} from catalog`}
                  disabled={deleteTreeMutation.isPending}
                  onClick={() => openDeleteDialog(tree)}
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              </li>
            ))}
            {trees.length === 0 && <li className="py-8 text-center text-xs text-[#587264]">No trees in the catalog yet. Add one using the form.</li>}
          </ul>
        )}
      </section>

      {treePendingDelete && (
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
            aria-labelledby="delete-tree-title"
            aria-describedby="delete-tree-description"
          >
            <h2 id="delete-tree-title" className="m-0 text-center text-base font-semibold text-[#123b27]">Delete this tree?</h2>
            <p id="delete-tree-description" className="mb-0 mt-2 text-center text-xs leading-relaxed text-[#587264]">
              Permanently delete <strong className="text-[#254534]">{treePendingDelete.name}</strong> from the catalog? This cannot be undone.
            </p>
            {deleteTreeMutation.isError && (
              <p className="mb-0 mt-3 rounded-lg bg-[#fff0df] px-3 py-2 text-[11px] leading-relaxed text-[#974d19]" role="alert">
                Could not delete tree: {deleteTreeMutation.error.message}
              </p>
            )}
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center">
              <button
                className="min-h-10 cursor-pointer rounded-[8px] border border-[#d9e3dc] bg-white px-4 text-xs font-semibold text-[#365442] transition-colors hover:bg-[#f7faf8] disabled:cursor-not-allowed disabled:opacity-60"
                type="button"
                autoFocus
                disabled={deleteTreeMutation.isPending}
                onClick={closeDeleteDialog}
              >
                Cancel
              </button>
              <button
                className="inline-flex cursor-pointer min-h-10 items-center justify-center gap-2 rounded-[8px] bg-[#a33c2b] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#842d20] disabled:cursor-not-allowed disabled:opacity-60"
                type="button"
                disabled={deleteTreeMutation.isPending}
                onClick={() => deleteTreeMutation.mutate(treePendingDelete)}
              >
                <Trash2 size={14} aria-hidden="true" />
                {deleteTreeMutation.isPending ? 'Deleting…' : 'Delete Tree'}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default TreesPage
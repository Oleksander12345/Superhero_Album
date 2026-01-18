import { useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSuperhero } from '../features/Superhero/hooks/useSuperhero'
import { useDeleteSuperhero } from '../features/Superhero/hooks/useDeleteSuperhero'
import { useUpdateSuperhero } from '../features/Superhero/hooks/useUpdateSuperhero'
import { resolveApiUrl } from '../shared/lib/resolveUrl'
import styles from './SuperheroDetailsPage.module.css'
import toast from 'react-hot-toast'
import { useRef } from 'react'
import { useUploadImages } from '../features/Superhero/hooks/useUploadImages'
import { useDeleteImage } from '../features/Superhero/hooks/useDeleteImage'

const SuperheroDetailsPage = () => {
  const upImages = useUploadImages()
const delImg = useDeleteImage()
const fileRef = useRef<HTMLInputElement | null>(null)
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { data, isLoading, isError } = useSuperhero(id)
  const del = useDeleteSuperhero()
  const upd = useUpdateSuperhero()
const onPickFiles = () => fileRef.current?.click()

const onFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const files = Array.from(e.target.files ?? [])
  if (!files.length || !id) return

  const toastId = toast.loading('Uploading images...')

  try {
    await upImages.mutateAsync({ id, files })
    toast.success('Images uploaded', { id: toastId })
  } catch {
    toast.error('Failed to upload images', { id: toastId })
  } finally {
    e.target.value = ''
  }
}

const onDeleteImage = async (imageId: string) => {
  if (!id) return
  const ok = window.confirm('Delete this image?')
  if (!ok) return

  const toastId = toast.loading('Deleting image...')

  try {
    await delImg.mutateAsync({ heroId: id, imageId })
    toast.success('Image deleted', { id: toastId })
  } catch {
    toast.error('Failed to delete image', { id: toastId })
  }
}

  const [isEdit, setIsEdit] = useState(false)

  const [form, setForm] = useState({
    nickname: '',
    real_name: '',
    origin_description: '',
    catch_phrase: '',
    superpowersText: '', 
  })

  useMemo(() => {
    if (!data) return
    setForm({
      nickname: data.nickname ?? '',
      real_name: data.real_name ?? '',
      origin_description: data.origin_description ?? '',
      catch_phrase: data.catch_phrase ?? '',
      superpowersText: (data.superpowers ?? []).join(', '),
    })
  }, [data])

  const onDelete = async () => {
    if (!id) return
    const ok = window.confirm('Delete this superhero? This action cannot be undone.')
    if (!ok) return

    const toastId = toast.loading('Deleting superhero...')
    try {
      await del.mutateAsync(id)
      toast.success('Superhero deleted', { id: toastId })
      navigate('/superheroes')
    } catch {
      toast.error('Failed to delete superhero', { id: toastId })
    }
  }

  const onSave = async () => {
    if (!id) return

    const dto = {
      nickname: form.nickname.trim(),
      real_name: form.real_name.trim(),
      origin_description: form.origin_description.trim(),
      catch_phrase: form.catch_phrase.trim(),
      superpowers: form.superpowersText
        .split(',')
        .map(s => s.trim())
        .filter(Boolean),
    }

    if (!dto.nickname || !dto.real_name) {
      toast.error('Nickname and Real name are required')
      return
    }

    const toastId = toast.loading('Saving changes...')
    try {
      await upd.mutateAsync({ id, dto })
      toast.success('Saved', { id: toastId })
      setIsEdit(false)
    } catch {
      toast.error('Failed to save', { id: toastId })
    }
  }

  const onCancel = () => {
    if (!data) return
    setForm({
      nickname: data.nickname ?? '',
      real_name: data.real_name ?? '',
      origin_description: data.origin_description ?? '',
      catch_phrase: data.catch_phrase ?? '',
      superpowersText: (data.superpowers ?? []).join(', '),
    })
    setIsEdit(false)
  }

  if (isLoading) return <div className={styles.page}>Loading...</div>
  if (isError || !data) return <div className={styles.page}>Error loading superhero</div>

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className={styles.actions}>
          {!isEdit ? (
            <button className={styles.editBtn} onClick={() => setIsEdit(true)}>
              Edit
            </button>
          ) : (
            <>
              <button className={styles.saveBtn} onClick={onSave} disabled={upd.isPending}>
                {upd.isPending ? 'Saving...' : 'Save'}
              </button>
              <button className={styles.cancelBtn} onClick={onCancel} disabled={upd.isPending}>
                Cancel
              </button>
            </>
          )}

          <button className={styles.deleteBtn} onClick={onDelete} disabled={del.isPending || upd.isPending}>
            {del.isPending ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>

      <div className={styles.header}>
        {!isEdit ? (
          <>
            <h2 className={styles.title}>{data.nickname}</h2>
            {data.catch_phrase ? <p className={styles.phrase}>"{data.catch_phrase}"</p> : null}
          </>
        ) : (
          <div className={styles.editHeader}>
            <label className={styles.label}>
              Nickname
              <input
                className={styles.input}
                value={form.nickname}
                onChange={e => setForm(f => ({ ...f, nickname: e.target.value }))}
              />
            </label>

            <label className={styles.label}>
              Catch phrase
              <input
                className={styles.input}
                value={form.catch_phrase}
                onChange={e => setForm(f => ({ ...f, catch_phrase: e.target.value }))}
              />
            </label>
          </div>
        )}
      </div>

      <div className={styles.grid}>
        <section className={styles.block}>
          <h3 className={styles.blockTitle}>Real name</h3>

          {!isEdit ? (
            <p className={styles.text}>{data.real_name}</p>
          ) : (
            <input
              className={styles.input}
              value={form.real_name}
              onChange={e => setForm(f => ({ ...f, real_name: e.target.value }))}
            />
          )}

          <hr className={styles.hr} />

          <h3 className={styles.blockTitle}>Origin</h3>

          {!isEdit ? (
            <p className={styles.text}>{data.origin_description}</p>
          ) : (
            <textarea
              className={styles.textarea}
              value={form.origin_description}
              onChange={e => setForm(f => ({ ...f, origin_description: e.target.value }))}
              rows={6}
            />
          )}
        </section>

        <section className={styles.block}>
          <h3 className={styles.blockTitle}>Superpowers</h3>

          {!isEdit ? (
            <ul className={styles.list}>
              {data.superpowers.map((p, idx) => (
                <li key={`${p}-${idx}`}>{p}</li>
              ))}
            </ul>
          ) : (
            <label className={styles.label}>
              (comma-separated)
              <textarea
                className={styles.textarea}
                value={form.superpowersText}
                onChange={e => setForm(f => ({ ...f, superpowersText: e.target.value }))}
                rows={6}
              />
            </label>
          )}
        </section>
      </div>

      <section className={styles.imagesBlock}>
  <div className={styles.imagesHeader}>
    <h3 className={styles.blockTitle}>Images</h3>

    <div className={styles.imagesActions}>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        className={styles.fileInput}
        onChange={onFilesSelected}
      />

      <button
        className={styles.uploadBtn}
        onClick={onPickFiles}
        disabled={upImages.isPending || delImg.isPending}
      >
        {upImages.isPending ? 'Uploading...' : 'Upload'}
      </button>
    </div>
  </div>

  {data.images.length === 0 ? (
    <div className={styles.noImages}>No images yet</div>
  ) : (
    <div className={styles.imagesGrid}>
      {data.images.map(img => (
        <div key={img.id} className={styles.imgWrap}>
          <img className={styles.img} src={resolveApiUrl(img.url) ?? ''} alt={img.filename} />

          <button
            className={styles.imgDeleteBtn}
            onClick={() => onDeleteImage(img.id)}
            disabled={delImg.isPending || upImages.isPending}
            title="Delete image"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )}
</section>

    </div>
  )
}

export default SuperheroDetailsPage

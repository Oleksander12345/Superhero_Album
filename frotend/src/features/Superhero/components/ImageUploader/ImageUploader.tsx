import { useRef } from 'react'
import toast from 'react-hot-toast'
import { useUploadImages } from '../../hooks/useUploadImages'

type Props = {
  heroId: string
  disabled?: boolean
  buttonClassName?: string
}

const ImageUploader = ({ heroId, disabled = false, buttonClassName }: Props) => {
  const upImages = useUploadImages()
  const fileRef = useRef<HTMLInputElement | null>(null)

  const onPickFiles = () => fileRef.current?.click()

  const onFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    if (!files.length) return

    const toastId = toast.loading('Uploading images...')
    try {
      await upImages.mutateAsync({ id: heroId, files })
      toast.success('Images uploaded', { id: toastId })
    } catch {
      toast.error('Failed to upload images', { id: toastId })
    } finally {
      e.target.value = ''
    }
  }

  return (
    <>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={onFilesSelected}
      />

      <button
        className={buttonClassName}
        onClick={onPickFiles}
        disabled={disabled || upImages.isPending}
      >
        {upImages.isPending ? 'Uploading...' : 'Upload'}
      </button>
    </>
  )
}

export default ImageUploader

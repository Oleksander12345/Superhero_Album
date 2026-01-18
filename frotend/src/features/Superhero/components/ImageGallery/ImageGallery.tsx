import toast from 'react-hot-toast'
import { resolveApiUrl } from '../../../../shared/lib/resolveUrl'
import { useDeleteImage } from '../../hooks/useDeleteImage'
import type { SuperheroImage } from '../../../../entities/superhero/types/superhero.types'
import styles from './ImageGallery.module.css'

type Props = {
  heroId: string
  images: SuperheroImage[]
  disabled?: boolean
}

const ImageGallery = ({ heroId, images, disabled = false }: Props) => {
  const delImg = useDeleteImage()

  const onDeleteImage = async (imageId: string) => {
    const ok = window.confirm('Delete this image?')
    if (!ok) return

    const toastId = toast.loading('Deleting image...')
    try {
      await delImg.mutateAsync({ heroId, imageId })
      toast.success('Image deleted', { id: toastId })
    } catch {
      toast.error('Failed to delete image', { id: toastId })
    }
  }

  if (images.length === 0) return null

  return (
    <div className={styles.grid}>
      {images.map(img => (
        <div key={img.id} className={styles.wrap}>
          <img className={styles.img} src={resolveApiUrl(img.url) ?? ''} alt={img.filename} />

          <button
            className={styles.deleteBtn}
            onClick={() => onDeleteImage(img.id)}
            disabled={disabled || delImg.isPending}
            title="Delete image"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )
}

export default ImageGallery

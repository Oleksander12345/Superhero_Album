import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useDeleteSuperhero } from '../../hooks/useDeleteSuperhero'

type Props = {
  heroId: string
  disabled?: boolean
  className?: string
}

const DeleteHeroButton = ({ heroId, disabled = false, className }: Props) => {
  const navigate = useNavigate()
  const del = useDeleteSuperhero()

  const onDelete = async () => {
    const ok = window.confirm('Delete this superhero? This action cannot be undone.')
    if (!ok) return

    const toastId = toast.loading('Deleting superhero...')
    try {
      await del.mutateAsync(heroId)
      toast.success('Superhero deleted', { id: toastId })
      navigate('/superheroes')
    } catch {
      toast.error('Failed to delete superhero', { id: toastId })
    }
  }

  return (
    <button
      className={className}
      onClick={onDelete}
      disabled={disabled || del.isPending}
    >
      {del.isPending ? 'Deleting...' : 'Delete'}
    </button>
  )
}

export default DeleteHeroButton

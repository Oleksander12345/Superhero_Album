import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import styles from './SuperheroCreatePage.module.css'
import { useCreateSuperhero } from '../features/Superhero/hooks/useCreateSuperhero'
import SuperheroForm from '../features/Superhero/components/SuperheroForm'
import { mapFormToDto } from '../features/Superhero/utils/mapFormToDto'
import type { SuperheroFormValues } from '../features/Superhero/types/superheroForm.types'

const SuperheroCreatePage = () => {
  const navigate = useNavigate()
  const create = useCreateSuperhero()

  const onSubmit = async (values: SuperheroFormValues) => {
    const dto = mapFormToDto(values)

    if (!dto.nickname || !dto.real_name) {
      toast.error('Nickname and Real name are required')
      return
    }

    const toastId = toast.loading('Creating superhero...')
    try {
      const created = await create.mutateAsync(dto)
      toast.success('Created', { id: toastId })
      navigate(`/superheroes/${created.id}`)
    } catch {
      toast.error('Failed to create superhero', { id: toastId })
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h2 className={styles.title}>Create superhero</h2>
      </div>

      <div className={styles.card}>
        <SuperheroForm mode="create" isSubmitting={create.isPending} onSubmit={onSubmit} />

        <p className={styles.hint}>Images додаються після створення на сторінці деталей (Upload).</p>
      </div>
    </div>
  )
}

export default SuperheroCreatePage

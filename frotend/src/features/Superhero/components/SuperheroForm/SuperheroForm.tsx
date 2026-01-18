import { useEffect, useState } from 'react'
import styles from './SuperheroForm.module.css'
import type { SuperheroFormValues } from '../../utils/mapFormToDto'

type Props = {
  mode: 'create' | 'edit'
  initialValues?: Partial<SuperheroFormValues>
  isSubmitting?: boolean
  onSubmit: (values: SuperheroFormValues) => void | Promise<void>
  onCancel?: () => void
  submitLabel?: string
}

const DEFAULT_VALUES: SuperheroFormValues = {
  nickname: '',
  real_name: '',
  origin_description: '',
  catch_phrase: '',
  superpowersText: '',
}

const SuperheroForm = ({
  mode,
  initialValues,
  isSubmitting = false,
  onSubmit,
  onCancel,
  submitLabel,
}: Props) => {
  const [values, setValues] = useState<SuperheroFormValues>({
    ...DEFAULT_VALUES,
    ...initialValues,
  })

  // щоб при відкритті edit mode підтягувались дані
  useEffect(() => {
    setValues({ ...DEFAULT_VALUES, ...initialValues })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, initialValues?.nickname, initialValues?.real_name, initialValues?.origin_description, initialValues?.catch_phrase, initialValues?.superpowersText])

  const submitText =
    submitLabel ?? (mode === 'create' ? 'Create' : 'Save')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(values)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.label}>
        Nickname *
        <input
          className={styles.input}
          value={values.nickname}
          onChange={e => setValues(v => ({ ...v, nickname: e.target.value }))}
          placeholder="Batman"
        />
      </label>

      <label className={styles.label}>
        Real name *
        <input
          className={styles.input}
          value={values.real_name}
          onChange={e => setValues(v => ({ ...v, real_name: e.target.value }))}
          placeholder="Bruce Wayne"
        />
      </label>

      <label className={styles.label}>
        Catch phrase
        <input
          className={styles.input}
          value={values.catch_phrase}
          onChange={e => setValues(v => ({ ...v, catch_phrase: e.target.value }))}
          placeholder="I'm Batman"
        />
      </label>

      <label className={styles.label}>
        Origin
        <textarea
          className={styles.textarea}
          rows={6}
          value={values.origin_description}
          onChange={e => setValues(v => ({ ...v, origin_description: e.target.value }))}
          placeholder="Short origin story..."
        />
      </label>

      <label className={styles.label}>
        Superpowers (comma-separated)
        <textarea
          className={styles.textarea}
          rows={4}
          value={values.superpowersText}
          onChange={e => setValues(v => ({ ...v, superpowersText: e.target.value }))}
          placeholder="flight, strength, speed"
        />
      </label>

      <div className={styles.actions}>
        {onCancel ? (
          <button
            type="button"
            className={styles.cancelBtn}
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        ) : null}

        <button className={styles.submitBtn} type="submit" disabled={isSubmitting}>
          {isSubmitting ? (mode === 'create' ? 'Creating...' : 'Saving...') : submitText}
        </button>
      </div>
    </form>
  )
}

export default SuperheroForm

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteSuperhero } from '../../../entities/superhero/api/superhero.api'
import { superheroKeys } from '../../../entities/superhero/api/superhero.keys'

export function useDeleteSuperhero() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteSuperhero(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: superheroKeys.lists() })
      qc.invalidateQueries({ queryKey: superheroKeys.details() })
    },
  })
}

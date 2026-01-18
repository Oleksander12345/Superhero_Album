import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateSuperhero } from '../../../entities/superhero/api/superhero.api'
import type { UpdateSuperheroDto } from '../../../entities/superhero/api/superhero.api'
import type { SuperheroDetails } from '../../../entities/superhero/types/superhero.types'

type Vars = { id: string; dto: UpdateSuperheroDto }

export function useUpdateSuperhero() {
  const qc = useQueryClient()

  return useMutation<SuperheroDetails, Error, Vars>({
    mutationFn: ({ id, dto }) => updateSuperhero(id, dto),
    onSuccess: (updated) => {
      qc.setQueryData(['superheroes', 'details', updated.id], updated)
      qc.invalidateQueries({ queryKey: ['superheroes', 'list'] })
    },
  })
}

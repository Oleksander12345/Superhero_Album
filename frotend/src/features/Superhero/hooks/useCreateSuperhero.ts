import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createSuperhero } from '../../../entities/superhero/api/superhero.api'
import type { CreateSuperheroDto } from '../../../entities/superhero/api/superhero.api'
import type { SuperheroDetails } from '../../../entities/superhero/types/superhero.types'

export function useCreateSuperhero() {
  const qc = useQueryClient()

  return useMutation<SuperheroDetails, Error, CreateSuperheroDto>({
    mutationFn: (dto) => createSuperhero(dto),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['superheroes', 'list'] })
    },
  })
}

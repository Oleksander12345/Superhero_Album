import { useQuery } from '@tanstack/react-query'
import { getSuperheroById } from '../../../entities/superhero/api/superhero.api'
import { superheroKeys } from '../../../entities/superhero/api/superhero.keys'

export function useSuperhero(id: string) {
  return useQuery({
    queryKey: superheroKeys.detail(id),
    queryFn: () => getSuperheroById(id),
    enabled: !!id,
  })
}


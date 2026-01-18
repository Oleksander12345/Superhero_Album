import { useQuery } from '@tanstack/react-query'
import { getSuperheroes } from '../../../entities/superhero/api/superhero.api'
import type { Paginated, SuperheroListItem } from '../../../entities/superhero/types/superhero.types'

export const useSuperheroes = (page: number, limit: number) => {
  return useQuery<Paginated<SuperheroListItem>>({
    queryKey: ['superheroes', page, limit],
    queryFn: () => getSuperheroes(page, limit),
  })
}
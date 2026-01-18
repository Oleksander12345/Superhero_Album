import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteSuperheroImage } from '../../../entities/superhero/api/superhero.api';

export function useDeleteImage() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: ({ heroId, imageId }: { heroId: string; imageId: string }) =>
      deleteSuperheroImage(heroId, imageId),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ['superheroes', 'details', vars.heroId] })
      qc.invalidateQueries({ queryKey: ['superheroes', 'list'] })
    },
  })
}

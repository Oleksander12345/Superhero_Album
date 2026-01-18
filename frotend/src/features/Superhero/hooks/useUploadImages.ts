import { useMutation, useQueryClient } from '@tanstack/react-query'
import { uploadSuperheroImages } from '../../../entities/superhero/api/superhero.api';

export function useUploadImages() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: ({ id, files }: { id: string; files: File[] }) =>
      uploadSuperheroImages(id, files),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ['superheroes', 'details', vars.id] })
      qc.invalidateQueries({ queryKey: ['superheroes', 'list'] })
    },
  })
}

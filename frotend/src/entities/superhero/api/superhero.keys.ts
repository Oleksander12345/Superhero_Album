// src/entities/superhero/api/superhero.keys.ts
export const superheroKeys = {
  all: ['superheroes'] as const,

  lists: () => [...superheroKeys.all, 'list'] as const,
  list: (page: number, limit: number) => [...superheroKeys.lists(), page, limit] as const,

  details: () => [...superheroKeys.all, 'details'] as const,
  detail: (id: string) => [...superheroKeys.details(), id] as const,
}

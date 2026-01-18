import { ENV } from '../../../core/config/env'
import { httpJson } from '../../../shared/api/http'
import type { Paginated, SuperheroListItem } from '../types/superhero.types'
import type { SuperheroDetails } from '../types/superhero.types';

export function getSuperheroes(page: number, limit = 5) {
  const url = new URL('/api/superheroes', ENV.API_URL)
  url.searchParams.set('page', String(page))
  url.searchParams.set('limit', String(limit))
  return httpJson<Paginated<SuperheroListItem>>(url.toString())
}
export function getSuperheroById(id: string) {
  const url = new URL(`/api/superheroes/${id}`, ENV.API_URL)
  return httpJson<SuperheroDetails>(url.toString())
}

export async function deleteSuperhero(id: string) {
  const url = new URL(`/api/superheroes/${id}`, ENV.API_URL)
  const res = await fetch(url.toString(), { method: 'DELETE' })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'Failed to delete superhero')
  }
}

export type UpdateSuperheroDto = Pick<
  SuperheroDetails,
  'nickname' | 'real_name' | 'origin_description' | 'superpowers' | 'catch_phrase'
>

export function updateSuperhero(id: string, dto: UpdateSuperheroDto) {
  const url = new URL(`/api/superheroes/${id}`, ENV.API_URL)
  return httpJson<SuperheroDetails>(url.toString(), {
    method: 'PUT',
    body: JSON.stringify(dto),
  })
}

export async function uploadSuperheroImages(id: string, files: File[]) {
  const url = new URL(`/api/superheroes/${id}/images`, ENV.API_URL)

  const fd = new FormData()
  files.forEach(file => fd.append('images', file))

  const res = await fetch(url.toString(), {
    method: 'POST',
    body: fd,
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'Failed to upload images')
  }

  return true
}

export async function deleteSuperheroImage(heroId: string, imageId: string) {
  const url = new URL(`/api/superheroes/${heroId}/images/${imageId}`, ENV.API_URL)

  const res = await fetch(url.toString(), { method: 'DELETE' })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'Failed to delete image')
  }

  return true
}

export type CreateSuperheroDto = Pick<
  SuperheroDetails,
  'nickname' | 'real_name' | 'origin_description' | 'superpowers' | 'catch_phrase'
>

export function createSuperhero(dto: CreateSuperheroDto) {
  const url = new URL('/api/superheroes', ENV.API_URL)
  return httpJson<SuperheroDetails>(url.toString(), {
    method: 'POST',
    body: JSON.stringify(dto),
  })
}
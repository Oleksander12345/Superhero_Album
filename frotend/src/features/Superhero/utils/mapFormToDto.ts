import type { CreateSuperheroDto, UpdateSuperheroDto } from '../../../entities/superhero/api/superhero.api'

export type SuperheroFormValues = {
  nickname: string
  real_name: string
  origin_description: string
  catch_phrase: string
  superpowersText: string
}

export function mapFormToDto(values: SuperheroFormValues): CreateSuperheroDto & UpdateSuperheroDto {
  return {
    nickname: values.nickname.trim(),
    real_name: values.real_name.trim(),
    origin_description: values.origin_description.trim(),
    catch_phrase: values.catch_phrase.trim(),
    superpowers: values.superpowersText
      .split(',')
      .map(s => s.trim())
      .filter(Boolean),
  }
}

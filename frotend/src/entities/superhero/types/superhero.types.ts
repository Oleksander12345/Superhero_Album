export type SuperheroListItem = {
  id: string
  nickname: string
  image: string | null
  catch_phrase?: string | null
}

export type Paginated<T> = {
  items: T[]
  page: number
  limit: number
  total: number
  totalPages: number
}

export type SuperheroImage = {
  id: string
  url: string 
  filename: string
}

export type SuperheroDetails = {
  id: string
  nickname: string
  real_name: string
  origin_description: string
  superpowers: string[]
  catch_phrase: string | null
  images: SuperheroImage[]
}

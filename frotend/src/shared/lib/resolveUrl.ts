import { ENV } from '../../core/config/env'

export function resolveApiUrl(path: string | null | undefined) {
  if (!path) return null
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  return `${ENV.API_URL}${path}`
}

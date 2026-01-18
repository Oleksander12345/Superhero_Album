import { describe, it, expect } from 'vitest'
import { resolveApiUrl } from './resolveUrl'

describe('resolveApiUrl', () => {
  it('builds absolute url from relative path', () => {
    expect(resolveApiUrl('/uploads/a.jpg')).toContain('/uploads/a.jpg')
  })
})

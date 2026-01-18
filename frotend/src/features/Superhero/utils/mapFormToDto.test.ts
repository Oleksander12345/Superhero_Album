import { describe, it, expect } from 'vitest'
import { mapFormToDto } from './mapFormToDto'

describe('mapFormToDto', () => {
  it('trims fields and splits superpowers', () => {
    const dto = mapFormToDto({
      nickname: '  Batman ',
      real_name: ' Bruce Wayne  ',
      origin_description: '  origin  ',
      catch_phrase: '  phrase ',
      superpowersText: ' stealth, , gadgets ,  money  ',
    })

    expect(dto.nickname).toBe('Batman')
    expect(dto.real_name).toBe('Bruce Wayne')
    expect(dto.origin_description).toBe('origin')
    expect(dto.catch_phrase).toBe('phrase')
    expect(dto.superpowers).toEqual(['stealth', 'gadgets', 'money'])
  })
})

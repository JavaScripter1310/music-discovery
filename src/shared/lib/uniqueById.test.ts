import { describe, expect, it } from 'vitest'
import { uniqueById } from './uniqueById'

describe('uniqueById', () => {
  it('убирает повторы и сохраняет порядок первых вхождений', () => {
    const items = [
      { id: 'a', n: 1 },
      { id: 'b', n: 2 },
      { id: 'a', n: 3 },
      { id: 'c', n: 4 },
    ]

    expect(uniqueById(items)).toEqual([
      { id: 'a', n: 1 },
      { id: 'b', n: 2 },
      { id: 'c', n: 4 },
    ])
  })

  it('возвращает пустой массив для пустого входа', () => {
    expect(uniqueById([])).toEqual([])
  })
})

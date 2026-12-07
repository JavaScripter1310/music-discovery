import { describe, it, expect } from 'vitest'
import { formatDuration } from './formatDuration'

describe('formatDuration', () => {
  it('форматирует миллисекунды в минуты и секунды', () => {
    expect(formatDuration(187000)).toBe('3:07')
  })

  it.each([
    [0, '0:00'],
    [59999, '0:59'],
    [60000, '1:00'],
    [3600000, '60:00'],
    [null, '—'],
    [undefined, '—'],
    [-1000, '—'],
    [NaN, '—'],
    [Infinity, '—'],
  ])('для %s возвращает %s', (input, expected) => {
    expect(formatDuration(input)).toBe(expected)
  })
})

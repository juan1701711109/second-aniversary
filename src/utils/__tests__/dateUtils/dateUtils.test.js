import { describe, expect, it } from 'vitest'
import { getDaysBetween } from '../../dateUtils'
import { GET_DAYS_BETWEEN_CASES, INVALID_DATE_CASES } from './dateUtils.data'

describe('getDaysBetween', () => {
  it.each(GET_DAYS_BETWEEN_CASES)('$title', ({ start, end, expected }) => {
    expect(getDaysBetween(start, end)).toBe(expected)
  })

  it.each(INVALID_DATE_CASES)('returns 0 for $title', ({ start, end }) => {
    expect(getDaysBetween(start, end)).toBe(0)
  })

  it('uses the current date when no end date is given', () => {
    const oneDayAgo = new Date(Date.now() - 25 * 60 * 60 * 1000)

    expect(getDaysBetween(oneDayAgo)).toBe(1)
  })
})

import { describe, expect, it } from 'vitest'
import { clampProgress, easeOutCubic, formatNumber } from '../../numberUtils'
import {
  CLAMP_PROGRESS_CASES,
  EASE_OUT_CUBIC_CASES,
  FORMAT_NUMBER_CASES,
  INVALID_NUMBER_INPUTS
} from './numberUtils.data'

describe('formatNumber', () => {
  it.each(FORMAT_NUMBER_CASES)('$title', ({ input, expected }) => {
    expect(formatNumber(input)).toBe(expected)
  })

  it.each(INVALID_NUMBER_INPUTS)('returns "0" for $title', ({ input }) => {
    expect(formatNumber(input)).toBe('0')
  })

  it('adds a thousands separator for large numbers', () => {
    expect(formatNumber(12345)).toMatch(/^12\D?345$/)
  })
})

describe('clampProgress', () => {
  it.each(CLAMP_PROGRESS_CASES)('$title', ({ input, expected }) => {
    expect(clampProgress(input)).toBe(expected)
  })
})

describe('easeOutCubic', () => {
  it.each(EASE_OUT_CUBIC_CASES)('$title', ({ input, expected }) => {
    expect(easeOutCubic(input)).toBe(expected)
  })

  it('progresses faster at the beginning than linearly', () => {
    expect(easeOutCubic(0.5)).toBeGreaterThan(0.5)
  })
})

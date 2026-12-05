import { describe, expect, it } from 'vitest'
import { getClearedRatio } from '../../scratchUtils'
import {
  EMPTY_INPUT_CASES,
  GET_CLEARED_RATIO_CASES,
  HALF_CLEARED_PIXELS,
  INVALID_STEP_CASES
} from './scratchUtils.data'

describe('getClearedRatio', () => {
  it.each(GET_CLEARED_RATIO_CASES)('$title', ({ pixels, step, expected }) => {
    expect(getClearedRatio(pixels, step)).toBe(expected)
  })

  it.each(EMPTY_INPUT_CASES)('returns 0 for $title', ({ pixels }) => {
    expect(getClearedRatio(pixels)).toBe(0)
  })

  it.each(INVALID_STEP_CASES)('falls back to sampling every pixel for $title', ({ step }) => {
    expect(getClearedRatio(HALF_CLEARED_PIXELS, step)).toBe(0.5)
  })

  it('accepts typed arrays like the ones returned by a canvas', () => {
    const typedPixels = new Uint8ClampedArray(HALF_CLEARED_PIXELS)

    expect(getClearedRatio(typedPixels)).toBe(0.5)
  })
})

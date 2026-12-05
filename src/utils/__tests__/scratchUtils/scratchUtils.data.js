const buildPixels = (alphaValues) => alphaValues.flatMap((alpha) => [10, 20, 30, alpha])

export const OPAQUE_PIXELS = buildPixels([255, 255, 255, 255])
export const CLEARED_PIXELS = buildPixels([0, 0, 0, 0])
export const HALF_CLEARED_PIXELS = buildPixels([0, 255, 0, 255])
export const SEMI_TRANSPARENT_PIXELS = buildPixels([127, 128, 200, 50])
export const SAMPLED_PIXELS = buildPixels([0, 255, 0, 255, 0, 255, 0, 255])

export const GET_CLEARED_RATIO_CASES = [
  { title: 'returns 0 when nothing is scratched', pixels: OPAQUE_PIXELS, step: 1, expected: 0 },
  { title: 'returns 1 when everything is scratched', pixels: CLEARED_PIXELS, step: 1, expected: 1 },
  { title: 'returns 0.5 when half is scratched', pixels: HALF_CLEARED_PIXELS, step: 1, expected: 0.5 },
  {
    title: 'counts pixels below the alpha limit as cleared',
    pixels: SEMI_TRANSPARENT_PIXELS,
    step: 1,
    expected: 0.5
  },
  { title: 'samples every second pixel when the step is 2', pixels: SAMPLED_PIXELS, step: 2, expected: 1 }
]

export const EMPTY_INPUT_CASES = [
  { title: 'undefined', pixels: undefined },
  { title: 'null', pixels: null },
  { title: 'an empty array', pixels: [] },
  { title: 'an empty string', pixels: '' }
]

export const INVALID_STEP_CASES = [
  { title: 'undefined', step: undefined },
  { title: 'zero', step: 0 },
  { title: 'a negative number', step: -4 },
  { title: 'NaN', step: NaN },
  { title: 'a text string', step: 'abc' }
]

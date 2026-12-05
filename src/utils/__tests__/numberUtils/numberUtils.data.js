export const FORMAT_NUMBER_CASES = [
  { title: 'keeps small numbers as they are', input: 7, expected: '7' },
  { title: 'rounds decimals', input: 12.6, expected: '13' },
  { title: 'handles zero', input: 0, expected: '0' },
  { title: 'accepts numeric strings', input: '42', expected: '42' }
]

export const INVALID_NUMBER_INPUTS = [
  { title: 'undefined', input: undefined },
  { title: 'NaN', input: NaN },
  { title: 'a text string', input: 'abc' },
  { title: 'Infinity', input: Infinity }
]

export const CLAMP_PROGRESS_CASES = [
  { title: 'keeps values inside the range', input: 0.4, expected: 0.4 },
  { title: 'clamps negative values to 0', input: -3, expected: 0 },
  { title: 'clamps values above 1 to 1', input: 7, expected: 1 },
  { title: 'treats undefined as 0', input: undefined, expected: 0 },
  { title: 'treats NaN as 0', input: NaN, expected: 0 }
]

export const EASE_OUT_CUBIC_CASES = [
  { title: 'starts at 0', input: 0, expected: 0 },
  { title: 'ends at 1', input: 1, expected: 1 },
  { title: 'stays at 1 beyond the end', input: 5, expected: 1 }
]

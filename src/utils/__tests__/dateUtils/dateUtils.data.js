export const START_DATE = new Date('2024-12-05T00:00:00')

export const GET_DAYS_BETWEEN_CASES = [
  { title: 'returns 0 for the same instant', start: START_DATE, end: START_DATE, expected: 0 },
  {
    title: 'returns 0 when less than a full day has passed',
    start: START_DATE,
    end: new Date('2024-12-05T23:59:59'),
    expected: 0
  },
  {
    title: 'returns 1 after exactly one day',
    start: START_DATE,
    end: new Date('2024-12-06T00:00:00'),
    expected: 1
  },
  {
    title: 'returns 365 after one non-leap year',
    start: new Date('2025-01-01T00:00:00'),
    end: new Date('2026-01-01T00:00:00'),
    expected: 365
  },
  {
    title: 'returns 0 when the end date is before the start date',
    start: new Date('2025-01-01T00:00:00'),
    end: START_DATE,
    expected: 0
  }
]

export const INVALID_DATE_CASES = [
  { title: 'undefined start', start: undefined, end: START_DATE },
  { title: 'null start', start: null, end: START_DATE },
  { title: 'empty string start', start: '', end: START_DATE },
  { title: 'zero start', start: 0, end: START_DATE },
  { title: 'string start', start: '2024-12-05', end: START_DATE },
  { title: 'invalid Date start', start: new Date('not-a-date'), end: START_DATE },
  { title: 'null end', start: START_DATE, end: null }
]

import { MILLISECONDS_PER_DAY } from '../constants/storyConfig'

const isValidDate = (value) => value instanceof Date && !Number.isNaN(value.getTime())

export const getDaysBetween = (startDate, endDate = new Date()) => {
  const areDatesValid = isValidDate(startDate) && isValidDate(endDate)
  if (!areDatesValid) return 0

  const elapsedMilliseconds = endDate.getTime() - startDate.getTime()
  const hasNotStarted = elapsedMilliseconds < 0
  if (hasNotStarted) return 0

  return Math.floor(elapsedMilliseconds / MILLISECONDS_PER_DAY)
}

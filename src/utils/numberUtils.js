import { NUMBER_LOCALE } from '../constants/storyConfig'

export const formatNumber = (value) => {
  const numericValue = Number(value)
  const isInvalid = !Number.isFinite(numericValue)
  if (isInvalid) return '0'

  return new Intl.NumberFormat(NUMBER_LOCALE).format(Math.round(numericValue))
}

export const easeOutCubic = (progress) => 1 - Math.pow(1 - clampProgress(progress), 3)

export const clampProgress = (progress) => {
  const numericProgress = Number(progress)
  if (!Number.isFinite(numericProgress)) return 0

  return Math.min(1, Math.max(0, numericProgress))
}

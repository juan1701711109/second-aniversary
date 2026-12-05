import { SCRATCH_CLEARED_ALPHA_LIMIT } from '../constants/scratchConfig'

const CHANNELS_PER_PIXEL = 4
const ALPHA_CHANNEL_OFFSET = 3

const normalizeSampleStep = (sampleStep) => {
  const step = Math.floor(Number(sampleStep))
  const isInvalid = !Number.isFinite(step) || step < 1

  return isInvalid ? 1 : step
}

export const getClearedRatio = (pixelData, sampleStep = 1) => {
  const hasNoData = !pixelData || !pixelData.length
  if (hasNoData) return 0

  const step = normalizeSampleStep(sampleStep)
  const totalPixels = Math.floor(pixelData.length / CHANNELS_PER_PIXEL)
  let sampledPixels = 0
  let clearedPixels = 0

  for (let pixelIndex = 0; pixelIndex < totalPixels; pixelIndex += step) {
    const alpha = pixelData[pixelIndex * CHANNELS_PER_PIXEL + ALPHA_CHANNEL_OFFSET]
    const isCleared = alpha < SCRATCH_CLEARED_ALPHA_LIMIT

    sampledPixels += 1
    if (isCleared) clearedPixels += 1
  }

  return clearedPixels / sampledPixels
}

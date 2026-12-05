import { onBeforeUnmount, onMounted, ref } from 'vue'
import { COUNT_UP_DURATION_MS } from '../constants/storyConfig'
import { easeOutCubic } from '../utils/numberUtils'

export const useCountUp = (targetValue, durationMs = COUNT_UP_DURATION_MS) => {
  const displayedValue = ref(0)
  let animationFrameId = null
  let animationStartTimestamp = null

  const animate = (timestamp) => {
    if (animationStartTimestamp === null) animationStartTimestamp = timestamp

    const progress = (timestamp - animationStartTimestamp) / durationMs
    displayedValue.value = targetValue * easeOutCubic(progress)

    const isAnimating = progress < 1
    if (isAnimating) animationFrameId = requestAnimationFrame(animate)
  }

  onMounted(() => {
    animationFrameId = requestAnimationFrame(animate)
  })

  onBeforeUnmount(() => cancelAnimationFrame(animationFrameId))

  return { displayedValue }
}

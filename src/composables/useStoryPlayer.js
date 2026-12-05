import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { DEFAULT_SLIDE_DURATION_MS } from '../constants/storyConfig'

export const useStoryPlayer = (slides) => {
  const currentIndex = ref(0)
  const progress = ref(0)
  const isPaused = ref(false)

  let animationFrameId = null
  let lastFrameTimestamp = null

  const lastIndex = computed(() => slides.length - 1)
  const currentSlide = computed(() => slides[currentIndex.value])
  const isFirstSlide = computed(() => currentIndex.value === 0)
  const isLastSlide = computed(() => currentIndex.value === lastIndex.value)
  const currentDuration = computed(() => currentSlide.value.duration ?? DEFAULT_SLIDE_DURATION_MS)

  const resetProgress = () => {
    progress.value = 0
  }

  const goTo = (index) => {
    const isOutOfRange = index < 0 || index > lastIndex.value
    if (isOutOfRange) return

    currentIndex.value = index
    progress.value = index === lastIndex.value ? 1 : 0
  }

  const next = () => {
    if (isLastSlide.value) {
      progress.value = 1
      return
    }
    goTo(currentIndex.value + 1)
  }

  const previous = () => {
    if (isFirstSlide.value) {
      resetProgress()
      return
    }
    goTo(currentIndex.value - 1)
  }

  const restart = () => goTo(0)

  const pause = () => {
    isPaused.value = true
  }

  const resume = () => {
    isPaused.value = false
  }

  const advanceProgress = (elapsedMilliseconds) => {
    progress.value = Math.min(1, progress.value + elapsedMilliseconds / currentDuration.value)

    const hasSlideFinished = progress.value >= 1
    if (hasSlideFinished) next()
  }

  const tick = (timestamp) => {
    const hasPreviousFrame = lastFrameTimestamp !== null
    const elapsedMilliseconds = hasPreviousFrame ? timestamp - lastFrameTimestamp : 0
    lastFrameTimestamp = timestamp

    const canAdvance = !isPaused.value && !isLastSlide.value
    if (canAdvance) advanceProgress(elapsedMilliseconds)

    animationFrameId = requestAnimationFrame(tick)
  }

  const handleVisibilityChange = () => {
    const isHidden = document.hidden
    isHidden ? pause() : resume()
    lastFrameTimestamp = null
  }

  onMounted(() => {
    animationFrameId = requestAnimationFrame(tick)
    document.addEventListener('visibilitychange', handleVisibilityChange)
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(animationFrameId)
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  })

  return {
    currentIndex,
    currentSlide,
    progress,
    isPaused,
    isLastSlide,
    next,
    previous,
    restart,
    pause,
    resume
  }
}

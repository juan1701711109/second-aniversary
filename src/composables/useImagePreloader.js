import { watch } from 'vue'
import { PRELOAD_LOOKAHEAD_SLIDES } from '../constants/storyConfig'
import { getUpcomingImageUrls } from '../utils/slideImageUtils'

export const useImagePreloader = (slides, currentIndex) => {
  const preloadedUrls = new Set()

  const preload = (url) => {
    if (preloadedUrls.has(url)) return

    preloadedUrls.add(url)
    const image = new Image()
    image.src = url
  }

  watch(
    currentIndex,
    (index) => {
      getUpcomingImageUrls(slides, index, PRELOAD_LOOKAHEAD_SLIDES).forEach(preload)
    },
    { immediate: true }
  )
}

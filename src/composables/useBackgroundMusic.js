import { onBeforeUnmount, onMounted, ref } from 'vue'
import { MUSIC_SRC, MUSIC_START_MUTED, MUSIC_VOLUME } from '../constants/musicConfig'

export const useBackgroundMusic = () => {
  const isMuted = ref(MUSIC_START_MUTED)
  const isAvailable = ref(true)
  const hasStarted = ref(false)

  const audio = new Audio(MUSIC_SRC)
  audio.loop = true
  audio.volume = MUSIC_VOLUME
  audio.muted = MUSIC_START_MUTED
  audio.preload = 'auto'

  const markAsUnavailable = () => {
    isAvailable.value = false
  }

  const play = async () => {
    hasStarted.value = true
    await audio.play().catch(markAsUnavailable)
  }

  const toggleMute = () => {
    audio.muted = !audio.muted
    isMuted.value = audio.muted
  }

  const handleVisibilityChange = () => {
    const shouldResume = !document.hidden && hasStarted.value && isAvailable.value
    shouldResume ? audio.play().catch(markAsUnavailable) : audio.pause()
  }

  onMounted(() => {
    audio.addEventListener('error', markAsUnavailable)
    document.addEventListener('visibilitychange', handleVisibilityChange)
  })

  onBeforeUnmount(() => {
    audio.pause()
    audio.removeEventListener('error', markAsUnavailable)
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  })

  return { isMuted, isAvailable, play, toggleMute }
}

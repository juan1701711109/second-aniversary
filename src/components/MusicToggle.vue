<template>
  <button
    class="music-toggle"
    type="button"
    :aria-label="label"
    @pointerdown.stop
    @pointerup.stop
    @click="emit(MUSIC_TOGGLE_EVENTS.TOGGLE)"
  >
    {{ icon }}
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { MUSIC_TOGGLE_EVENTS } from '../constants/events'

const props = defineProps({
  isMuted: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits([MUSIC_TOGGLE_EVENTS.TOGGLE])

const icon = computed(() => (props.isMuted ? '🔇' : '🔊'))
const label = computed(() => (props.isMuted ? 'Activar música' : 'Silenciar música'))
</script>

<style scoped>
.music-toggle {
  position: absolute;
  top: calc(var(--safe-top) + 26px);
  right: 12px;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(6px);
  font-size: 1.1rem;
  cursor: pointer;
}
</style>

<template>
  <main class="story-stage">
    <section
      class="story-viewer"
      :class="themeClass"
      @pointerdown="handlePointerDown"
      @pointerup="handlePointerUp"
      @pointercancel="handlePointerCancel"
      @contextmenu.prevent
    >
      <div :key="currentSlide.id" class="story-background"></div>

      <StoryProgress
        :total="slides.length"
        :current-index="currentIndex"
        :progress="progress"
      />

      <MusicToggle
        v-if="isMusicAvailable"
        :is-muted="isMuted"
        @[musicToggleEvent]="emit(STORY_VIEWER_EVENTS.TOGGLE_MUTE)"
      />

      <component
        :is="slideComponent"
        :key="currentSlide.id"
        :slide="currentSlide"
        @[restartEvent]="restart"
      />
    </section>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import MusicToggle from './MusicToggle.vue'
import StoryProgress from './StoryProgress.vue'
import { SLIDE_COMPONENTS } from '../constants/slideComponents'
import { MUSIC_TOGGLE_EVENTS, SLIDE_EVENTS, STORY_VIEWER_EVENTS } from '../constants/events'
import { useStoryPlayer } from '../composables/useStoryPlayer'
import { useTapGestures } from '../composables/useTapGestures'
import { useImagePreloader } from '../composables/useImagePreloader'

const props = defineProps({
  slides: {
    type: Array,
    required: true
  },
  isMuted: {
    type: Boolean,
    default: false
  },
  isMusicAvailable: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits([STORY_VIEWER_EVENTS.TOGGLE_MUTE])

const restartEvent = SLIDE_EVENTS.RESTART
const musicToggleEvent = MUSIC_TOGGLE_EVENTS.TOGGLE

const { currentIndex, currentSlide, progress, next, previous, restart, pause, resume } =
  useStoryPlayer(props.slides)

useImagePreloader(props.slides, currentIndex)

const { handlePointerDown, handlePointerUp, handlePointerCancel } = useTapGestures({
  onPrevious: previous,
  onNext: next,
  onHoldStart: pause,
  onHoldEnd: resume
})

const themeClass = computed(() => `theme-${currentSlide.value.theme}`)
const slideComponent = computed(() => SLIDE_COMPONENTS[currentSlide.value.type])
</script>

<style scoped>
.story-stage {
  display: flex;
  justify-content: center;
  height: 100%;
  background: #0b0212;
}

.story-viewer {
  position: relative;
  width: 100%;
  max-width: 480px;
  height: 100dvh;
  overflow: hidden;
  touch-action: manipulation;
  background: linear-gradient(160deg, var(--bg-from), var(--bg-to));
}

.story-background {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 15%, rgba(255, 255, 255, 0.22), transparent 45%),
    radial-gradient(circle at 85% 90%, rgba(0, 0, 0, 0.35), transparent 55%),
    linear-gradient(160deg, var(--bg-from), var(--bg-to));
  animation: background-fade-in 0.6s ease-out;
}

@keyframes background-fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>

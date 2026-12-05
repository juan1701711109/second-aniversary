<template>
  <div class="slide scratch-slide">
    <p class="scratch-slide__eyebrow">{{ slide.eyebrow }}</p>
    <h2 class="scratch-slide__title">{{ slide.title }}</h2>

    <div class="scratch-slide__card">
      <div class="scratch-slide__prize" :class="{ 'scratch-slide__prize--revealed': isRevealed }">
        <span class="scratch-slide__prize-emoji">{{ slide.prize.emoji }}</span>
        <strong class="scratch-slide__prize-label">{{ slide.prize.label }}</strong>
        <span class="scratch-slide__prize-caption">{{ slide.prize.caption }}</span>
      </div>

      <canvas
        ref="canvasRef"
        class="scratch-slide__cover"
        :class="{ 'scratch-slide__cover--revealed': isRevealed }"
        @pointerdown.stop="handlePointerDown"
        @pointermove.stop="handlePointerMove"
        @pointerup.stop="handlePointerUp"
        @pointercancel.stop="handlePointerUp"
      ></canvas>
    </div>

    <p v-if="!isRevealed" class="scratch-slide__hint">{{ slide.hint }}</p>

    <button
      v-else
      class="scratch-slide__action"
      type="button"
      @pointerdown.stop
      @pointerup.stop
      @click="emit(SLIDE_EVENTS.RESTART)"
    >
      {{ slide.actionLabel }}
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SLIDE_EVENTS } from '../../constants/events'
import { useScratchCard } from '../../composables/useScratchCard'

defineProps({
  slide: {
    type: Object,
    required: true
  }
})

const emit = defineEmits([SLIDE_EVENTS.RESTART])

const canvasRef = ref(null)

const { isRevealed, handlePointerDown, handlePointerMove, handlePointerUp } =
  useScratchCard(canvasRef)
</script>

<style scoped>
.slide {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: calc(var(--safe-top) + 48px) 24px calc(var(--safe-bottom) + 40px);
}

.scratch-slide__eyebrow {
  color: var(--accent);
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  animation: rise-in 0.7s ease-out both;
}

.scratch-slide__title {
  margin-top: 10px;
  font-size: clamp(2.2rem, 11vw, 3.2rem);
  font-weight: 900;
  line-height: 1.05;
  animation: rise-in 0.7s 0.15s ease-out both;
}

.scratch-slide__card {
  position: relative;
  flex: 1;
  min-height: 0;
  margin: 28px 0 20px;
  overflow: hidden;
  border-radius: 24px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
  animation: fade-in 0.8s 0.3s ease-out both;
}

.scratch-slide__prize {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 24px;
  background: linear-gradient(160deg, #fff7e0, #ffd9e6);
  color: #3a1450;
  text-align: center;
}

.scratch-slide__prize-emoji {
  font-size: 4.5rem;
}

.scratch-slide__prize-label {
  font-size: 2rem;
  font-weight: 900;
  line-height: 1.1;
}

.scratch-slide__prize-caption {
  font-size: 1.05rem;
  font-weight: 600;
  opacity: 0.8;
}

.scratch-slide__prize--revealed .scratch-slide__prize-emoji {
  animation: prize-pop 0.7s cubic-bezier(0.2, 0.9, 0.3, 1.4) both;
}

.scratch-slide__prize--revealed .scratch-slide__prize-label {
  animation: rise-in 0.6s 0.2s ease-out both;
}

.scratch-slide__cover {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: grab;
  transition: opacity 0.7s ease-out;
}

.scratch-slide__cover--revealed {
  opacity: 0;
  pointer-events: none;
}

.scratch-slide__hint {
  color: var(--color-text-soft);
  font-size: 1rem;
  text-align: center;
  animation: rise-in 0.7s 0.6s ease-out both;
}

.scratch-slide__action {
  align-self: center;
  padding: 14px 28px;
  border: 2px solid #ffffff;
  border-radius: 999px;
  background: transparent;
  font-weight: 700;
  cursor: pointer;
  animation: rise-in 0.7s 0.8s ease-out both;
}

.scratch-slide__action:active {
  background: rgba(255, 255, 255, 0.2);
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes prize-pop {
  from {
    opacity: 0;
    transform: scale(0.3) rotate(-15deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0);
  }
}

@keyframes rise-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

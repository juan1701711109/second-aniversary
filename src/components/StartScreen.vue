<template>
  <main class="start-screen">
    <p class="start-screen__eyebrow">{{ eyebrow }}</p>
    <h1 class="start-screen__title">{{ title }}</h1>
    <p class="start-screen__hint">{{ hint }}</p>

    <button class="start-screen__button" type="button" @click="emit(START_SCREEN_EVENTS.START)">
      Comenzar
    </button>
  </main>
</template>

<script setup>
import { START_SCREEN_EVENTS } from '../constants/events'

defineProps({
  eyebrow: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  hint: {
    type: String,
    default: ''
  }
})

const emit = defineEmits([START_SCREEN_EVENTS.START])
</script>

<style scoped>
.start-screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 480px;
  height: 100dvh;
  margin: 0 auto;
  padding: calc(var(--safe-top) + 32px) 28px calc(var(--safe-bottom) + 32px);
  background:
    radial-gradient(circle at 20% 15%, rgba(255, 255, 255, 0.18), transparent 45%),
    linear-gradient(160deg, #2b1055, #0b0212);
  text-align: center;
}

.start-screen__eyebrow {
  color: #c9a7ff;
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.start-screen__title {
  margin-top: 16px;
  font-size: clamp(2.4rem, 13vw, 3.6rem);
  font-weight: 900;
  line-height: 1.05;
}

.start-screen__hint {
  margin-top: 20px;
  color: var(--color-text-soft);
  font-size: 1rem;
}

.start-screen__button {
  margin-top: 40px;
  padding: 16px 40px;
  border: none;
  border-radius: 999px;
  background: #ffffff;
  color: #2a0f3a;
  font-size: 1.1rem;
  font-weight: 800;
  cursor: pointer;
  animation: pulse 1.8s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.06);
  }
}
</style>

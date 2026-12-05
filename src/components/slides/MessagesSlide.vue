<template>
  <div class="slide messages-slide">
    <p class="messages-slide__eyebrow">{{ slide.eyebrow }}</p>

    <ul class="messages-slide__list">
      <li
        v-for="(message, index) in slide.messages"
        :key="index"
        class="messages-slide__bubble"
        :class="getBubbleClass(message)"
        :style="{ animationDelay: getBubbleDelay(index) }"
      >
        {{ message.text }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { MESSAGE_AUTHORS } from '../../constants/slideTypes'
import { MESSAGE_FIRST_DELAY_MS, MESSAGE_STAGGER_MS } from '../../constants/storyConfig'

defineProps({
  slide: {
    type: Object,
    required: true
  }
})

const getBubbleClass = (message) => {
  const isMine = message.author === MESSAGE_AUTHORS.ME
  return isMine ? 'messages-slide__bubble--mine' : 'messages-slide__bubble--partner'
}

const getBubbleDelay = (index) => `${MESSAGE_FIRST_DELAY_MS + index * MESSAGE_STAGGER_MS}ms`
</script>

<style scoped>
.slide {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: calc(var(--safe-top) + 48px) 20px calc(var(--safe-bottom) + 48px);
}

.messages-slide__eyebrow {
  margin-bottom: 28px;
  padding: 0 8px;
  color: var(--accent);
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.messages-slide__list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  list-style: none;
}

.messages-slide__bubble {
  max-width: 80%;
  padding: 14px 18px;
  border-radius: 22px;
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1.3;
  opacity: 0;
  animation: bubble-pop 0.5s cubic-bezier(0.2, 0.9, 0.3, 1.3) forwards;
}

.messages-slide__bubble--mine {
  align-self: flex-end;
  border-bottom-right-radius: 6px;
  background: #ffffff;
  color: #2a0f3a;
}

.messages-slide__bubble--partner {
  align-self: flex-start;
  border-bottom-left-radius: 6px;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(6px);
}

@keyframes bubble-pop {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>

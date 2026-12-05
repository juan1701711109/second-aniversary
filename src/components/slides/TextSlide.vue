<template>
  <div class="slide text-slide">
    <p v-if="slide.eyebrow" class="text-slide__eyebrow">{{ slide.eyebrow }}</p>

    <p
      v-for="(line, index) in slide.lines"
      :key="index"
      class="text-slide__line"
      :class="{ 'text-slide__line--emphasized': isLastLine(index) }"
      :style="{ animationDelay: getLineDelay(index) }"
    >
      {{ line }}
    </p>
  </div>
</template>

<script setup>
import { TEXT_FIRST_DELAY_MS, TEXT_LINE_STAGGER_MS } from '../../constants/storyConfig'

const props = defineProps({
  slide: {
    type: Object,
    required: true
  }
})

const isLastLine = (index) => index === props.slide.lines.length - 1

const getLineDelay = (index) => `${TEXT_FIRST_DELAY_MS + index * TEXT_LINE_STAGGER_MS}ms`
</script>

<style scoped>
.slide {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 28px;
  padding: calc(var(--safe-top) + 48px) 28px calc(var(--safe-bottom) + 48px);
}

.text-slide__eyebrow {
  color: var(--accent);
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.text-slide__line {
  font-size: clamp(1.5rem, 7vw, 2rem);
  font-weight: 700;
  line-height: 1.25;
  opacity: 0;
  animation: rise-in 0.9s ease-out forwards;
}

.text-slide__line--emphasized {
  font-size: clamp(1.8rem, 8.5vw, 2.4rem);
  font-weight: 900;
  line-height: 1.15;
}

@keyframes rise-in {
  from {
    opacity: 0;
    transform: translateY(22px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

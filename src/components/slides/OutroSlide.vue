<template>
  <div class="slide outro-slide">
    <h2 class="outro-slide__title">{{ slide.title }}</h2>
    <p class="outro-slide__text">{{ slide.text }}</p>
    <p class="outro-slide__hearts" aria-hidden="true">❤️</p>
  </div>
</template>

<script setup>
defineProps({
  slide: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.slide {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: calc(var(--safe-top) + 48px) 28px calc(var(--safe-bottom) + 48px);
  text-align: center;
}

.outro-slide__title {
  font-size: clamp(2.6rem, 13vw, 3.8rem);
  font-weight: 900;
  line-height: 1.05;
  animation: rise-in 0.8s ease-out both;
}

.outro-slide__text {
  margin-top: 20px;
  color: var(--color-text-soft);
  font-size: 1.15rem;
  line-height: 1.45;
  animation: rise-in 0.8s 0.3s ease-out both;
}

.outro-slide__hearts {
  margin-top: 28px;
  font-size: 3.5rem;
  animation: heartbeat 1.2s 0.8s ease-in-out infinite;
}

@keyframes heartbeat {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.18);
  }
}

@keyframes rise-in {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

<template>
  <div class="slide intro-slide">
    <p class="intro-slide__eyebrow">{{ slide.eyebrow }}</p>
    <h1 class="intro-slide__title">{{ slide.title }}</h1>
    <p class="intro-slide__subtitle">{{ slide.subtitle }}</p>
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
  justify-content: center;
  padding: calc(var(--safe-top) + 48px) 28px calc(var(--safe-bottom) + 48px);
}

.intro-slide__eyebrow {
  margin-bottom: 16px;
  color: var(--accent);
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  animation: rise-in 0.7s ease-out both;
}

.intro-slide__title {
  font-size: clamp(2.6rem, 14vw, 4rem);
  font-weight: 900;
  line-height: 1.02;
  animation: rise-in 0.8s 0.25s ease-out both;
}

.intro-slide__subtitle {
  margin-top: 28px;
  color: var(--color-text-soft);
  font-size: 1rem;
  animation: rise-in 0.8s 0.7s ease-out both;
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

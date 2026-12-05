<template>
  <div class="slide stat-slide">
    <p class="stat-slide__eyebrow">{{ slide.eyebrow }}</p>
    <p class="stat-slide__value">{{ formattedValue }}</p>
    <p class="stat-slide__unit">{{ slide.unit }}</p>
    <p class="stat-slide__caption">{{ slide.caption }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCountUp } from '../../composables/useCountUp'
import { formatNumber } from '../../utils/numberUtils'

const props = defineProps({
  slide: {
    type: Object,
    required: true
  }
})

const { displayedValue } = useCountUp(props.slide.value)

const formattedValue = computed(() => formatNumber(displayedValue.value))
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

.stat-slide__eyebrow {
  color: var(--accent);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  animation: rise-in 0.7s ease-out both;
}

.stat-slide__value {
  margin-top: 12px;
  font-size: clamp(5rem, 32vw, 9rem);
  font-weight: 900;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  animation: rise-in 0.7s 0.15s ease-out both;
}

.stat-slide__unit {
  margin-top: 4px;
  font-size: 2rem;
  font-weight: 800;
  animation: rise-in 0.7s 0.3s ease-out both;
}

.stat-slide__caption {
  margin-top: 32px;
  color: var(--color-text-soft);
  font-size: 1.1rem;
  line-height: 1.4;
  animation: rise-in 0.8s 1.2s ease-out both;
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

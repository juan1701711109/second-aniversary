<template>
  <div class="slide photo-slide">
    <div class="photo-slide__frame" :class="frameShapeClass">
      <img
        v-if="!hasImageFailed"
        class="photo-slide__image"
        :src="slide.photo"
        :alt="slide.caption"
        draggable="false"
        @error="markImageAsFailed"
      />
      <div v-else class="photo-slide__placeholder">📷</div>
    </div>

    <div class="photo-slide__text">
      <p v-if="slide.eyebrow" class="photo-slide__eyebrow">{{ slide.eyebrow }}</p>
      <h2 class="photo-slide__caption">{{ slide.caption }}</h2>
      <p v-if="slide.subtitle" class="photo-slide__subtitle">{{ slide.subtitle }}</p>
      <p v-if="slide.date" class="photo-slide__date">{{ slide.date }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { PHOTO_FRAME_SHAPES } from '../../constants/slideTypes'

const props = defineProps({
  slide: {
    type: Object,
    required: true
  }
})

const hasImageFailed = ref(false)

const frameShapeClass = computed(() => {
  const frameShape = props.slide.frameShape ?? PHOTO_FRAME_SHAPES.TALL
  return `photo-slide__frame--${frameShape}`
})

const markImageAsFailed = () => {
  hasImageFailed.value = true
}
</script>

<style scoped>
.slide {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
  padding: calc(var(--safe-top) + 40px) 24px calc(var(--safe-bottom) + 40px);
}

.photo-slide__frame {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  border-radius: 22px;
  background: rgba(0, 0, 0, 0.25);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
  transform: rotate(-2deg);
  animation: frame-in 0.8s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;
}

.photo-slide__frame--square {
  flex: none;
  aspect-ratio: 1 / 1;
}

.photo-slide__frame--wide {
  flex: none;
  aspect-ratio: 4 / 3;
}

.photo-slide__frame--fit {
  background: #060606;
}

.photo-slide__frame--fit .photo-slide__image {
  object-fit: contain;
  animation: none;
}

.photo-slide__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: slow-zoom 8s ease-out forwards;
}

.photo-slide__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 4rem;
}

.photo-slide__text {
  animation: rise-in 0.8s 0.4s ease-out both;
}

.photo-slide__eyebrow {
  color: var(--accent);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.photo-slide__caption {
  margin-top: 8px;
  font-size: 1.7rem;
  font-weight: 800;
  line-height: 1.15;
  text-wrap: balance;
}

.photo-slide__subtitle {
  margin-top: 10px;
  color: var(--color-text-soft);
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.35;
}

.photo-slide__date {
  margin-top: 8px;
  color: var(--color-text-soft);
  font-size: 0.95rem;
}

@keyframes frame-in {
  from {
    opacity: 0;
    transform: rotate(-8deg) scale(0.85);
  }
  to {
    opacity: 1;
    transform: rotate(-2deg) scale(1);
  }
}

@keyframes slow-zoom {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.12);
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

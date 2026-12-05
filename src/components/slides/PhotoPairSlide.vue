<template>
  <div class="slide photo-pair-slide">
    <div class="photo-pair-slide__photos">
      <div
        v-for="(photo, index) in slide.photos"
        :key="photo"
        class="photo-pair-slide__frame"
        :style="getFrameStyle(index)"
      >
        <img
          v-if="!hasPhotoFailed(photo)"
          class="photo-pair-slide__image"
          :src="photo"
          :alt="slide.caption"
          draggable="false"
          @error="markPhotoAsFailed(photo)"
        />
        <div v-else class="photo-pair-slide__placeholder">📷</div>
      </div>
    </div>

    <div class="photo-pair-slide__text">
      <h2 class="photo-pair-slide__caption">{{ slide.caption }}</h2>
      <p v-if="slide.subtitle" class="photo-pair-slide__subtitle">{{ slide.subtitle }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  slide: {
    type: Object,
    required: true
  }
})

const FRAME_TILTS_DEG = [-3, 2.5]
const FRAME_ENTER_DELAY_MS = 220

const failedPhotos = ref([])

const hasPhotoFailed = (photo) => failedPhotos.value.includes(photo)

const markPhotoAsFailed = (photo) => {
  failedPhotos.value = [...failedPhotos.value, photo]
}

const getFrameStyle = (index) => ({
  '--tilt': `${FRAME_TILTS_DEG[index % FRAME_TILTS_DEG.length]}deg`,
  animationDelay: `${index * FRAME_ENTER_DELAY_MS}ms`
})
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

.photo-pair-slide__photos {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-height: 0;
}

.photo-pair-slide__frame {
  flex: 0 1 auto;
  width: 90%;
  min-height: 0;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 20px;
  background: rgba(0, 0, 0, 0.25);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
  transform: rotate(var(--tilt));
  animation: frame-in 0.8s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;
}

.photo-pair-slide__frame:nth-child(even) {
  align-self: flex-end;
}

.photo-pair-slide__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-pair-slide__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 3rem;
}

.photo-pair-slide__text {
  animation: rise-in 0.8s 0.6s ease-out both;
}

.photo-pair-slide__caption {
  font-size: 1.7rem;
  font-weight: 800;
  line-height: 1.15;
  text-wrap: balance;
}

.photo-pair-slide__subtitle {
  margin-top: 8px;
  color: var(--color-text-soft);
  font-size: 1.1rem;
  font-weight: 600;
}

@keyframes frame-in {
  from {
    opacity: 0;
    transform: rotate(calc(var(--tilt) * 4)) scale(0.85);
  }
  to {
    opacity: 1;
    transform: rotate(var(--tilt)) scale(1);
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

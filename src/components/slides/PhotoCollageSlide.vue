<template>
  <div class="slide photo-collage-slide">
    <div class="photo-collage-slide__gallery">
      <div class="photo-collage-slide__columns">
        <div
          v-for="(column, columnIndex) in tileColumns"
          :key="columnIndex"
          class="photo-collage-slide__column"
        >
          <img
            v-for="tile in column"
            :key="tile.src"
            class="photo-collage-slide__photo"
            :src="tile.src"
            :alt="slide.caption"
            :style="getTileStyle(tile.order)"
            draggable="false"
          />
        </div>
      </div>

      <img
        v-if="slide.banner"
        class="photo-collage-slide__photo photo-collage-slide__banner"
        :src="slide.banner"
        :alt="slide.caption"
        :style="getTileStyle(bannerOrder)"
        draggable="false"
      />
    </div>

    <div class="photo-collage-slide__text">
      <h2 class="photo-collage-slide__caption">{{ slide.caption }}</h2>
      <p v-if="slide.subtitle" class="photo-collage-slide__subtitle">{{ slide.subtitle }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  slide: {
    type: Object,
    required: true
  }
})

const TILT_DEGREES = 1.6
const ENTER_DELAY_MS = 140

const tileColumns = computed(() =>
  props.slide.columns.map((column, columnIndex) =>
    column.map((src, rowIndex) => ({
      src,
      order: rowIndex * props.slide.columns.length + columnIndex
    }))
  )
)

const bannerOrder = computed(() => props.slide.columns.flat().length)

const getTileStyle = (order) => {
  const isEven = order % 2 === 0
  const tilt = isEven ? -TILT_DEGREES : TILT_DEGREES

  return {
    '--tilt': `${tilt}deg`,
    animationDelay: `${order * ENTER_DELAY_MS}ms`
  }
}
</script>

<style scoped>
.slide {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 22px;
  padding: calc(var(--safe-top) + 36px) 22px calc(var(--safe-bottom) + 32px);
}

.photo-collage-slide__gallery {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
}

.photo-collage-slide__columns {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.photo-collage-slide__column {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.photo-collage-slide__photo {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 14px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
  transform: rotate(var(--tilt));
  animation: tile-in 0.7s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;
}

.photo-collage-slide__banner {
  border-radius: 10px;
}

.photo-collage-slide__text {
  animation: rise-in 0.8s 0.9s ease-out both;
}

.photo-collage-slide__caption {
  font-size: 1.55rem;
  font-weight: 800;
  line-height: 1.15;
  text-wrap: balance;
}

.photo-collage-slide__subtitle {
  margin-top: 8px;
  color: var(--color-text-soft);
  font-size: 1.05rem;
  font-weight: 600;
}

@keyframes tile-in {
  from {
    opacity: 0;
    transform: rotate(calc(var(--tilt) * 3)) scale(0.8);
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

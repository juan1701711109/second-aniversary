<template>
  <ol class="story-progress">
    <li v-for="index in total" :key="index" class="story-progress__track">
      <span
        class="story-progress__fill"
        :style="{ transform: `scaleX(${getFillRatio(index - 1)})` }"
      ></span>
    </li>
  </ol>
</template>

<script setup>
const props = defineProps({
  total: {
    type: Number,
    required: true
  },
  currentIndex: {
    type: Number,
    required: true
  },
  progress: {
    type: Number,
    required: true
  }
})

const getFillRatio = (index) => {
  const isCurrent = index === props.currentIndex
  if (isCurrent) return props.progress

  const isPast = index < props.currentIndex
  return isPast ? 1 : 0
}
</script>

<style scoped>
.story-progress {
  position: absolute;
  top: calc(var(--safe-top) + 12px);
  left: 12px;
  right: 12px;
  z-index: 10;
  display: flex;
  gap: 4px;
  list-style: none;
  pointer-events: none;
}

.story-progress__track {
  flex: 1;
  height: 3px;
  overflow: hidden;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.3);
}

.story-progress__fill {
  display: block;
  width: 100%;
  height: 100%;
  background: #ffffff;
  transform-origin: left center;
}
</style>

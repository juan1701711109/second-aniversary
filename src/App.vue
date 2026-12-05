<template>
  <StartScreen
    v-if="!hasStarted"
    :eyebrow="START_SCREEN_CONTENT.eyebrow"
    :title="START_SCREEN_CONTENT.title"
    :hint="START_SCREEN_CONTENT.hint"
    @[startEvent]="startStory"
  />
  <StoryViewer
    v-else
    :slides="STORY_SLIDES"
    :is-muted="isMuted"
    :is-music-available="isAvailable"
    @[toggleMuteEvent]="toggleMute"
  />
</template>

<script setup>
import { ref } from 'vue'
import StartScreen from './components/StartScreen.vue'
import StoryViewer from './components/StoryViewer.vue'
import { START_SCREEN_EVENTS, STORY_VIEWER_EVENTS } from './constants/events'
import { useBackgroundMusic } from './composables/useBackgroundMusic'
import { START_SCREEN_CONTENT, STORY_SLIDES } from './data/story'

const startEvent = START_SCREEN_EVENTS.START
const toggleMuteEvent = STORY_VIEWER_EVENTS.TOGGLE_MUTE

const hasStarted = ref(false)
const { isMuted, isAvailable, play, toggleMute } = useBackgroundMusic()

const startStory = () => {
  hasStarted.value = true
  play()
}
</script>

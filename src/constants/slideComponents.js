import IntroSlide from '../components/slides/IntroSlide.vue'
import PhotoSlide from '../components/slides/PhotoSlide.vue'
import PhotoPairSlide from '../components/slides/PhotoPairSlide.vue'
import PhotoCollageSlide from '../components/slides/PhotoCollageSlide.vue'
import MessagesSlide from '../components/slides/MessagesSlide.vue'
import StatSlide from '../components/slides/StatSlide.vue'
import TextSlide from '../components/slides/TextSlide.vue'
import OutroSlide from '../components/slides/OutroSlide.vue'
import ScratchSlide from '../components/slides/ScratchSlide.vue'
import { SLIDE_TYPES } from './slideTypes'

export const SLIDE_COMPONENTS = Object.freeze({
  [SLIDE_TYPES.INTRO]: IntroSlide,
  [SLIDE_TYPES.PHOTO]: PhotoSlide,
  [SLIDE_TYPES.PHOTO_PAIR]: PhotoPairSlide,
  [SLIDE_TYPES.PHOTO_COLLAGE]: PhotoCollageSlide,
  [SLIDE_TYPES.MESSAGES]: MessagesSlide,
  [SLIDE_TYPES.STAT]: StatSlide,
  [SLIDE_TYPES.TEXT]: TextSlide,
  [SLIDE_TYPES.OUTRO]: OutroSlide,
  [SLIDE_TYPES.SCRATCH]: ScratchSlide
})

import { onMounted, ref } from 'vue'
import {
  SCRATCH_BRUSH_RADIUS_PX,
  SCRATCH_CHECK_EVERY_MOVES,
  SCRATCH_COVER_COLORS,
  SCRATCH_COVER_SPARKLE_COUNT,
  SCRATCH_COVER_TEXT,
  SCRATCH_COVER_TEXT_COLOR,
  SCRATCH_REVEAL_THRESHOLD,
  SCRATCH_SAMPLE_STEP
} from '../constants/scratchConfig'
import { getClearedRatio } from '../utils/scratchUtils'

export const useScratchCard = (canvasRef, onReveal) => {
  const isRevealed = ref(false)

  let context = null
  let isScratching = false
  let lastPoint = null
  let moveCount = 0

  const getPoint = (event) => {
    const { left, top } = canvasRef.value.getBoundingClientRect()
    return { x: event.clientX - left, y: event.clientY - top }
  }

  const paintBaseLayer = (width, height) => {
    const gradient = context.createLinearGradient(0, 0, width, height)
    SCRATCH_COVER_COLORS.forEach((color, index) => {
      gradient.addColorStop(index / (SCRATCH_COVER_COLORS.length - 1), color)
    })
    context.fillStyle = gradient
    context.fillRect(0, 0, width, height)
  }

  const paintSparkles = (width, height) => {
    context.fillStyle = 'rgba(255, 255, 255, 0.55)'
    for (let index = 0; index < SCRATCH_COVER_SPARKLE_COUNT; index += 1) {
      context.fillRect(Math.random() * width, Math.random() * height, 2, 2)
    }
  }

  const paintCoverText = (width, height) => {
    context.fillStyle = SCRATCH_COVER_TEXT_COLOR
    context.font = '800 22px system-ui, sans-serif'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(SCRATCH_COVER_TEXT, width / 2, height / 2)
  }

  const paintCover = (width, height) => {
    paintBaseLayer(width, height)
    paintSparkles(width, height)
    paintCoverText(width, height)
  }

  const setupCanvas = () => {
    const canvas = canvasRef.value
    const width = canvas.offsetWidth
    const height = canvas.offsetHeight
    const pixelRatio = window.devicePixelRatio || 1

    canvas.width = width * pixelRatio
    canvas.height = height * pixelRatio

    context = canvas.getContext('2d', { willReadFrequently: true })
    context.scale(pixelRatio, pixelRatio)
    paintCover(width, height)
  }

  const eraseTo = (point) => {
    context.globalCompositeOperation = 'destination-out'
    context.lineWidth = SCRATCH_BRUSH_RADIUS_PX * 2
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.beginPath()
    context.moveTo(lastPoint.x, lastPoint.y)
    context.lineTo(point.x, point.y)
    context.stroke()
    lastPoint = point
  }

  const reveal = () => {
    isRevealed.value = true
    onReveal?.()
  }

  const checkProgress = () => {
    const { width, height } = canvasRef.value
    const { data } = context.getImageData(0, 0, width, height)
    const hasScratchedEnough = getClearedRatio(data, SCRATCH_SAMPLE_STEP) >= SCRATCH_REVEAL_THRESHOLD

    if (hasScratchedEnough) reveal()
  }

  const handlePointerDown = (event) => {
    if (isRevealed.value) return

    isScratching = true
    canvasRef.value.setPointerCapture(event.pointerId)
    lastPoint = getPoint(event)
    eraseTo(lastPoint)
  }

  const handlePointerMove = (event) => {
    const canScratch = isScratching && !isRevealed.value
    if (!canScratch) return

    eraseTo(getPoint(event))
    moveCount += 1

    const shouldCheckProgress = moveCount % SCRATCH_CHECK_EVERY_MOVES === 0
    if (shouldCheckProgress) checkProgress()
  }

  const handlePointerUp = () => {
    if (!isScratching) return

    isScratching = false
    if (!isRevealed.value) checkProgress()
  }

  onMounted(setupCanvas)

  return { isRevealed, handlePointerDown, handlePointerMove, handlePointerUp }
}

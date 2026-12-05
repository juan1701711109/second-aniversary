import {
  PREVIOUS_ZONE_RATIO,
  TAP_MAX_DURATION_MS,
  TAP_MAX_MOVE_PX
} from '../constants/storyConfig'

export const useTapGestures = ({ onPrevious, onNext, onHoldStart, onHoldEnd }) => {
  let pressStartTime = 0
  let pressStartX = 0
  let pressStartY = 0

  const isTap = (event) => {
    const pressDuration = Date.now() - pressStartTime
    const horizontalMove = Math.abs(event.clientX - pressStartX)
    const verticalMove = Math.abs(event.clientY - pressStartY)
    const wasShortPress = pressDuration <= TAP_MAX_DURATION_MS
    const wasStationary = horizontalMove <= TAP_MAX_MOVE_PX && verticalMove <= TAP_MAX_MOVE_PX

    return wasShortPress && wasStationary
  }

  const isInPreviousZone = (event) => {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    const relativeX = (event.clientX - left) / width

    return relativeX < PREVIOUS_ZONE_RATIO
  }

  const handlePointerDown = (event) => {
    pressStartTime = Date.now()
    pressStartX = event.clientX
    pressStartY = event.clientY
    onHoldStart()
  }

  const handlePointerUp = (event) => {
    onHoldEnd()
    if (!isTap(event)) return

    isInPreviousZone(event) ? onPrevious() : onNext()
  }

  const handlePointerCancel = () => onHoldEnd()

  return { handlePointerDown, handlePointerUp, handlePointerCancel }
}

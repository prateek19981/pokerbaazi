import { cardAspectRatio } from '@theme'

export const steps = {
  START: 0,
  FLOP_POSITION: 0.165,
  FLOP: 0.33,
  TURN_POSITION: 0.48,
  TURN: 0.66,
  RIVER_POSITION: 0.831,
  RIVER: 1
}
export const scaleRatio = 1
export const scale = 1 // ratio
export const size = {
  width: 42 * scale,
  height: 42 / cardAspectRatio * scale,
}
export const perspective = 1000
export const distanceToTable = size.width * 4

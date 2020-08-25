import { StyleSheet } from 'react-native'
import { cardAspectRatio, colors } from '@theme'
import { tableDimensions } from '../../adjuster'

export const steps = {
  START: 0,
  FLOP_POSITION: 500,
  FLOP: 1250,
  TURN_POSITION: 1750,
  TURN: 2500,
  RIVER_POSITION: 3000,
  RIVER: 3750
}

export const scaleRatio = 1
export const scale = 1 // ratio
export const size = {
  width: 42 * tableDimensions.ratio,
  height: 42 / cardAspectRatio * tableDimensions.ratio,
}
export const perspective = 1000
export const distanceToTable = size.width * 4
export const marginX = 6 * scaleRatio

export const styles = StyleSheet.create({
  Highlight: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 5,
    marginLeft: -2,
    marginTop: -2,
    backgroundColor: colors.palette.blue01,
    height: size.height + 4,
    width: size.width + 4,
  },
})

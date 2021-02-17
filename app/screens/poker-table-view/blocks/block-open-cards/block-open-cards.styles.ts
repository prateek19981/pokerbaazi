import { StyleSheet } from 'react-native'
import { colors, cardAspectRatio } from '@theme'
import { Device } from '@utils'

export const scaleRatio = 1
export const scale = 1 // ratio
export const size = {
  width: 42 * Device.tableScale,
  height: (42 / cardAspectRatio) * Device.tableScale,
}
export const perspective = 1000
export const distanceToTable = size.width * 4

// FIXME: Do we need this? Card highlight should be a part of the card component itself
export const styles = StyleSheet.create({
  Highlight: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 7,
    marginLeft: -2,
    marginTop: -2,
    backgroundColor: colors.palette.orange20,
    height: size.height + 4,
    width: size.width + 4,
  },
})

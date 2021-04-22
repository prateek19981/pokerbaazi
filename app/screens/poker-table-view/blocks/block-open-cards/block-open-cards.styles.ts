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

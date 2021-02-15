import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const chipSize = 16 * Device.tableScale
export const styles = StyleSheet.create({
  Container: {
    width: chipSize,
    height: chipSize,
    borderRadius: chipSize / 2,
    backgroundColor: colors.transparent,
    justifyContent: 'center'
  } as ViewStyle,

  Chip: {
    height: 16,
    width: 16,
  } as ImageStyle,

})

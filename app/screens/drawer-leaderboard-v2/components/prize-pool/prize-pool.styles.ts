import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  Icon: {
    height: 15,
    width: 16,
    marginRight: 4,
  } as ImageStyle,
  Prize: {
    fontSize: 16 * Device.tableScale,
    color: colors.palette.yellowE8,
    lineHeight: 19 * Device.tableScale,
  } as TextStyle,
  PrizeTextScaled: {
    fontSize: 14 * Device.tableScale,
    color: colors.palette.yellowE8,
    lineHeight: 17 * Device.tableScale,
  }
})

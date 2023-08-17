import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const barHeight = Math.ceil(12 * Device.tableScale)

export const styles = StyleSheet.create({
  Modal: {
    top: Device.tableHeight + 1.25 * Device.tableShift + 4 * Device.tableScale - barHeight,
    left: Device.screenWidth - 162,
    position: 'absolute',
    height: 50 * Device.tableScale,
  } as ViewStyle,

  Container: {
    justifyContent: 'flex-start',
  } as ViewStyle,

  TextContainer: {
    width: 100,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
  } as TextStyle,

  ToolTipText: {
    color: colors.palette.white,
    fontSize: 15,
    fontFamily: fonts.regular,
  } as TextStyle,
})

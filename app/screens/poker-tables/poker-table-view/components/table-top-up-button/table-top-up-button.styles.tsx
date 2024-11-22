import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'

export const TOP_UP_SIZE = 26 * Device.tableScale
export const TOP_UP_MARGIN = 6 * Device.tableScale

export const styles = StyleSheet.create({

  OffloadContainer: {
    position: 'absolute',
    bottom: 0,
    left: Device.tableWidth * 0.2
  } as ViewStyle,

  OffloadLottie: {
    position: 'absolute',
    width: Device.tableWidth * 0.6,
    height: Device.tableWidth * 0.6,
    bottom: -30 * Device.tableScale
  } as ViewStyle,

  OffloadInfoContainer: {
    position: 'absolute',
    width: Device.tableWidth * 0.6,
    height: Device.tableWidth * 0.1,
    bottom: Device.tableWidth * 0.28,
    justifyContent: 'center',
    alignItems: 'center',
    transformOrigin: 'bottom'
  } as ViewStyle,

  OffloadAmount: {
    fontSize: 20 * Device.tableScale,
    fontFamily: fonts.bold
  } as TextStyle,

  GradientText: {
    opacity: 0
  } as TextStyle,

  OffloadText: {
    fontFamily: fonts.medium,
    fontSize: 11 * Device.tableScale,
    color: colors.palette.yellow229
  } as TextStyle

})

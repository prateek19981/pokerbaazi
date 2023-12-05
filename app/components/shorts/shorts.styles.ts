import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors } from '@theme'
import { CustomImageStyle } from '../custom-native-components'

export const HEIGHT = Device.screenHeight
export const WIDTH = Device.screenWidth
export const INDICATOR_SPACING = 2
export const INDICATOR_MARGIN = 5

export const styles = StyleSheet.create({
  LogoContainer: {
    position: 'absolute',
    top: 100,
    // backgroundColor: 'red',
    left: 30,
  } as ViewStyle,
  Logo: {
    width: 106,
    height: 32,
  } as CustomImageStyle,

  ScreenContainer: {
    height: Device.screenHeight,
    width: Device.screenWidth,
    overflow: 'hidden',
  } as ViewStyle,

  IndicatorContainer: {
    position: 'absolute',
    flexDirection: 'row',
    marginHorizontal: INDICATOR_MARGIN,
  } as ViewStyle,

  IndicatorBackground: {
    top: Math.min((50 * Device.screenHeight) / 812, 50),
    flex: 1,
    height: 5,
    backgroundColor: colors.palette.white48,
    marginHorizontal: INDICATOR_SPACING,
    borderRadius: 3,
    overflow: 'hidden',
  } as ViewStyle,

  Indicator: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,
  ScrollViewBackground: {
    backgroundColor: colors.palette.blueC98,
  },

  TapContainer: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
  },

  TapButtons: {
    flex: 1,
    height: HEIGHT,
  },
})

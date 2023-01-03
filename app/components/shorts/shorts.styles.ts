import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors } from '@theme'

export const WIDTH = Device.screenWidth
export const INDICATOR_SPACING = 2
export const INDICATOR_MARGIN = 5

export const styles = StyleSheet.create({

  ScreenContainer: {
    height: Device.screenHeight,
    width: Device.screenWidth,
    overflow: 'hidden'
  } as ViewStyle,

  IndicatorContainer: {
    position: 'absolute',
    flexDirection: 'row',
    marginHorizontal: INDICATOR_MARGIN
  } as ViewStyle,

  IndicatorBackground: {
    top: 50,
    flex: 1,
    height: 5,
    backgroundColor: colors.palette.white48,
    marginHorizontal: INDICATOR_SPACING,
    borderRadius: 3,
    overflow: 'hidden',
  } as ViewStyle,

  Indicator: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

})

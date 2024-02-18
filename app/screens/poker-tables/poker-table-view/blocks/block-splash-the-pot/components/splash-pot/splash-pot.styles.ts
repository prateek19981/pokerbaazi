import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'

export const IMAGE_RATIO = 119 / 105
export const IMAGE_SIZE = 52 * Device.tableScale
export const styles = StyleSheet.create({

  Container: {
    zIndex: Z_INDEX_BLOCKS.SPLASH_THE_POT_DROPPED,
    position: 'absolute',
    top: -Device.tableShift,
    left: -Device.tableShiftHorizontal,
    width: Device.screenWidth,
    height: Device.screenHeight,
  } as ViewStyle,

  SplashDropWrapper: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    top: Device.tableShift + (320 * Device.tableScale),
    width: (IMAGE_SIZE) + 100 * Device.tableScale,
  } as ViewStyle,

  SplashPotContainer: {
    width: '100%',
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  SplashPot: {
    height: IMAGE_SIZE * IMAGE_RATIO,
    width: IMAGE_SIZE,
  } as ImageStyle,

  SplashAmountContainer: {
    position: 'absolute',
    bottom: -10 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.SPLASH_THE_POT + 1,
    backgroundColor: colors.palette.brown2C1,
    borderRadius: 6 * Device.tableScale,
    borderWidth: 1.3 * Device.tableScale,
    borderColor: colors.palette.yellow85,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  } as ViewStyle,

  MegaSplashAmountContainer: {
    borderColor: colors.palette.goldBF5,
  } as ViewStyle,

  SplashAmountTextContainer: {
    marginVertical: 2 * Device.tableScale,
    marginHorizontal: 2 * Device.tableScale,
    borderRadius: 4 * Device.tableScale,
    borderWidth: 1.5 * Device.tableScale,
    borderColor: colors.palette.brown966,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  } as ViewStyle,

  SplashAmount: {
    minWidth: 32 * Device.tableScale,
    fontFamily: fonts.bold,
    fontSize: 10 * Device.tableScale,
    color: colors.palette.yellowF7,
    textAlign: 'center',
    marginHorizontal: 6 * Device.tableScale,
    marginVertical: 0.6 * Device.tableScale
  } as TextStyle,

})

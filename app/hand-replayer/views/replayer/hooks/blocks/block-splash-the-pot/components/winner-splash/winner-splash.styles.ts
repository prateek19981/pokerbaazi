import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  SplashDropContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_BLOCKS.SPLASH_THE_POT,
  } as ViewStyle,

  SplashPot: {
    height: 0.21 * Device.tableWidth,
    width: 0.21 * Device.tableWidth,
    position: 'absolute',
    top: 0.035 * Device.screenHeight,
  } as ImageStyle,

  SplashAmountContainer: {
    position: 'absolute',
    top: 0.1 * Device.screenHeight,
    zIndex: Z_INDEX_BLOCKS.SPLASH_THE_POT + 1,
    backgroundColor: colors.palette.brown2C1,
    padding: 2,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.palette.yellow85,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  MegaSplashAmountContainer: {
    borderColor: colors.palette.goldBF5,
  } as ViewStyle,

  SplashAmount: {
    fontFamily: fonts.bold,
    minWidth: 0.21 * Device.tableWidth - 12,
    fontSize: 10,
    color: colors.palette.yellowF7,
    borderRadius: 4,
    borderColor: colors.palette.brown74,
    borderWidth: 0.5,
    paddingHorizontal: 6,
    paddingVertical: 2,
    textAlign: 'center',
    textAlignVertical: 'center',
  } as TextStyle,

})

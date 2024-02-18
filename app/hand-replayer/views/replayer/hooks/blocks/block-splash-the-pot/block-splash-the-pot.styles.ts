import { StyleSheet, ViewStyle, ImageStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    zIndex: Z_INDEX_BLOCKS.SPLASH_THE_POT,
    justifyContent: 'center',
    alignItems: 'center',
    height: Device.screenHeight,
    width: Device.screenWidth,
    top: -Device.statusBarHeight,
    bottom: 0,
    left: 0,
    right: 0,
  } as ViewStyle,

  SplashPotIconContainer: {
    zIndex: Z_INDEX_BLOCKS.SPLASH_THE_POT + 1,
    position: 'absolute',
    top: 13 * Device.tableScale,
    right: 8 * Device.tableScale,
  } as ViewStyle,

  SplashPotIcon: {
    height: 0.14 * Device.tableWidth,
    width: 0.14 * Device.tableWidth,
  } as ImageStyle,

  SplashDropContainer: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    top: Device.statusBarHeight,
  } as ViewStyle,

  SplashDrop: {
    height: Device.screenHeight,
    width: Device.screenWidth,
  } as ViewStyle,

})

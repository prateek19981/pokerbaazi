import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../../../poker-tables/poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({

  Container: {
    zIndex: Z_INDEX_BLOCKS.SPLASH_THE_POT,
    position: 'absolute',
    top: -Device.tableShift,
    left: -Device.tableShiftHorizontal,
    width: Device.screenWidth,
    height: Device.screenHeight,
  } as ViewStyle,

  SplashDropContainer: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    top: Device.statusBarHeight,
    backgroundColor: colors.palette.black35
  } as ViewStyle,

})

import { colors } from '@theme'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import  { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    position: 'absolute',
    backgroundColor: colors.palette.black1,
    height: '100%',
    width: '100%',
    borderRadius: 6 * Device.tableScale,
    borderCurve: 'continuous'
  } as ViewStyle,

  SplashWinnerLottie: {
    width: '100%',
    height: '100%'
  } as ViewStyle

})
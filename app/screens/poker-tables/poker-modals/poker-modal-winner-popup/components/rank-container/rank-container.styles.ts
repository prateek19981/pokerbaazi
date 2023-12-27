import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({

  RankContainer: {
    position: 'absolute',
    top: 0.06 * Device.screenHeight,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP - 1
  } as ViewStyle,

  BustOutRankContainer: {
    top: 0.17 * Device.screenHeight,
  } as ViewStyle,

  RankBackgroundImage: {
    height: 100,
    width: 100,
  } as ImageStyle,

  RankText: {
    position: 'absolute',
    fontFamily: fonts.bold,
    color: colors.palette.redFFB8,
  } as TextStyle,

})

import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { PLAYER_HEIGHT, PLAYER_WIDTH } from '../../block-player.styles'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  TypesContainer: {
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: PLAYER_WIDTH,
    top: PLAYER_HEIGHT
  } as ViewStyle,

  TypesContainerInitialValue: {
    transform: [
      { translateY: -40 * Device.tableScale },
      { scale: 0 }
    ]
  } as ViewStyle,

  TypesBackground: {
    position: 'absolute',
    height: 13,
    width: '100%'
  } as ImageStyle,

  EvCashoutContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2
  } as ViewStyle,

  EvCashoutIcon: {
    width: 7 * Device.tableScale,
    height: 7 * Device.tableScale
  } as ImageStyle,

  EvTypeText: {
    fontSize: 8 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle

})

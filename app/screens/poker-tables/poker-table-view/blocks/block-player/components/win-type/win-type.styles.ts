import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { PLAYER_HEIGHT, PLAYER_WIDTH } from '../../block-player.styles'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  TypesContainer: {
    flex: 1,
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    position: 'absolute',
    width: PLAYER_WIDTH + (16 * Device.tableScale),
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
    height: '100%',
    width: '100%'
  },

  Types: {
    color: colors.palette.yellow79,
    fontFamily: fonts.semibold,
    fontSize: 8.5 * Device.tableScale,
    lineHeight: 10 * Device.tableScale,
    textAlign: 'center',
    includeFontPadding: false,
    paddingTop: 5 * Device.tableScale,
    paddingBottom: 5 * Device.tableScale
  } as TextStyle
})

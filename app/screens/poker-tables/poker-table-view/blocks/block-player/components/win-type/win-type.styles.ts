import { StyleSheet } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { PLAYER_HEIGHT, PLAYER_WIDTH } from '../../block-player.styles'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  TypesContainer: {
    flex: 1,
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    position: 'absolute',
    width: PLAYER_WIDTH,
    top: PLAYER_HEIGHT * 0.75,
  },

  TypesBackground: {
    position: 'absolute',
    height: '100%',
    width: '100%',
  },

  Types: {
    color: colors.palette.yellow79,
    fontFamily: fonts.medium,
    fontSize: 7.5 * Device.tableScale,
    lineHeight: 9 * Device.tableScale,
    textAlign: 'center',
    includeFontPadding: false,
    paddingTop: 6 * Device.tableScale,
    paddingBottom: 6 * Device.tableScale,
  },
})

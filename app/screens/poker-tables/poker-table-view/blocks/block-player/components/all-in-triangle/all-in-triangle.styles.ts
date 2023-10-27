import { StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { PLAYER_WIDTH } from '../../block-player.styles'
import { colors } from '@theme'
import { Device } from '@utils'

export const STATUS_WIDTH = 25 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    width: PLAYER_WIDTH,
    height: PLAYER_WIDTH,
    borderRadius: PLAYER_WIDTH / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black75
  } as ViewStyle,

  StatusImage: {
    width: STATUS_WIDTH,
    height: STATUS_WIDTH,
  }
})

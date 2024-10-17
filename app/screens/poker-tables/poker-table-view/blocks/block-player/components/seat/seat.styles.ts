import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { PLAYER_HEIGHT, PLAYER_WIDTH } from '../../block-player.styles'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Players: {
    display: 'none',
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    alignItems: 'center'
  } as ViewStyle,
  ShuffledTooltipMsg: {
    width: 172 * Device.tableScale,
    height: 26 * Device.tableScale,
    position: 'absolute',
    top: -29 * Device.tableScale
  } as ImageStyle
})

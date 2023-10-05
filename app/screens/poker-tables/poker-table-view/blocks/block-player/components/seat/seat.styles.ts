import { StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { PLAYER_HEIGHT, PLAYER_WIDTH } from '../../block-player.styles'

export const styles = StyleSheet.create({
  Players: {
    display: 'none',
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    alignItems: 'center',
  } as ViewStyle,
})

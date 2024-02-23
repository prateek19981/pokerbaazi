import { StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view-ofc.config'
import { PLAYER_HEIGHT, PLAYER_WIDTH } from '../../game-players.styles'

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

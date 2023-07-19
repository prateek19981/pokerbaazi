import { StyleSheet } from 'react-native'
import { PLAYER_WIDTH } from '../block-player.styles'
import { Z_INDEX_BLOCKS } from '../../../poker-table-view.config'

const PLAYER_HIGHLIGHT_SIZE_BORDER_WIDTH = 4
const PLAYER_HIGHLIGHT_SIZE = PLAYER_WIDTH + 2 * PLAYER_HIGHLIGHT_SIZE_BORDER_WIDTH

export const styles = StyleSheet.create({
  AvatarHighlight: {
    position: 'absolute',
    overflow: 'hidden',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    width: PLAYER_HIGHLIGHT_SIZE,
    height: PLAYER_HIGHLIGHT_SIZE,
    top: -PLAYER_HIGHLIGHT_SIZE_BORDER_WIDTH,
    transform: [{ translateY: PLAYER_WIDTH * 0.0125 }],
  },
})

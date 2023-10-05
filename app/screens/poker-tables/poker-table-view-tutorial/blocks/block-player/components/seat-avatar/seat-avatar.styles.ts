import { StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view-tutorial.config'
import { colors } from '@theme'
import { PLAYER_WIDTH } from '../../block-player.styles'

const AVATAR_CONTAINER_SIZE = PLAYER_WIDTH
const AVATAR_RING_SIZE = PLAYER_WIDTH
const AVATAR_SIZE = PLAYER_WIDTH * 0.9

export const styles = StyleSheet.create({
  AvatarContainer: {
    position: 'absolute',
    overflow: 'hidden',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    width: AVATAR_CONTAINER_SIZE,
    height: AVATAR_CONTAINER_SIZE,
    backgroundColor: colors.palette.black00,
    borderRadius: AVATAR_CONTAINER_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AvatarRing: {
    position: 'absolute',
    width: AVATAR_RING_SIZE,
    height: AVATAR_RING_SIZE,
    borderRadius: AVATAR_RING_SIZE / 2,
  },

  Avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
  },
})

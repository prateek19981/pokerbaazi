import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view-ofc.config'
import { colors } from '@theme'
import { PLAYER_WIDTH } from '../../game-players.styles'

const AVATAR_CONTAINER_SIZE = PLAYER_WIDTH
const AVATAR_RING_SIZE = PLAYER_WIDTH
const AVATAR_RING_HEIGHT = PLAYER_WIDTH * 204 / 180
const AVATAR_SIZE = PLAYER_WIDTH * 0.9

export const styles = StyleSheet.create({
  AvatarContainer: {
    position: 'absolute',
    overflow: 'hidden',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    width: AVATAR_CONTAINER_SIZE,
    height: AVATAR_CONTAINER_SIZE,
    backgroundColor: colors.palette.transparent,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AvatarRing: {
    position: 'absolute',
    width: AVATAR_RING_SIZE,
    height: AVATAR_RING_HEIGHT,
    bottom : 0
  },

  PowerUpActiveRing: {
    bottom: null
  } as ImageStyle,

  Avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
  },
})

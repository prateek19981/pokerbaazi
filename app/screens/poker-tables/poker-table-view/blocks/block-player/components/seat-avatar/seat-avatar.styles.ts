import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { colors } from '@theme'
import { PLAYER_WIDTH } from '../../block-player.styles'
import { TABS_BUTTON_BG_COLOR } from '../../../../../poker-tables.constants'

export const AVATAR_CONTAINER_SIZE = PLAYER_WIDTH
export const AVATAR_RING_WIDTH = PLAYER_WIDTH
export const AVATAR_RING_HEIGHT = PLAYER_WIDTH * 204 / 180
const AVATAR_SIZE = PLAYER_WIDTH * 0.9

export const styles = StyleSheet.create({
  AvatarContainer: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    width: AVATAR_CONTAINER_SIZE,
    height: AVATAR_CONTAINER_SIZE,
    borderRadius: AVATAR_CONTAINER_SIZE / 2,
    backgroundColor: colors.palette.transparent,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AvatarRing: {
    position: 'absolute',
    width: AVATAR_RING_WIDTH,
    height: AVATAR_RING_HEIGHT,
    bottom: 0
  } as ImageStyle,

  AvatarRoundContainer: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: TABS_BUTTON_BG_COLOR,
    overflow: 'hidden'
  },

  Avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: TABS_BUTTON_BG_COLOR
  }

})
